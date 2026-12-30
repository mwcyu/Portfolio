import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

const ROW_LINK = { name: "Read how it was built" };

test("starts with four rows and six tiles, and shows the rest on request", async ({ page }) => {
  const rows = page.locator("#work").getByRole("link", ROW_LINK);
  const tiles = page.locator("#work li");
  await expect(rows).toHaveCount(4);
  await expect(tiles).toHaveCount(6);
  await page.getByRole("button", { name: "Show all 19 projects" }).click();
  await expect(rows).toHaveCount(4);
  await expect(tiles).toHaveCount(15);
  await expect(tiles.nth(6).getByRole("button")).toBeFocused();
});

test("the filters count their projects, except Selected", async ({ page }) => {
  const filters = page.getByRole("group", { name: "Filter projects" }).getByRole("button");
  await expect(filters).toHaveText([
    "Selected",
    "AI / software (8)",
    "IT & automation (13)",
    "Data (5)",
    "All (19)",
  ]);
});

test("an example under How I work opens its project", async ({ page }) => {
  const link = page.locator("#how").getByRole("link", { name: /mailbox tool has no AI/ });
  await link.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(
    "Mailbox Coverage Request Tool",
  );
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});

test("a link to a section of the page does not open a project", async ({ page }) => {
  await page.locator("#about").getByRole("link", { name: "Experience and education" }).click();
  await expect(page.locator("#experience")).toBeInViewport();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("filters narrow the work wall", async ({ page }) => {
  await page.getByRole("button", { name: /^Data/ }).click();
  await expect(page.locator("#work li")).toHaveCount(5);
  await expect(page.locator("#work").getByRole("link", ROW_LINK)).toHaveCount(0);
});

test("a project opens in a dialog, moves to the next, and gives focus back", async ({ page }) => {
  const link = page.locator("#work").getByRole("link", ROW_LINK).first();
  await link.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Legal AI Platform");
  await expect(page).toHaveURL(/\/#legal-ai$/);
  await dialog.getByRole("button", { name: /^Next/ }).click();
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Phishing Email Triage");
  await expect(page).toHaveURL(/\/#phishing$/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await expect(link).toBeFocused();
});

test("Back closes a project and Forward opens it again", async ({ page }) => {
  await page.locator("#work li button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.goBack();
  await expect(dialog).toBeHidden();
  await page.goForward();
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("RF Signal Classification");
});

test("a quick Back then Forward leaves the project open", async ({ page }) => {
  await page.locator("#work li button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  // both steps land before the dialog's late close event
  await page.evaluate(() => {
    window.addEventListener("popstate", () => history.forward(), { once: true });
    history.back();
  });
  await page.waitForTimeout(500);
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/#rf$/);
});

test("a shared project link opens that project", async ({ page }) => {
  await page.goto("about:blank");
  await page.goto("/#mailbox");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(
    "Mailbox Coverage Request Tool",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

for (const [name, id] of [
  ["About", "about"],
  ["Work", "work"],
  ["Experience", "experience"],
  ["Contact", "contact"],
]) {
  test(`${name} in the island goes to its section`, async ({ page, isMobile }) => {
    const nav = page.getByRole("navigation", { name: "Primary" });
    if (isMobile) await nav.getByRole("button", { name: "Marco Yu, open navigation" }).tap();
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
    // on a phone the menu closes behind the choice
    if (isMobile) await expect(nav.getByRole("link", { name, exact: true })).toBeHidden();
  });
}

test("the island shrinks to the current section, opens again and gives focus back", async ({
  page,
  isMobile,
}) => {
  const nav = page.getByRole("navigation", { name: "Primary" });
  const home = nav.getByRole("link", { name: "Marco Yu, home" });
  // phones start with the small pill, as a menu button
  if (isMobile)
    await expect(nav.getByRole("button", { name: "Marco Yu, open navigation" })).toBeVisible();
  else await expect(nav.getByRole("link", { name: "Work", exact: true })).toBeVisible();
  await expect(home).toHaveCount(0); // the hero is showing the name

  await page.evaluate(() => document.getElementById("work")!.scrollIntoView());
  const button = nav.getByRole("button", { name: "Work, open navigation" });
  await expect(button).toBeVisible();
  await expect(nav.getByRole("link", { name: "Experience" })).toBeHidden();
  await expect.poll(async () => (await nav.boundingBox())!.width).toBeLessThan(150);

  await button.focus();
  await page.keyboard.press("Enter");
  const work = nav.getByRole("link", { name: "Work", exact: true });
  await expect(isMobile ? nav.getByRole("link", { name: "About" }) : home).toBeFocused(); // phones have no room for the name
  await expect(work).toHaveAttribute("aria-current", "location");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();

  if (isMobile) await button.tap();
  else await button.hover();
  await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
});

test("the small island names the section on screen", async ({ page }) => {
  await page.evaluate(() => document.getElementById("experience")!.scrollIntoView());
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("button", { name: "Experience, open navigation" })).toBeVisible();
  await expect
    .poll(async () => (await nav.boundingBox())!.width)
    .toBeLessThan(page.viewportSize()!.width);
});

test("the star field drifts up as the page scrolls", async ({ page }) => {
  const top = () => page.locator("[data-stars]").evaluate((el) => el.getBoundingClientRect().top);
  expect(await top()).toBeCloseTo(0, 0);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(top).toBeLessThan(-100);
  // it never moves far enough to show its bottom edge
  expect(
    await page.locator("[data-stars]").evaluate((el) => el.getBoundingClientRect().bottom),
  ).toBeGreaterThanOrEqual(page.viewportSize()!.height - 1);
});

test("has one main, a primary nav and a footer", async ({ page }) => {
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
});

test("the header and contact section link to the résumé PDF", async ({
  page,
  request,
  isMobile,
}) => {
  const nav = page.getByRole("navigation", { name: "Primary" });
  if (isMobile) await nav.getByRole("button", { name: "Marco Yu, open navigation" }).tap();
  const links = page.getByRole("link", { name: /résumé$/i });
  await expect(links).toHaveCount(2);
  const response = await request.get((await links.first().getAttribute("href"))!);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test.describe("the IT support version", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it-support");
  });

  test("leads with IT support and its own projects", async ({ page }) => {
    await expect(page.getByText(/^IT support in Richmond, BC\./)).toBeVisible();
    await expect(page.locator("#work article h3").first()).toHaveText("Mailbox Coverage");
    await expect(page.getByText("Looking for IT and AI automation roles")).toBeAttached();
  });

  test("its island links stay on the page", async ({ page, isMobile }) => {
    const nav = page.getByRole("navigation", { name: "Primary" });
    if (isMobile) await nav.getByRole("button", { name: "Marco Yu, open navigation" }).tap();
    await nav.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page).toHaveURL(/\/it-support#experience$/);
    await expect(page.locator("#experience")).toBeInViewport();
  });

  test("opens a project in a dialog with its own address", async ({ page }) => {
    const row = page.locator("#work article").filter({ hasText: "AD Onboarding" });
    await row.getByRole("link", { name: "Read how it was built" }).click();
    await expect(page).toHaveURL(/\/it-support#ad$/);
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("AD Onboarding Automation");
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/it-support$/);
  });
});

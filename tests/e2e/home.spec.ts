import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

const ROW_LINK = { name: "Read how it was built" };

test("starts with three rows and three tiles, and shows the rest on request", async ({ page }) => {
  const rows = page.locator("#work").getByRole("link", ROW_LINK);
  const tiles = page.locator("#work li");
  await expect(rows).toHaveCount(3);
  await expect(tiles).toHaveCount(4); // three tiles and the button
  await page.getByRole("button", { name: "Show all 19 projects" }).click();
  await expect(rows).toHaveCount(3);
  await expect(tiles).toHaveCount(16);
  await expect(tiles.nth(3).getByRole("button")).toBeFocused();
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
  ["Work", "work"],
  ["About", "about"],
  ["Contact", "contact"],
]) {
  test(`${name} in the island goes to its section`, async ({ page }) => {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  });
}

test("the island shrinks to the current section, opens again and gives focus back", async ({
  page,
  isMobile,
}) => {
  const nav = page.getByRole("navigation", { name: "Primary" });
  const home = nav.getByRole("link", { name: "Marco Yu, home" });
  await expect(nav.getByRole("link", { name: "Work" })).toBeVisible();
  await expect(home).toHaveCount(0); // the hero is showing the name

  await page.evaluate(() => document.getElementById("work")!.scrollIntoView());
  const button = nav.getByRole("button", { name: "Work, open navigation" });
  await expect(button).toBeVisible();
  await expect(nav.getByRole("link", { name: "About" })).toBeHidden();
  await expect.poll(async () => (await nav.boundingBox())!.width).toBeLessThan(150);

  await button.focus();
  await page.keyboard.press("Enter");
  await expect(home).toBeFocused();
  await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "location");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();

  if (isMobile) await button.tap();
  else await button.hover();
  await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
});

test("the small island names the section on screen", async ({ page }) => {
  await page.evaluate(() => document.getElementById("skills")!.scrollIntoView());
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("button", { name: "Skills, open navigation" })).toBeVisible();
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

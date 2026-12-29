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
  await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Mailbox Coverage Request Tool");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

for (const [name, id] of [
  ["Work", "work"],
  ["Experience", "experience"],
  ["About", "about"],
  ["Contact", "contact"],
]) {
  test(`${name} in the island goes to its section`, async ({ page }) => {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`/#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  });
}

test("the island shrinks to the current section, opens again and gives focus back", async ({ page, isMobile }) => {
  const nav = page.getByRole("navigation", { name: "Primary" });
  const home = nav.getByRole("link", { name: "Marco Yu, home" });
  await expect(nav.getByRole("link", { name: "Work" })).toBeVisible();
  await expect(home).toHaveCount(0); // the hero is showing the name

  await page.evaluate(() => document.getElementById("about")!.scrollIntoView());
  const button = nav.getByRole("button", { name: "About, open navigation" });
  await expect(button).toBeVisible();
  await expect(nav.getByRole("link", { name: "Work" })).toBeHidden();
  await expect.poll(async () => (await nav.boundingBox())!.width).toBeLessThan(150);

  await button.focus();
  await page.keyboard.press("Enter");
  const about = nav.getByRole("link", { name: "About" });
  await expect(isMobile ? about : home).toBeFocused(); // phones have no room for the name
  await expect(about).toHaveAttribute("aria-current", "location");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();

  if (isMobile) await button.tap();
  else await button.hover();
  await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
});

test("has one main, a primary nav and a footer", async ({ page }) => {
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
});

test("the hero and contact section link to the résumé PDF", async ({ page, request }) => {
  const links = page.getByRole("link", { name: /^Résumé/ });
  await expect(links).toHaveCount(2);
  const response = await request.get((await links.first().getAttribute("href"))!);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

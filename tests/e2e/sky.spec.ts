import { expect, test, type Page } from "@playwright/test";

const bg = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());

/** Puts the middle of an element in the middle of the screen. */
const centre = (page: Page, selector: string) =>
  page.evaluate(
    (sel) => document.querySelector(sel)!.scrollIntoView({ block: "center", behavior: "instant" }),
    selector,
  );

const strokes = (page: Page) =>
  page
    .locator('[data-art="hook"] [data-a="mail"] rect')
    .evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset) || 0);

test("the page colours go from night to dawn, and survive filtering", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => bg(page)).toBe("#0a1230");
  await centre(page, '[data-theme="sky-hook"]');
  await expect.poll(() => bg(page)).toBe("#0d3a40");

  // the filter takes the project rows away and brings new ones back
  await page.getByRole("button", { name: /^Data/ }).click();
  await page.getByRole("button", { name: /^Selected/ }).click();
  await centre(page, '[data-theme="sky-bubble"]');
  await expect.poll(() => bg(page)).toBe("#2b4032");

  await centre(page, "#contact");
  await expect.poll(() => bg(page)).toBe("#f2b195");
});

test("project artwork is drawn when it arrives", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => strokes(page)).toBeGreaterThan(100);
  // the dashes are what hide the undrawn line
  await expect(page.locator('[data-art="hook"] [data-a="mail"] rect')).toHaveCSS(
    "stroke-dasharray",
    /101/,
  );
  await centre(page, 'figure:has([data-art="hook"])');
  await expect.poll(() => strokes(page)).toBe(0);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("artwork is complete from the start and the colours still change", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(500);
    expect(await strokes(page)).toBe(0);
    await centre(page, "#contact");
    await expect.poll(() => bg(page)).toBe("#f2b195");
    await expect(page.locator("[data-sun]")).toHaveCSS("transform", "none");
  });
});

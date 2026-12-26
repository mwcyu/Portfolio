import { expect, test } from "@playwright/test";
import { skipPreloader } from "./helpers";

test.beforeEach(async ({ page }) => skipPreloader(page));

test("a home chapter card leads to that chapter", async ({ page }) => {
  await page.goto("/legacy");
  await page.locator("main [data-card]").first().click();
  await expect(page).toHaveURL(/\/harper-grey$/);
  await expect(page.locator("h1")).toHaveText(/legal AI platform/);
});

test("going back restores the home colours", async ({ page }) => {
  await page.goto("/legacy");
  await page.locator("main [data-card]").nth(1).click();
  await expect(page).toHaveURL(/\/competitions$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/legacy$/);
  // the colour follows the scroll position, so check it at the hero
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()))
    .toBe("#1f2b5e");
});

test("the next teaser navigates when tapped or clicked", async ({ page }) => {
  await page.goto("/side-projects");
  const teaser = page.locator("[data-next]");
  await teaser.scrollIntoViewIfNeeded();
  await teaser.click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("h1")).toHaveText(/I build AI tools and automations at a law firm/);
});

test("a new chapter starts at the top", async ({ page }) => {
  await page.goto("/side-projects");
  await page.locator("[data-next]").scrollIntoViewIfNeeded();
  await page.locator("[data-next]").click();
  await expect(page).toHaveURL(/\/about$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test("the scroll ring shows only on desktop", async ({ page }, testInfo) => {
  await page.goto("/side-projects");
  const ring = page.locator("[data-ring]");
  if (testInfo.project.name === "mobile") {
    await expect(ring).toBeHidden();
  } else {
    await expect(ring).toBeAttached();
  }
});

test("wheeling past the bottom fills the ring and opens the next chapter at the top", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "the ring is desktop only");
  await page.goto("/side-projects");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.mouse.move(700, 450);
  for (let i = 0; i < 40 && !page.url().endsWith("/about"); i++) {
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(50);
  }
  await expect(page).toHaveURL(/\/about$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test("Contact on About reaches the contact section even mid-scroll", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "wheel smoothing is desktop only");
  await page.goto("/about");
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(100);
  // the top bar hides while scrolling down; focusing a link in it brings it back while Lenis is still coasting
  await page.getByRole("link", { name: "Contact" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("going back mid-scroll returns to where home was", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "wheel smoothing is desktop only");
  await page.goto("/legacy");
  const card = page.locator("main [data-card]").first();
  await card.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await card.click();
  await expect(page).toHaveURL(/\/harper-grey$/);
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 1500);
  await page.waitForTimeout(100);
  await page.goBack();
  await expect(page).toHaveURL(/\/legacy$/);
  await page.waitForTimeout(2500);
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(50);
});

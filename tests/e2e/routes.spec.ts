import { expect, test } from "@playwright/test";
import { ROUTES, skipPreloader } from "./helpers";

test.beforeEach(async ({ page }) => skipPreloader(page));

for (const route of ROUTES) {
  test(`${route.path} renders its heading`, async ({ page }) => {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(route.h1);
    await expect(page.locator("h1")).toHaveCount(1);
  });
}

test("unknown routes show the not-found page", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("a chapter loads in its own colour, not the home navy", async ({ page }) => {
  await page.goto("/competitions");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(54, 97, 77)");
});

test("the legacy home lists the four chapters", async ({ page }) => {
  await page.goto("/legacy");
  await expect(page.locator("main [data-card]")).toHaveCount(4);
});

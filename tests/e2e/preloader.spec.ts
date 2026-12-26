import { expect, test } from "@playwright/test";

test("the preloader locks scrolling while it plays, then releases it", async ({ page }) => {
  await page.goto("/legacy");
  await expect(page.locator("html")).toHaveClass(/is-locked/);
  await expect(page.locator("html")).not.toHaveClass(/is-locked/, { timeout: 8000 });
});

test("leaving home while the preloader plays does not leave the page locked", async ({ page }) => {
  await page.goto("/harper-grey");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL(/\/legacy$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/harper-grey$/);
  // longer than the whole preloader, so an orphaned lock would still be there
  await page.waitForTimeout(3500);
  await expect(page.locator("html")).not.toHaveClass(/is-locked/);
});

test("leaving home after the preloader has played throws no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/legacy");
  await expect(page.locator("html")).toHaveClass(/is-locked/);
  await expect(page.locator("html")).not.toHaveClass(/is-locked/, { timeout: 8000 });
  // the hero intro the preloader started is torn down here
  await page.locator("main [data-card]").first().click();
  await expect(page).toHaveURL(/\/harper-grey$/);
  await expect(page.locator("h1")).toHaveText(/legal AI platform/);
  expect(errors).toEqual([]);
});

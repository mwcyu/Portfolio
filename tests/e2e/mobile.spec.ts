import { expect, test } from "@playwright/test";
import { ROUTES, skipPreloader } from "./helpers";

test.beforeEach(async ({ page }) => skipPreloader(page));

for (const route of ROUTES) {
  test(`${route.path} never scrolls sideways`, async ({ page }) => {
    await page.goto(route.path);
    // walk the whole page so lazily-laid-out sections are measured too
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("menu links are comfortable tap targets", async ({ page }) => {
  await page.goto("/legacy");
  await page.getByRole("button", { name: "Menu" }).click();
  const links = page.getByRole("navigation", { name: "Menu" }).getByRole("link");
  // the links slide in when the menu opens; poll so the settled size is measured
  for (const link of await links.all()) {
    await expect.poll(async () => (await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});

test("the menu fits on screen", async ({ page }) => {
  await page.goto("/legacy");
  await page.getByRole("button", { name: "Menu" }).click();
  const box = await page.getByRole("navigation", { name: "Menu" }).boundingBox();
  const width = page.viewportSize()!.width;
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(width);
});

test("the island menu fits a narrow phone and closes on a tap outside", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  // past the hero, the small pill names the section
  await page.evaluate(() => window.scrollTo(0, 3000));
  await nav.getByRole("button").click();
  await expect(nav.getByRole("link")).toHaveCount(5);
  for (const link of await nav.getByRole("link").all()) {
    await expect.poll(async () => (await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    const box = (await link.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
  }
  await page.locator("main").click({ position: { x: 10, y: 500 } });
  await expect(nav.getByRole("link")).toHaveCount(0);
  await expect(nav.getByRole("button")).toBeVisible();
});

test("body text is at least 15px", async ({ page }) => {
  await page.goto("/harper-grey");
  const size = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
  expect(size).toBeGreaterThanOrEqual(15);
});

test("chapter card titles fit inside their cards, on home and in the overlay", async ({ page }) => {
  await page.goto("/legacy");
  const titlesFit = (selector: string) =>
    page.evaluate((sel) => {
      return [...document.querySelectorAll(sel)].every((card) => {
        const title = card.querySelector("span > span:nth-child(2)")!.getBoundingClientRect();
        const box = card.firstElementChild!.getBoundingClientRect();
        return title.top >= box.top - 0.5 && title.bottom <= box.bottom + 0.5;
      });
    }, selector);
  expect(await titlesFit("main [data-card]")).toBe(true);
  await page.getByRole("button", { name: "Projects" }).click();
  await expect(page.getByRole("dialog", { name: "Chapters" })).toBeVisible();
  expect(await titlesFit("#select [data-card]")).toBe(true);
});

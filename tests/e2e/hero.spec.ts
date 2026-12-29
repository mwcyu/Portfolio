import { expect, test, type Page } from "@playwright/test";

/** How large each cloud ring is drawn, back to front. */
const sizes = (page: Page) =>
  page
    .locator("[data-ring]")
    .evaluateAll((els) =>
      els
        .map((el) => new DOMMatrix(getComputedStyle(el).transform))
        .map((m) => Math.hypot(m.c, m.d)),
    );

test("scrolling flies through the cloud rings while the name stays on screen", async ({ page }) => {
  await page.goto("/");
  expect((await sizes(page)).map((n) => +n.toFixed(2))).toEqual([0.74, 0.92, 1.16]);
  // the flight lasts 0.7 of a screen (CloudHero.module.css), so this is close to its end
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.65));
  await expect.poll(async () => (await sizes(page)).every((n) => n > 2)).toBe(true);
  // a nearer ring must stay larger, or the edge of the one behind it would show
  const [back, middle, front] = await sizes(page);
  expect(back).toBeLessThan(middle);
  expect(middle).toBeLessThan(front);
  await expect(page.locator("#hero-name")).toBeInViewport({ ratio: 1 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(async () => (await sizes(page))[0]).toBeCloseTo(0.74, 2);
});

test("upright screens load the tall ring, others the wide one", async ({ page }) => {
  await page.goto("/");
  const { width, height } = page.viewportSize()!;
  const src = () =>
    page
      .locator("[data-ring]")
      .first()
      .evaluate((el) => (el as HTMLImageElement).currentSrc);
  await expect.poll(src).toContain(width < height ? "ring-tall" : "ring.");
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("the rings stay still and the hero is one screen tall", async ({ page }) => {
    await page.goto("/");
    const height = await page.evaluate(() => {
      window.scrollTo(0, window.innerHeight / 2);
      return (
        document.getElementById("hero-name")!.closest("section")!.offsetHeight / window.innerHeight
      );
    });
    expect(height).toBeCloseTo(1, 1);
    await page.waitForTimeout(300);
    expect((await sizes(page)).map((n) => +n.toFixed(2))).toEqual([0.74, 0.92, 1.16]);
  });
});

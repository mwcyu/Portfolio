import { expect, test } from "@playwright/test";
import { ROUTES } from "./helpers";

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  for (const route of ROUTES) {
    test(`${route.path} shows text without splitting or pinning`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator("[data-preloader]")).toBeHidden();
      expect(await page.locator("[data-reveal]").count()).toBeGreaterThan(0);
      await expect(page.locator("[data-reveal] .line")).toHaveCount(0);
      const pin = page.locator("[data-pin]");
      if ((await pin.count()) > 0) {
        expect(await pin.evaluate((el) => getComputedStyle(el).position)).toBe("relative");
      }
    });
  }
});

test.describe("with motion", () => {
  test("reveals split text into lines", async ({ page }) => {
    await page.goto("/harper-grey");
    await page.locator("[data-reveal]").first().scrollIntoViewIfNeeded();
    await expect(page.locator("[data-reveal] .line").first()).toBeAttached();
    // screen readers get the real text: no aria-label stand-in, no hidden lines
    await expect(page.locator("[data-reveal][aria-label]")).toHaveCount(0);
    await expect(page.locator("[data-reveal] [aria-hidden]")).toHaveCount(0);
  });
});

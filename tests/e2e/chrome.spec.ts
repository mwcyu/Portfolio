import { expect, test } from "@playwright/test";
import { skipPreloader } from "./helpers";

// the legacy version keeps the chapter menu and overlay; home.spec.ts covers the home page

test.beforeEach(async ({ page }) => {
  await skipPreloader(page);
  await page.goto("/legacy");
});

test("menu opens, closes with Escape and returns focus", async ({ page }) => {
  const button = page.getByRole("button", { name: "Menu" });
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  const menu = page.getByRole("navigation", { name: "Menu" });
  await expect(menu.getByRole("link", { name: "Competitions" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});

test("menu link navigates and closes the menu", async ({ page }) => {
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
});

test("projects overlay opens and a card navigates to its chapter", async ({ page }) => {
  await page.getByRole("button", { name: "Projects" }).click();
  const dialog = page.getByRole("dialog", { name: "Chapters" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: /Competitions/ }).click();
  await expect(page).toHaveURL(/\/competitions$/);
  await expect(dialog).toBeHidden();
});

test("overlay closes with Escape and returns focus to Projects", async ({ page }) => {
  const projects = page.getByRole("button", { name: "Projects" });
  await projects.click();
  await expect(page.getByRole("dialog", { name: "Chapters" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Chapters" })).toBeHidden();
  await expect(projects).toBeFocused();
});

test("opening Projects while the menu is open closes the menu", async ({ page }) => {
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Projects" }).click();
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("dialog", { name: "Chapters" })).toBeVisible();
});

test("Contact goes to the contact section on About", async ({ page }) => {
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/about#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
});

test("dock buttons are at least 44px", async ({ page }) => {
  for (const name of ["Menu", "Projects"]) {
    const box = await page.getByRole("button", { name }).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  }
});

test("a page opened from the menu starts at the top", async ({ page, isMobile }) => {
  if (isMobile) await page.evaluate(() => window.scrollTo(0, 2000));
  else await page.mouse.wheel(0, 2400);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  // the home page is long, so Lenis is still coasting down here; wait until it stops or the scroll up is swallowed
  let last = -1;
  await expect
    .poll(async () => {
      const y = await page.evaluate(() => window.scrollY);
      const settled = y === last;
      last = y;
      return settled;
    })
    .toBe(true);
  // scrolling down hides the dock; a small scroll up brings it back
  if (!isMobile) await page.mouse.wheel(0, -100);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: "Harper Grey" }).click();
  await expect(page).toHaveURL(/\/harper-grey$/);
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("keyboard focus cannot reach the dock behind the overlay", async ({ page }) => {
  await page.getByRole("button", { name: "Projects" }).click();
  await expect(page.getByRole("dialog", { name: "Chapters" })).toBeVisible();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    for (const name of ["Menu", "Projects"]) {
      await expect(page.getByRole("button", { name })).not.toBeFocused();
    }
    await expect(page.getByRole("link", { name: "Skip to content" })).not.toBeFocused();
  }
});

test("the hidden dock comes back when focus moves into it", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard only");
  const projects = page.getByRole("button", { name: "Projects" });
  const dock = projects.locator("xpath=..");
  // the dock hides on Lenis scroll events, so wait until Lenis is running before wheeling
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.mouse.wheel(0, 2400);
  await expect(dock).toHaveCSS("opacity", "0");
  await projects.focus();
  await expect(dock).toHaveCSS("opacity", "1");
  await expect(dock).toHaveClass(/hidden/); // still scrolled down: it is focus that brought it back
});

test("opening the overlay puts focus on the first chapter card", async ({ page }) => {
  await page.getByRole("button", { name: "Projects" }).click();
  const dialog = page.getByRole("dialog", { name: "Chapters" });
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(1500); // let the cards finish rising in
  await expect(dialog.getByRole("link", { name: /Harper Grey/ })).toBeFocused();
});

test("a home row opens its case study on the chapter page", async ({ page }) => {
  await page.getByRole("link", { name: "Read the case study" }).nth(1).click();
  await expect(page).toHaveURL(/\/harper-grey#phishing-triage$/);
  await expect(page.locator("#phishing-triage h3")).toBeInViewport();
});

test("the skip link is the first tab stop and moves focus to the content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard only");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("home has one main, a primary nav and a footer", async ({ page }) => {
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
});

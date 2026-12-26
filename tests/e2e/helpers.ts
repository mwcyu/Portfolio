import type { Page } from "@playwright/test";

/** Mark the preloader as already seen so tests can interact with the legacy home page immediately. */
export async function skipPreloader(page: Page) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("preloader-seen", "1");
    } catch {}
  });
}

export const ROUTES = [
  { path: "/", h1: /^\s*Marco\s+Yu\s*$/ },
  { path: "/legacy", h1: /AI automation engineer in Richmond, BC/ },
  { path: "/harper-grey", h1: /legal AI platform and four automations/ },
  { path: "/competitions", h1: /Two projects built against a deadline/ },
  { path: "/side-projects", h1: /Smaller things, built to learn/ },
  { path: "/about", h1: /I build AI tools and automations at a law firm/ },
];

import { expect, test } from "@playwright/test";

test("chapter pages have their own title and description", async ({ page }) => {
  await page.goto("/competitions");
  await expect(page).toHaveTitle("Competitions, Marco Yu");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /RF signal classifier/);
});

test("the Open Graph image is a PNG", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("sitemap and robots are served", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
});

test("home describes the person as structured data", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data["@type"]).toBe("ProfilePage");
  expect(data.mainEntity).toMatchObject({ "@type": "Person", name: "Marco Yu" });
});

test("only the home page is offered to search engines", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  for (const path of ["/legacy", "/harper-grey", "/it-support"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

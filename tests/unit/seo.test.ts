import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteUrl } from "@/content/site";

describe("siteUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  async function load(env: Record<string, string | undefined>) {
    vi.stubEnv("SITE_URL", env.SITE_URL);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", env.VERCEL_PROJECT_PRODUCTION_URL);
    vi.resetModules();
    return (await import("@/content/site")).siteUrl;
  }

  it("prefers SITE_URL, then the Vercel production URL, then localhost", async () => {
    expect(await load({ SITE_URL: "https://a.example", VERCEL_PROJECT_PRODUCTION_URL: "b.example" })).toBe("https://a.example");
    expect(await load({ VERCEL_PROJECT_PRODUCTION_URL: "b.example" })).toBe("https://b.example");
    expect(await load({})).toBe("http://localhost:3000");
  });
});

describe("sitemap", () => {
  it("lists only the home page", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([siteUrl]);
  });
});

describe("robots", () => {
  it("allows everything and points at the sitemap", () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBe(`${siteUrl}/sitemap.xml`);
  });
});

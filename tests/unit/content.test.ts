import { describe, expect, it } from "vitest";
import { chapters, getChapter } from "@/content/chapters";
import { site } from "@/content/site";

describe("chapters", () => {
  it("has the four chapters in order", () => {
    expect(chapters.map((c) => c.slug)).toEqual([
      "harper-grey",
      "competitions",
      "side-projects",
      "about",
    ]);
  });

  it("has unique slugs", () => {
    const slugs = chapters.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("points every next link at an existing chapter", () => {
    for (const chapter of chapters) {
      expect(getChapter(chapter.next)).toBeDefined();
    }
  });

  it("links the chapters into one loop that visits every chapter", () => {
    const visited = new Set<string>();
    let current = chapters[0];
    for (let i = 0; i < chapters.length; i++) {
      visited.add(current.slug);
      current = getChapter(current.next)!;
    }
    expect(visited.size).toBe(chapters.length);
    expect(current.slug).toBe(chapters[0].slug);
  });

  it("links every home row to an existing chapter, and to an existing row when it names one", () => {
    const rows = site.home.sections.filter((s) => s.type === "row");
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      const [slug, id] = row.link!.href.slice(1).split("#");
      const chapter = getChapter(slug);
      expect(chapter).toBeDefined();
      if (id) expect(chapter!.sections.some((s) => s.type === "row" && s.id === id)).toBe(true);
    }
  });

  it("returns undefined for an unknown slug", () => {
    expect(getChapter("nope")).toBeUndefined();
  });

  it("gives every chapter a hero, meta and at least one section", () => {
    for (const chapter of chapters) {
      expect(chapter.hero.lead.length).toBeGreaterThan(0);
      expect(chapter.meta.description.length).toBeGreaterThan(0);
      expect(chapter.sections.length).toBeGreaterThan(0);
    }
  });
});

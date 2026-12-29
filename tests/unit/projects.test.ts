import { describe, expect, it } from "vitest";
import { motifs } from "@/components/art/motifs";
import { ICONS } from "@/components/home/icons";
import { hasMock } from "@/components/home/Mocks";
import { home } from "@/content/home";
import { projects, SELECTED_COUNT, SHORT } from "@/content/projects";

describe("projects", () => {
  it("gives every project its own id and artwork", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.art)).size).toBe(projects.length);
    for (const p of projects) expect(motifs[p.art], p.id).toBeDefined();
  });

  it("gives every project a tile drawing and a short name for each of its tracks", () => {
    for (const p of projects) {
      expect(ICONS[p.id], p.id).toBeDefined();
      for (const t of p.tracks) expect(SHORT[t], p.id).toBeDefined();
    }
  });

  it("puts every featured project, with its mock screen, among the selected ones", () => {
    const featured = projects.filter((p) => p.feature);
    expect(featured.length).toBeGreaterThan(0);
    for (const p of featured) {
      expect(projects.indexOf(p), p.id).toBeLessThan(SELECTED_COUNT);
      expect(hasMock(p.id), p.id).toBe(true);
    }
  });

  it("points every How I work example at a project", () => {
    for (const step of home.how.steps) {
      expect(projects.some((p) => p.id === step[3]), step[3]).toBe(true);
    }
  });

  it("has no unwritten [placeholders] or empty copy", () => {
    expect(JSON.stringify(projects)).not.toMatch(/\[[A-Z]|:""/);
  });
});

import { describe, expect, it } from "vitest";
import { motifs } from "@/components/art/motifs";
import { ICONS } from "@/components/home/icons";
import { hasMock } from "@/components/home/Mocks";
import { home } from "@/content/home";
import { homeIt } from "@/content/home-it";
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

  // each version of the one-page home: / and /it-support
  for (const [name, copy] of [
    ["home", home],
    ["IT support", homeIt],
  ] as const) {
    it(`${name}: puts every featured project, with its feature and mock screen, among the selected ones`, () => {
      const order = [
        ...copy.order,
        ...projects.map((p) => p.id).filter((id) => !copy.order.includes(id)),
      ];
      expect(copy.featured.length).toBeGreaterThan(0);
      for (const id of copy.featured) {
        expect(order.indexOf(id), id).toBeLessThan(SELECTED_COUNT);
        expect(projects.find((p) => p.id === id)?.feature, id).toBeDefined();
        expect(hasMock(id), id).toBe(true);
      }
    });

    it(`${name}: orders only projects that exist, once each`, () => {
      expect(new Set(copy.order).size).toBe(copy.order.length);
      for (const id of copy.order)
        expect(
          projects.some((p) => p.id === id),
          id,
        ).toBe(true);
    });

    it(`${name}: points every How I work example at a project`, () => {
      for (const step of copy.how.steps) {
        expect(
          projects.some((p) => p.id === step[3]),
          step[3],
        ).toBe(true);
      }
    });
  }

  it("has no unwritten [placeholders] or empty copy", () => {
    expect(JSON.stringify(projects)).not.toMatch(/\[[A-Z]|:""/);
  });
});

import { describe, expect, it } from "vitest";
import { motifs } from "@/components/art/motifs";
import { projects } from "@/content/projects";

describe("projects", () => {
  it("gives every project its own id and artwork", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.art)).size).toBe(projects.length);
    for (const p of projects) expect(motifs[p.art], p.id).toBeDefined();
  });

  it("has no unwritten [placeholders] or empty copy", () => {
    expect(JSON.stringify(projects)).not.toMatch(/\[[A-Z]|:""/);
  });
});

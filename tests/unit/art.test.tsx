import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Art } from "@/components/art/Art";
import { motifs } from "@/components/art/motifs";
import { chapters } from "@/content/chapters";
import { projects } from "@/content/projects";
import type { ArtKind } from "@/content/types";
import { buildArtTimeline } from "@/motion/artTimeline";

function artKindsUsedInContent(): ArtKind[] {
  const kinds: ArtKind[] = ["hero"];
  for (const chapter of chapters) {
    kinds.push(chapter.art);
    for (const section of chapter.sections) {
      if (section.type === "row" || section.type === "bleed") kinds.push(section.art);
    }
  }
  return kinds;
}

describe("Art", () => {
  it("has a motif for every art kind used in content", () => {
    for (const kind of artKindsUsedInContent()) {
      expect(motifs[kind], kind).toBeDefined();
    }
  });

  it("renders an svg whose background uses its own gradient", () => {
    const { container } = render(<Art kind="hook" />);
    const root = container.querySelector('[data-art="hook"]')!;
    expect(root).toHaveAttribute("aria-hidden", "true");
    const gradient = root.querySelector("linearGradient")!;
    expect(root.querySelector(`rect[fill="url(#${gradient.id})"]`)).not.toBeNull();
  });

  it("gives two artworks different gradient ids", () => {
    const { container } = render(
      <>
        <Art kind="hook" />
        <Art kind="hook" />
      </>,
    );
    const ids = [...container.querySelectorAll("linearGradient")].map((g) => g.id);
    expect(new Set(ids).size).toBe(2);
  });
});

describe("buildArtTimeline", () => {
  it.each(projects.map((p) => p.art))("%s animates only parts that exist, within five seconds", (kind) => {
    const warn = vi.spyOn(console, "warn"); // GSAP warns when a target is missing
    const { container } = render(<Art kind={kind} />);
    const tl = buildArtTimeline(container.querySelector<HTMLElement>("[data-art]")!, kind);
    expect(tl.duration()).toBeGreaterThan(0.9);
    // longer than this and it would need a pause button (WCAG 2.2.2)
    expect(tl.duration()).toBeLessThanOrEqual(5);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});

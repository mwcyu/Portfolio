import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Art } from "@/components/art/Art";
import { motifs } from "@/components/art/motifs";
import { chapters } from "@/content/chapters";
import type { ArtKind } from "@/content/types";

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

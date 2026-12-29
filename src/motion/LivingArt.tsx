"use client";

import { useRef } from "react";
import { Art } from "@/components/art/Art";
import type { ArtKind } from "@/content/types";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "./gsap";
import { buildArtTimeline } from "./artTimeline";

/** An <Art> that draws itself when it arrives, acts out what the project does, and plays again on hover. */
export function LivingArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const art = ref.current!;
        // the parallax moves the artwork inside its frame, so watch the frame
        const host = art.closest<HTMLElement>("button, figure") ?? art;
        const tl = buildArtTimeline(art, kind);
        ScrollTrigger.create({
          trigger: host,
          start: "center 88%",
          once: true,
          onEnter: () => tl.play(),
        });

        const replay = (e: PointerEvent) => {
          if (e.pointerType === "mouse" && tl.progress() === 1) tl.restart();
        };
        host.addEventListener("pointerenter", replay);
        return () => host.removeEventListener("pointerenter", replay);
      });
    },
    { scope: ref, dependencies: [kind], revertOnUpdate: true },
  );

  return <Art ref={ref} kind={kind} className={className} />;
}

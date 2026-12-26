"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { chapters } from "@/content/chapters";
import { site } from "@/content/site";
import { gsap, MOTION, useGSAP } from "@/motion/gsap";
import styles from "./Menu.module.css";

type Props = { open: boolean; onClose: () => void };

const LINKS = [
  { href: "/legacy", title: "Home" },
  ...chapters.map((c) => ({ href: `/${c.slug}`, title: c.title })),
];

export function Menu({ open, onClose }: Props) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      if (!open) return;
      ref.current!.querySelector("a")?.focus({ preventScroll: true });
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from("li a", {
          yPercent: 100,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.06,
          delay: 0.15,
        });
      });
    },
    { dependencies: [open], scope: ref, revertOnUpdate: true },
  );

  return (
    <>
      <div className={`${styles.scrim} ${open ? styles.scrimOn : ""}`} onClick={onClose} />
      <nav
        ref={ref}
        id="menu"
        aria-label="Menu"
        className={`${styles.menu} ${open ? styles.open : ""}`}
      >
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={onClose}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.small}>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
        </div>
      </nav>
    </>
  );
}

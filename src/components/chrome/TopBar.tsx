"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLenis } from "lenis/react";
import { isLegacy } from "@/content/chapters";
import { site } from "@/content/site";
import { Island } from "./Island";
import styles from "./TopBar.module.css";

/** The legacy pages keep the bar they were built with; everywhere else gets the island. */
export function TopBar() {
  const legacy = isLegacy(usePathname());
  const [hidden, setHidden] = useState(false);

  // the bar has no background, so slide it away while scrolling down instead of letting it sit on the copy
  useLenis((lenis) => setHidden(lenis.direction === 1 && lenis.scroll > 80));

  if (!legacy) return <Island />;

  return (
    <header>
      <nav aria-label="Primary" className={`${styles.top} ${hidden ? styles.hidden : ""}`}>
        <Link className={styles.about} href="/about">
          About
        </Link>
        <Link className={styles.logo} href="/" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <Link className={styles.contact} href="/about#contact">
          Contact
        </Link>
      </nav>
    </header>
  );
}

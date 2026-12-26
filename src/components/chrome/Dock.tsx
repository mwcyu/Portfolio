"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLenis } from "lenis/react";
import { isLegacy } from "@/content/chapters";
import { Menu } from "./Menu";
import { SelectOverlay } from "./SelectOverlay";
import styles from "./Dock.module.css";

/** The legacy pages' menu and projects buttons. */
export function Dock() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectOpen, setSelectOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const projectsButton = useRef<HTMLButtonElement>(null);

  // close everything when the route changes (React docs: "adjusting state when a prop changes")
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
    setSelectOpen(false);
  }

  // duck out of the way while scrolling down past the first screen
  useLenis((lenis) => setHidden(lenis.direction === 1 && lenis.scroll > window.innerHeight));

  // the dock is inert while the overlay is open; un-inert it before moving focus back (React docs: flushSync)
  function closeSelect() {
    flushSync(() => setSelectOpen(false));
    projectsButton.current?.focus();
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (selectOpen) {
        closeSelect();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, selectOpen]);

  if (!isLegacy(pathname)) return null;

  return (
    <>
      <div
        className={`${styles.dock} ${hidden && !menuOpen ? styles.hidden : ""}`}
        inert={selectOpen}
      >
        <button
          ref={projectsButton}
          type="button"
          className={styles.work}
          aria-expanded={selectOpen}
          aria-controls="select"
          onClick={() => {
            setMenuOpen(false);
            setSelectOpen(true);
          }}
        >
          Projects
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </button>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuBtn}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr">Menu</span>
          <i />
          <i />
        </button>
      </div>
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SelectOverlay open={selectOpen} onClose={closeSelect} />
    </>
  );
}

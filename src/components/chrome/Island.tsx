"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IT_SUPPORT_PATH } from "@/content/paths";
import { site } from "@/content/site";
import styles from "./Island.module.css";

// in page order: the last one scrolled past is the current section
const LINKS = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "experience", title: "Experience" },
  { id: "contact", title: "Contact" },
];
// phones always show the small pill, and it opens into a list of the links; matches Island.module.css
const PHONE = "(max-width: 650px)";
// the versions of the one-page home: their links stay on the version that is open
const ONE_PAGES = ["/", IT_SUPPORT_PATH];
// until there is a file to download, the link goes to the contact block, where the résumé button will be
const RESUME = site.resume || "/#contact";

/**
 * The home page's header: a pill of links that shrinks to the current section while scrolling down.
 * Phones have no room for the row of links, so there the pill stays small and opens as a menu.
 */
export function Island() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const full = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [down, setDown] = useState(false);
  const [held, setHeld] = useState(false); // opened by hover, tap or keyboard while scrolled down
  const [current, setCurrent] = useState<string>();
  const [here, setHere] = useState<string>(); // what the small pill says: the section on screen
  const [heroName, setHeroName] = useState(pathname === "/"); // the hero is showing the name already
  const [phone, setPhone] = useState(false);
  const small = (down || phone) && !held;

  // touch screens keep :hover on the last thing tapped, so only trust it where there is a real pointer
  const hovered = () =>
    window.matchMedia("(hover: hover)").matches && nav.current!.matches(":hover");

  // native scroll events, not useLenis: Lenis is not running under reduced motion
  useEffect(() => {
    let last = 0; // so a page that loads partway down starts small
    function update() {
      const y = window.scrollY;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const line = window.innerHeight * 0.55; // where ThemeObserver swaps the colours
      ring.current!.style.strokeDashoffset = String(1 - Math.min(1, y / Math.max(1, end)));
      setCurrent(
        LINKS.findLast(({ id }) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= line;
        })?.id,
      );
      // every section of the home page names itself for the small pill
      const passed = [...document.querySelectorAll<HTMLElement>("[data-island]")].findLast(
        (el) => el.getBoundingClientRect().top <= line,
      );
      setHere(passed?.dataset.island);
      const name = document.getElementById("hero-name");
      setHeroName(!!name && name.getBoundingClientRect().bottom > 0);

      if (Math.abs(y - last) < 5) return;
      setDown(y > last && y > 80);
      if (y > last && !hovered() && !nav.current!.querySelector(":focus-visible")) setHeld(false);
      last = y;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // the open menu closes on a tap anywhere else
  useEffect(() => {
    if (!phone || !held) return;
    function close(e: PointerEvent) {
      if (!nav.current!.contains(e.target as Node)) setHeld(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [phone, held]);

  // CSS cannot animate to an automatic width, so give the pill the width of whichever side is showing
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const side = small ? now.current! : full.current!;
      nav.current!.style.setProperty("--w", `${side.offsetWidth}px`);
      // the open menu on a phone is a column of links, so it is taller
      nav.current!.style.setProperty("--h", `${small ? 46 : Math.max(56, side.offsetHeight)}px`);
    });
    observer.observe(full.current!);
    observer.observe(now.current!);
    return () => observer.disconnect();
  }, [small]);

  const label = here ?? site.name;
  const base = ONE_PAGES.includes(pathname) ? pathname : "/";

  return (
    <header>
      <nav
        ref={nav}
        aria-label="Primary"
        className={`${styles.island} ${small ? styles.small : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
        onBlur={(e) => {
          // the button also loses focus when it hides itself on opening
          if (e.target === now.current || e.currentTarget.contains(e.relatedTarget)) return;
          if (!hovered()) setHeld(false);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || small || !(down || phone)) return;
          flushSync(() => setHeld(false));
          now.current!.focus();
        }}
      >
        <button
          ref={now}
          type="button"
          className={styles.now}
          aria-label={`${label}, open navigation`}
          aria-expanded={!small}
          onClick={(e) => {
            flushSync(() => setHeld(true));
            // detail is 0 for a key press; after a tap, focus would keep the pill open while scrolling
            if (e.detail !== 0) return;
            const links = [...full.current!.querySelectorAll("a")];
            links.find((a) => a.offsetWidth > 0)!.focus(); // phones hide the name
          }}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="8" />
            <circle
              ref={ring}
              cx="10"
              cy="10"
              r="8"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>
          {label}
          <span className={styles.burger} aria-hidden="true" />
        </button>
        <div ref={full} className={styles.full}>
          {!heroName && (
            <Link className={styles.name} href={base} aria-label={`${site.name}, home`}>
              {site.name}
            </Link>
          )}
          {/* on a phone, choosing a link closes the menu */}
          <div className={styles.links} onClick={() => phone && setHeld(false)}>
            {LINKS.map(({ id, title }) => (
              <Link
                key={id}
                href={`${base}#${id}`}
                aria-current={id === current ? "location" : undefined}
              >
                {title}
              </Link>
            ))}
            {site.resume ? <a href={RESUME}>Résumé</a> : <Link href={RESUME}>Résumé</Link>}
          </div>
        </div>
      </nav>
    </header>
  );
}

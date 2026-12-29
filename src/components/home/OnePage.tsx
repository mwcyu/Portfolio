"use client";

// The home page: all work on one page, every project opens in a dialog with its own address (/#legal-ai).
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Art } from "@/components/art/Art";
import { CloudHero } from "@/components/hero/CloudHero";
import { Row } from "@/components/sections/Row";
import { projects, SELECTED, TRACKS, type Project } from "@/content/projects";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/motion/gsap";
import { Parallax } from "@/motion/Parallax";
import { Reveal } from "@/motion/Reveal";
import s from "./OnePage.module.css";
import stars from "./stars.webp";

function Tag({ p }: { p: Project }) {
  return (
    <span className={s.tags}>
      <span className={`wide ${s.status} ${p.status.startsWith("Shipped") ? s.solid : ""}`}>
        {p.status}
      </span>
      <span className="muted">{p.tracks.join(", ")}</span>
    </span>
  );
}

// label, main line, detail
type Sheet = [string, [string, string, string?][]];
const SHEETS: Sheet[] = [
  [
    "Experience",
    [
      [
        "Jan 2026 to present",
        "Harper Grey LLP, IT Support Technician",
        "20+ tickets a day for a 280-person firm, 60+ laptops imaged and deployed, and the tools on this page.",
      ],
      [
        "Sept 2025 to present",
        "BCIT Learning Commons, Peer Tutor",
        "About 30 students in Linux, networking, Git and programming.",
      ],
      ["Jan to May 2025", "Private Python Tutor", "Students' grades rose by up to 30%."],
      [
        "Education",
        "BCIT, Computer Information Technology diploma",
        "December 2026. GPA 95%. Microsoft Certified: Azure Fundamentals, June 2025.",
      ],
      [
        "Awards",
        "1st place, Red Team DefTech Hackathon, Vancouver",
        "National Grand Finalist, 2026. 3rd of 12, BCIT ISSP Project Expo, 2025.",
      ],
      [
        "Languages",
        "English and Cantonese (fluent), Mandarin (conversational), Chinese (read and write).",
      ],
    ],
  ],
  [
    "Skills",
    [
      ["AI and LLM", "Claude API, OpenAI API, MCP, RAG (pgvector), LangGraph, n8n, Claude Code"],
      ["Machine learning and data", "scikit-learn, PyTorch, pandas, NumPy, Tableau, Power BI, SQL"],
      ["Software", "Python, TypeScript, Node.js, Next.js, React, Flask, PostgreSQL"],
      [
        "Automation and IT",
        "PowerShell, Microsoft Graph API, Azure Automation, Logic Apps, Power Apps, Freshservice, PDQ Deploy",
      ],
      ["Infrastructure and DevOps", "Linux, Docker, Proxmox VE, NGINX, Jenkins, GitHub Actions"],
    ],
  ],
];

const inTrack = (t: string) =>
  t === SELECTED
    ? projects.slice(0, 6)
    : projects.filter((p) => t === "All" || p.tracks.includes(t));
const inHash = () => projects.find((p) => `#${p.id}` === window.location.hash);

export function OnePage() {
  const [track, setTrack] = useState(SELECTED);
  const [openId, setOpenId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const wall = useRef<HTMLUListElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLElement>(null);
  // the star field is taller than the screen and drifts up by the spare height over the whole page
  useGSAP(() => {
    // full strength behind the hero and the contact block, faint behind the text in between
    const stars = sky.current!.firstElementChild;
    const fade = (trigger: Element | string) => ({
      trigger,
      start: "top bottom",
      end: "top 40%",
      scrub: true,
    });
    gsap.to(stars, { opacity: 0.25, ease: "none", scrollTrigger: fade(intro.current!) });
    gsap.fromTo(
      stars,
      { opacity: 0.25 },
      { opacity: 1, ease: "none", immediateRender: false, scrollTrigger: fade("#contact") },
    );
    gsap.matchMedia().add(MOTION, () => {
      gsap.to(sky.current, {
        y: () => window.innerHeight - sky.current!.offsetHeight,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  });
  // true when opening a project added a history entry, so closing can step back over it
  const pushed = useRef(false);

  const show = (id: string) => {
    setOpenId(id);
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };
  // Safari does not focus a tapped button, so focus it here: the dialog gives focus back to it on close
  const open = (id: string, from?: HTMLElement) => {
    from?.focus();
    if (dialog.current?.open) {
      window.history.replaceState(null, "", `#${id}`);
    } else {
      window.history.pushState(null, "", `#${id}`);
      pushed.current = true;
    }
    show(id);
  };
  const onClose = () => {
    setOpenId(null);
    if (inHash()) {
      if (pushed.current) window.history.back();
      else window.history.replaceState(null, "", window.location.pathname);
    }
    pushed.current = false;
  };
  // the address decides which project is open: shared links, Back and Forward
  useEffect(() => {
    const sync = () => {
      const p = inHash();
      if (p) show(p.id);
      else dialog.current?.close();
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  // the button goes away once used, so move focus to the first project it revealed
  const showAll = () => {
    const before = wall.current!.querySelectorAll("button").length - 1;
    flushSync(() => setTrack("All"));
    wall.current!.querySelectorAll("button")[before]?.focus({ preventScroll: true });
  };
  const shown = inTrack(track);
  const rows = track === SELECTED || track === "All" ? shown.filter((p) => p.row) : [];
  const tiles = shown.filter((p) => !rows.includes(p));
  const m = projects.find((p) => p.id === openId) ?? projects[0];
  const next = shown[(shown.indexOf(m) + 1) % shown.length];
  // filtering changes the page height, so the scroll-driven colours need new positions
  useEffect(() => ScrollTrigger.refresh(), [track]);

  return (
    <>
      {/* a fixed star field behind the whole page; globals.css makes the sections see-through for it */}
      <div ref={sky} data-stars="" aria-hidden="true">
        <div style={{ backgroundImage: `url(${stars.src})` }} />
      </div>
      <CloudHero />
      <section id="about" ref={intro} className={s.about} data-theme="night">
        <Reveal as="h2" className="serif">
          I design and build AI automation by talking with the people who will use it.
        </Reveal>
        <p>
          I started at Harper Grey LLP in January 2026 as an IT Support Technician, and began work
          on its Legal AI Platform that May. Working closely with staff and lawyers taught me what
          people need and will use, so I listen to their pain points first.
        </p>
      </section>

      <div id="work">
        <section className={s.head} data-theme="night">
          <Reveal as="h2" className="serif">
            Featured work
          </Reveal>
          <p className="muted">Open any project to read how it was built.</p>
        </section>
        <section className={s.filterBar} data-theme="night">
          <div className={s.filters} role="group" aria-label="Filter projects">
            {TRACKS.map((t) => (
              <button key={t} type="button" aria-pressed={t === track} onClick={() => setTrack(t)}>
                {t} ({inTrack(t).length})
              </button>
            ))}
          </div>
          <p className="sr" aria-live="polite">
            {shown.length} projects shown
          </p>
        </section>
        {/* the links work on their own; a plain click also gets the history entry that Back steps over */}
        <div
          onClick={(e) => {
            const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
            if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
            e.preventDefault();
            open(link.hash.slice(1), link);
          }}
        >
          {rows.map((p, i) => (
            <Row
              key={p.id}
              art={p.art}
              {...p.row!}
              fact={p.result}
              whose={p.role}
              made={p.stack}
              link={{ href: `#${p.id}`, label: "Read how it was built" }}
              alt={i % 2 === 1}
              theme="night"
            />
          ))}
        </div>
        <section className={s.work} data-theme="night">
          <ul className={s.wall} ref={wall}>
            {tiles.map((p) => (
              <li key={p.id} className={p.id === "legal-ai" ? s.lead : undefined}>
                <button
                  type="button"
                  className={s.tile}
                  onClick={(e) => open(p.id, e.currentTarget)}
                >
                  {p.id === "legal-ai" ? (
                    <span className={s.tileArt}>
                      <Parallax variant="row" className={s.media}>
                        <Art kind={p.art} className={s.fill} />
                      </Parallax>
                    </span>
                  ) : (
                    <Art kind={p.art} className={s.tileArt} />
                  )}
                  <span className={s.tileTitle}>{p.title}</span>
                  {p.id === "legal-ai" ? (
                    <>
                      <span className={s.leadText}>
                        Lawyers and staff use it to research with cited sources, analyze documents
                        and draft their work.
                      </span>
                      <span className="muted">
                        {p.role}. {p.result}.
                      </span>
                      <span className={s.leadLink}>
                        <span className="ul">Read how it was built</span>
                      </span>
                    </>
                  ) : (
                    <span className="muted">{p.result}</span>
                  )}
                </button>
              </li>
            ))}
            {track === SELECTED && (
              <li className={s.more}>
                <button type="button" onClick={showAll}>
                  Show all {projects.length} projects
                </button>
              </li>
            )}
          </ul>
        </section>
      </div>

      {SHEETS.map(([title, rows]) => (
        <section
          key={title}
          id={title.toLowerCase()}
          className={s.sheet}
          data-theme="night-deep"
          data-island={title}
        >
          <Reveal as="h2" className="serif">
            {title}
          </Reveal>
          <dl>
            {rows.map(([label, main, detail]) => (
              <div key={label}>
                <dt className="muted">{label}</dt>
                <dd>
                  <span className="serif">{main}</span>
                  {detail && <span className="muted">{detail}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      {/* native modal dialog: traps focus, Esc closes, page behind goes inert; data-lenis-prevent lets it scroll */}
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-labelledby="pm-title"
        onClose={onClose}
        data-lenis-prevent=""
      >
        <div className={s.dHead}>
          <div>
            <Tag p={m} />
            <h2 id="pm-title" className="serif">
              {m.title}
            </h2>
          </div>
          <button
            type="button"
            className={s.x}
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <svg
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 3l12 12M15 3L3 15" />
            </svg>
          </button>
        </div>
        <p className={s.summary}>{m.summary}</p>
        <p className={s.meta}>
          <span>
            <strong>Role:</strong> {m.role}
          </span>
          {m.when && (
            <span>
              <strong>When:</strong> {m.when}
            </span>
          )}
        </p>
        {m.sections.map((sec) => (
          <div key={sec.h}>
            <h3>{sec.h}</h3>
            <p>{sec.text}</p>
          </div>
        ))}
        {m.lesson && (
          <div className={s.lesson}>
            <h3>What went wrong, or what I&apos;d change</h3>
            <p>{m.lesson}</p>
          </div>
        )}
        <p className={s.small}>
          <strong>Stack:</strong> {m.stack}
        </p>
        {m.repo && (
          <p className={s.small}>
            <a className="ul" href={m.repo}>
              See the code on GitHub
            </a>
          </p>
        )}
        <div className={s.dFoot}>
          <button type="button" className="ul" onClick={() => dialog.current?.close()}>
            Close
          </button>
          <button type="button" className="ul" onClick={() => open(next.id)}>
            Next: {next.title}
          </button>
        </div>
      </dialog>
    </>
  );
}

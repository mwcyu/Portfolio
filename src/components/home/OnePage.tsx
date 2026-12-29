"use client";

// The home page: all work on one page, every project opens in a dialog with its own address (/#legal-ai).
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CloudHero } from "@/components/hero/CloudHero";
import { ChapterHead } from "@/components/sections/ChapterHead";
import { FactsRow } from "@/components/sections/FactsRow";
import { ListBlock } from "@/components/sections/ListBlock";
import { Row } from "@/components/sections/Row";
import { projects, SELECTED, TRACKS, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { ScrollTrigger } from "@/motion/gsap";
import { LivingArt } from "@/motion/LivingArt";
import { Parallax } from "@/motion/Parallax";
import { Reveal } from "@/motion/Reveal";
import s from "./OnePage.module.css";

const steps = [
  [
    "Start from the people",
    "I am the first person staff call, so I see what slows them down. I resolve 20+ tickets a day.",
    "legal-ai",
    "Voice dictation and dark mode in the Legal AI Platform both came from lawyers asking for them.",
  ],
  [
    "Pick the right tool",
    "Scripts and workflow tools for rule-based work. AI where the work needs an intelligence layer.",
    "mailbox",
    "The mailbox tool moved from Power Automate to Logic Apps so staff need no premium licence.",
  ],
  [
    "Build with AI on top of fundamentals",
    "I build with Claude Code every day: refine the idea, write a specification, write the tests before the code, and review the code until I understand it.",
    "fileshare",
    "The file share migration tool was written mostly with Claude Code and Cursor under my direction.",
  ],
  [
    "Evaluate before trusting it",
    "Model answers vary from run to run, so one good answer proves nothing. I run the same scenarios several times.",
    "clinical",
    "The feedback assistant was tested on 120 scenarios, each run 3 times, and with 25+ people.",
  ],
  [
    "Hand it over",
    "Someone else has to be able to run it. I write SOPs, knowledge base articles and user guides for the automations I build.",
    "servicedesk",
    "I showed Central Services how to customize Freshservice themselves.",
  ],
];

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
    // the event arrives late: a quick Back then Forward has already opened the dialog again
    if (dialog.current?.open) return;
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
      <CloudHero />
      <section id="about" className={`grid ${s.about}`} data-theme="night">
        <Reveal as="h2" className="serif">
          About
        </Reveal>
        <div className={s.aboutText}>
          <p>
            I&apos;m one of two engineers building the Legal AI Platform at Harper Grey LLP, a
            280-person law firm in Vancouver. I built its voice dictation, its web search with
            citations, and its search across all the documents in a matter. My role is IT Support
            Technician / AI Platform Developer.
          </p>
          <p className="muted">
            I also support the people who use it, so I hear first when something doesn&apos;t work.
            That is how voice dictation and dark mode got built: lawyers asked for them.
          </p>
          <p>I&apos;m looking for AI engineer roles from January 2027.</p>
          <p className={s.aboutLinks}>
            <a className="ul" href={`mailto:${site.email}`}>
              Email me
            </a>
            <a className="ul" href="#experience">
              Experience and education
            </a>
          </p>
        </div>
      </section>
      <FactsRow
        theme="night"
        items={[
          { value: "100+", label: "people use the Legal AI Platform each month" },
          { value: "120", label: "test scenarios, each run 3 times, for the clinical assistant" },
          { value: "~100%", label: "test coverage on the platform's model provider layer" },
          { value: "1st", label: "Red Team DefTech Hackathon, Vancouver" },
        ]}
      />

      <div id="work">
        <ChapterHead theme="night" title="Work" text="Open any project to read how it was built." />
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
              live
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
                        <LivingArt kind={p.art} className={s.fill} />
                      </Parallax>
                    </span>
                  ) : (
                    <LivingArt kind={p.art} className={s.tileArt} />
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

      <ChapterHead
        theme="sky-violet"
        title="How I work"
        text="Five steps. Each example opens the project where it happened."
      />
      <section className={s.steps} data-theme="sky-violet">
        <ol>
          {steps.map(([title, text, id, example], i) => (
            <li key={title}>
              <span className={s.num}>{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
              <button type="button" onClick={(e) => open(id, e.currentTarget)}>
                {example} <span className="ul">Open it</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <div id="experience" className={s.background}>
        <ListBlock
          theme="sky-plum"
          heading="h2"
          title="Experience"
          items={[
            {
              term: "Harper Grey LLP, IT Support Technician / AI Platform Developer",
              detail:
                "Jan 2026 to present. One of two engineers on the Legal AI Platform since May 2026. Shipped 9 internal tools in the first year, while resolving 20+ support tickets a day for a 280-person firm.",
            },
            {
              term: "BCIT School of Health Sciences, Team and Technical Lead",
              detail:
                "Sept to Dec 2025, student project for a client. Led a team of 8 to build the Clinical Feedback Helper, an AI assistant for nursing preceptors that runs about 100 sessions a month.",
            },
            {
              term: "BCIT Learning Commons, Peer Tutor",
              detail:
                "Sept 2025 to present. About 30 students in Linux, networking, Git and programming.",
            },
            {
              term: "Private Python Tutor",
              detail: "Jan to May 2025. Students' grades rose by up to 30%.",
            },
          ]}
        />
        <ListBlock
          theme="sky-plum"
          heading="h2"
          title="Education and awards"
          items={[
            {
              term: "Education",
              detail:
                "BCIT, Computer Information Technology diploma, December 2026. GPA 95%. Microsoft Certified: Azure Fundamentals, June 2025.",
            },
            {
              term: "Awards",
              detail:
                "1st place, Red Team DefTech Hackathon, Vancouver, and national Grand Finalist, 2026. 3rd of 12, BCIT ISSP Project Expo, 2025.",
            },
            {
              term: "Languages",
              detail:
                "English and Cantonese (fluent), Mandarin (conversational), Chinese (read and write).",
            },
          ]}
        />
        <ListBlock
          theme="sky-plum"
          heading="h2"
          title="Skills"
          items={[
            {
              term: "AI and LLM",
              detail:
                "Claude API, OpenAI Responses API, tool calling, MCP, RAG, pgvector, Pinecone, LangGraph, n8n, prompt caching, scenario testing, Claude Code",
            },
            {
              term: "Machine learning and data",
              detail: "scikit-learn, PyTorch, pandas, NumPy, Tableau, Power BI, SQL",
            },
            {
              term: "Software",
              detail: "Python, TypeScript, Node.js, Next.js, React, Flask, PostgreSQL",
            },
            {
              term: "Automation and IT",
              detail:
                "PowerShell, Microsoft Graph API, Azure Automation, Logic Apps, Power Apps, Freshservice, PDQ Deploy",
            },
            {
              term: "Infrastructure and DevOps",
              detail: "Linux, Docker, Proxmox VE, NGINX, Jenkins, GitHub Actions",
            },
          ]}
        />
      </div>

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

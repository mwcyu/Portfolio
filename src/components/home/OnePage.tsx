"use client";

// The home page: all work on one page, every project opens in a dialog with its own address (/#legal-ai).
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { CloudHero } from "@/components/hero/CloudHero";
import { home, type HomeCopy } from "@/content/home";
import {
  projects,
  SELECTED,
  SELECTED_COUNT,
  SHORT,
  TRACKS,
  type Project,
} from "@/content/projects";
import { site } from "@/content/site";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/motion/gsap";
import { Reveal } from "@/motion/Reveal";
import { ICONS } from "./icons";
import { hasMock, LegalDiagram, Mock } from "./Mocks";
import s from "./OnePage.module.css";
import stars from "./stars.webp";
import portrait from "./portrait.webp";

/** A dot and the status: green while the project is running in production. */
function Status({ p }: { p: Project }) {
  return (
    <span className={s.status}>
      <span className={p.status === "In production" ? s.live : undefined} aria-hidden="true" />
      {p.status}
    </span>
  );
}

const Arrow = () => <span aria-hidden="true">→</span>;

/** The projects in the order one version of the page shows them: its `order` first, then the rest. */
const inOrder = (order: string[]) => [
  ...order.map((id) => projects.find((p) => p.id === id)!),
  ...projects.filter((p) => !order.includes(p.id)),
];
const inTrack = (all: Project[], t: string) =>
  t === SELECTED
    ? all.slice(0, SELECTED_COUNT)
    : all.filter((p) => t === "All" || p.tracks.includes(t));
const inHash = () => projects.find((p) => `#${p.id}` === window.location.hash);

export function OnePage({ copy = home }: { copy?: HomeCopy }) {
  const all = inOrder(copy.order);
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
    // the close event arrives late: Back then a quick Forward has the dialog open again by now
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
  // a link to a project works on its own; a plain click also gets the history entry that Back steps over
  const onProjectLink = (e: MouseEvent) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = link.hash.slice(1);
    if (!projects.some((p) => p.id === id)) return; // a link to a section of the page
    e.preventDefault();
    open(id, link);
  };
  // the button goes away once used, so move focus to the first project it revealed
  const showAll = () => {
    const before = wall.current!.querySelectorAll("button").length;
    flushSync(() => setTrack("All"));
    wall.current!.querySelectorAll("button")[before]?.focus({ preventScroll: true });
  };
  const shown = inTrack(all, track);
  const rows =
    track === SELECTED || track === "All"
      ? shown.filter((p) => p.feature && copy.featured.includes(p.id))
      : [];
  const tiles = shown.filter((p) => !rows.includes(p));
  const m = projects.find((p) => p.id === openId) ?? projects[0];
  // Next steps through the filter's projects; with no filter picked, or for a project opened from
  // outside the filter, it steps through all of them
  const list = track !== SELECTED && shown.includes(m) ? shown : all;
  const next = list[(list.indexOf(m) + 1) % list.length];
  // filtering changes the page height, so the scroll-driven colours need new positions
  useEffect(() => ScrollTrigger.refresh(), [track]);

  const { about, work, how, experience } = copy;

  return (
    <>
      {/* a fixed star field behind the whole page; globals.css makes the sections see-through for it */}
      <div ref={sky} data-stars="" aria-hidden="true">
        <div style={{ backgroundImage: `url(${stars.src})` }} />
      </div>
      <CloudHero hero={copy.hero} />
      <div className={s.page} onClick={onProjectLink}>
        <section ref={intro} className={`${s.wrap} ${s.proof}`} aria-label="In numbers" data-theme="night">
          <ul>
            {copy.proof.map(([value, label]) => (
              <li key={label}>
                <strong>{value}</strong>
                <span className="muted">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className={`${s.wrap} ${s.about}`} data-theme="night" data-island="About">
          <div className={s.aboutSide}>
            <Image
              src={portrait}
              alt={about.portrait}
              className={s.portrait}
              sizes="(max-width: 650px) 112px, 380px"
              placeholder="blur"
            />
            <p className={`muted ${s.caption}`}>{about.caption}</p>
          </div>
          <div className={s.aboutMain}>
            <h2 className={`wide ${s.label}`}>About</h2>
            <Reveal as="p" className={s.lead}>
              {about.lead} <em>{about.leadAccent}</em>
            </Reveal>
            <div className={s.aboutBody}>
              <p>{about.body[0]}</p>
              <p className="muted">{about.body[1]}</p>
            </div>
            <p className={s.links}>
              <a className="ul" href="#experience">
                {about.link}
              </a>
              <a className="ul" href={site.github}>
                GitHub
              </a>
              <a className="ul" href={site.linkedin}>
                LinkedIn
              </a>
            </p>
          </div>
        </section>

        <section id="work" className={s.work} data-theme="night" data-island="Work">
          <div className={`${s.wrap} ${s.workHead}`}>
            <div>
              <Reveal as="h2">{work.title}</Reveal>
              <p className="muted">{work.text}</p>
            </div>
            <div className={s.filters} role="group" aria-label="Filter projects">
              {TRACKS.map((t) => (
                <button key={t} type="button" aria-pressed={t === track} onClick={() => setTrack(t)}>
                  {t === SELECTED ? t : `${t} (${inTrack(all, t).length})`}
                </button>
              ))}
            </div>
            <p className="sr" aria-live="polite">
              {shown.length} projects shown
            </p>
          </div>

          {rows.map((p, i) => (
            <article key={p.id} className={`${s.wrap} ${s.row} ${i % 2 ? s.alt : ""}`}>
              <Mock id={p.id} className={s.rowFrame} />
              <div className={s.rowCopy}>
                <p className={`wide ${s.kicker}`}>
                  {String(i + 1).padStart(2, "0")} · {p.tracks.join(", ")}
                </p>
                <Reveal as="h3">{p.feature!.title ?? p.title}</Reveal>
                <p className={s.rowStatus}>
                  <Status p={p} />
                </p>
                <Reveal as="p" className={s.quote}>
                  {p.feature!.quote}
                </Reveal>
                <p className={s.rowBody}>{p.feature!.body}</p>
                <dl
                  className={s.stats}
                  style={{ "--n": p.feature!.stats.length } as React.CSSProperties}
                >
                  {p.feature!.stats.map(([value, label]) => (
                    <div key={label}>
                      <dt>{value}</dt>
                      <dd className="muted">{label}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`muted ${s.stack}`}>{p.feature!.stack}</p>
                <a className={`ul ${s.rowLink}`} href={`#${p.id}`}>
                  {work.link} <Arrow />
                </a>
              </div>
            </article>
          ))}

          <div className={`${s.wrap} ${s.more}`}>
            {rows.length > 0 && <h3 className={`wide ${s.label}`}>{work.more}</h3>}
            <ul className={s.tiles} ref={wall}>
              {tiles.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className={s.tile}
                    onClick={(e) => open(p.id, e.currentTarget)}
                  >
                    <svg viewBox="0 0 32 32" aria-hidden="true">
                      {ICONS[p.id]}
                    </svg>
                    <span className={s.tileText}>
                      <span className={`wide ${s.tileTags}`}>
                        {p.tracks.map((t) => SHORT[t]).join(", ")}
                      </span>
                      <span className={s.tileTitle}>{p.title}</span>
                      <Status p={p} />
                      <span className={`muted ${s.tileBlurb}`}>{p.result}.</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {track === SELECTED && (
              <button type="button" className={`btn ${s.showAll}`} onClick={showAll}>
                Show all {projects.length} projects
              </button>
            )}
          </div>
        </section>

        <section id="how" className={s.how} data-theme="night-deep" data-island="How I work">
          <div className={s.wrap}>
            <div className={s.howHead}>
              <Reveal as="h2">{how.title}</Reveal>
              <p className="muted">{how.text}</p>
            </div>
            <ol className={s.steps}>
              {how.steps.map(([title, text, link, id], i) => (
                <li key={title}>
                  <span className={s.stepNum} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="muted">{text}</p>
                    <a className="ul" href={`#${id}`}>
                      {link} <Arrow />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="experience"
          className={s.exp}
          data-theme="night-deep"
          data-island="Experience"
        >
          <div className={s.wrap}>
            <div className={s.jobs}>
              <Reveal as="h2">{experience.title}</Reveal>
              {experience.jobs.map(([when, where, role, detail]) => (
                <div key={where} className={s.job}>
                  <span className="muted">{when}</span>
                  <div>
                    <h3>{where}</h3>
                    {role && <p className={`muted ${s.role}`}>{role}</p>}
                    <p className={s.detail}>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={s.notes}>
              {experience.notes.map(([title, main, second]) => (
                <div key={title}>
                  <h2 className={`wide ${s.label}`}>{title}</h2>
                  <p>{main}</p>
                  <p className="muted">{second}</p>
                </div>
              ))}
              <div>
                <h2 className={`wide ${s.label}`}>{experience.skillsTitle}</h2>
                <ul className={s.chips}>
                  {experience.aiSkills.map((skill) => (
                    <li key={skill} className={s.ai}>
                      {skill}
                    </li>
                  ))}
                  {experience.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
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
            <p className={`wide ${s.kicker}`}>
              {m.tracks.join(", ")} · {list.indexOf(m) + 1} of {list.length}
            </p>
            <h2 id="pm-title">{m.title}</h2>
            <p className={s.rowStatus}>
              <Status p={m} />
            </p>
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
        <div className={s.dIntro}>
          <p className={s.summary}>{m.summary}</p>
          <p className={s.meta}>
            <span>
              <span className="muted">Role</span> {m.role}
            </span>
            {m.when && (
              <span>
                <span className="muted">When</span> {m.when}
              </span>
            )}
            {m.where && (
              <span>
                <span className="muted">Where</span> {m.where}
              </span>
            )}
          </p>
        </div>
        {hasMock(m.id) && <Mock key={m.id} id={m.id} still className={s.dMock} />}
        {m.stats && (
          <dl className={`${s.stats} ${s.dStats}`}>
            {m.stats.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd className="muted">{label}</dd>
              </div>
            ))}
          </dl>
        )}
        {m.sections.map((sec) => (
          <div key={sec.h} className={s.block}>
            <h3 className={`wide ${s.label}`}>{sec.h}</h3>
            {sec.groups && (
              <div className={s.pair}>
                {sec.groups.map((g) => (
                  <div key={g.title}>
                    <p className={s.groupTitle}>{g.title}</p>
                    <ul className={s.lines}>
                      {g.items.map(([point, why]) => (
                        <li key={point}>
                          <strong>{point}</strong> <span className="muted">{why}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {sec.mine && (
              <div className={s.pair}>
                <div>
                  <p className={s.pairTitle}>Mine</p>
                  <ul className={`${s.lines} ${s.big}`}>
                    {sec.mine.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="muted">
                  <p className={s.pairTitle}>Shared, or my teammate’s</p>
                  <ul className={`${s.lines} ${s.big}`}>
                    {sec.shared?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {m.id === "legal-ai" && sec.h === "How it works" && <LegalDiagram />}
            {sec.text && <p>{sec.text}</p>}
          </div>
        ))}
        {m.lesson && (
          <div className={s.lesson}>
            <h3 className={`wide ${s.label}`}>
              {m.lessonTitle ?? "What went wrong, or what I’d change"}
            </h3>
            <p>{m.lesson}</p>
          </div>
        )}
        <div className={s.block}>
          <h3 className={`wide ${s.label}`}>Stack</h3>
          <ul className={s.chips}>
            {m.stack.split(", ").map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {m.repo && (
          <p>
            <a className="ul" href={m.repo}>
              See the code on GitHub
            </a>
          </p>
        )}
        <div className={s.dFoot}>
          <button type="button" className="ul" onClick={() => dialog.current?.close()}>
            Close
          </button>
          <button type="button" className={s.next} onClick={() => open(next.id)}>
            <span className="muted">Next project</span>
            <span>
              {next.title} <Arrow />
            </span>
          </button>
        </div>
      </dialog>
    </>
  );
}

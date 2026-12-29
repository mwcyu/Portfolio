// Small drawings of each featured project's screen, built from markup. They are decoration: the frame is
// hidden from screen readers and nothing in them can be clicked.
import type { ReactNode } from "react";
import { Parallax } from "@/motion/Parallax";
import s from "./Mocks.module.css";

const BARS = [8, 18, 12, 22, 10, 16, 6, 14];

const Cites = ({ items }: { items: string[] }) => (
  <div className={s.cites}>
    {items.map((c) => (
      <span key={c}>{c}</span>
    ))}
  </div>
);

const legal = (
  <>
    <div className={s.bar}>
      <i />
      <i />
      <span>Legal AI Platform · Matter search</span>
    </div>
    <div className={s.body}>
      <p className={s.asked}>Which documents in this matter mention a limitation period?</p>
      <p className={s.answer}>
        Three documents do. The engagement letter sets the review date, and both pleadings refer to
        the same period.
      </p>
      <Cites items={["Engagement letter, p. 2", "Statement of claim, p. 7", "Response, p. 4"]} />
      <div className={s.dictate} data-dictate="">
        <span className={s.mic}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#0a1230" strokeWidth="2">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </span>
        <span className={s.wave}>
          {BARS.map((h, i) => (
            <i key={i} style={{ height: h }} />
          ))}
        </span>
        <span className={s.dim}>Dictating…</span>
      </div>
    </div>
  </>
);

const phishing = (
  <div className={s.body}>
    <div className={s.split}>
      <div>
        <p className={s.note}>Reported by staff · 09:42</p>
        <p className={s.strong}>“Your mailbox storage is full. Verify now.”</p>
      </div>
      <span className={s.risk}>High risk</span>
    </div>
    <div className={s.checks}>
      {[
        ["DKIM", "Fails", true],
        ["Sender IP", "Not the sender’s domain", false],
        ["3 links on VirusTotal", "1 flagged", true],
        ["Attachment", "None", false],
      ].map(([what, found, bad]) => (
        <div key={what as string} className={bad ? undefined : s.wideOnly}>
          <span>{what}</span>
          <span className={bad ? s.hot : s.dim}>{found}</span>
        </div>
      ))}
    </div>
    <div className={s.split}>
      <span className={s.note}>A technician makes the call</span>
      <span className={s.actions}>
        <span className={s.wideOnly}>Mark safe</span>
        <span className={s.go}>Escalate</span>
      </span>
    </div>
  </div>
);

const mailbox = (
  <div className={s.body}>
    <p className={s.strong}>Mailbox coverage request</p>
    <div className={s.fields}>
      <div>
        <span className={s.note}>Assistant away</span>
        <span className={s.field}>Assistant</span>
      </div>
      <div>
        <span className={s.note}>Floater covering</span>
        <span className={s.field}>Floater</span>
      </div>
    </div>
    <div className={s.stackUp}>
      <span className={s.note}>Lawyers to cover</span>
      <span className={s.picked}>
        <span>Lawyer 1</span>
        <span>Lawyer 2</span>
        <span>Lawyer 3</span>
      </span>
    </div>
    <div className={`${s.split} ${s.done}`}>
      <span className={s.applied}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2">
          <path d="M4 12l5 5L20 6" />
        </svg>
        Runbook applied, scoped to 3 lawyers
      </span>
      <span className={`${s.go} ${s.wideOnly}`}>Submit</span>
    </div>
  </div>
);

const clinical = (
  <div className={s.body}>
    <div className={s.standards}>
      <span>Standard 1</span>
      <span>Standard 2</span>
      <span className={s.on}>Standard 3</span>
      <span>Standard 4</span>
    </div>
    <p className={s.asked}>She communicated well with the patient today.</p>
    <p className={s.reply}>
      Can you add one concrete example from the shift? That makes the feedback easier to act on.
    </p>
    <p className={s.note}>Asks a follow-up only when the feedback has no example.</p>
  </div>
);

const onboarding = (
  <div className={s.body}>
    <p className={s.strong}>New hire setup</p>
    <div className={s.fields}>
      <div>
        <span className={s.note}>New hire</span>
        <span className={s.field}>Staff member</span>
      </div>
      <div>
        <span className={s.note}>Role template</span>
        <span className={s.field}>Assistant</span>
      </div>
    </div>
    <div className={s.checks}>
      {[
        ["AD account and groups", "Created"],
        ["Microsoft 365 licence", "Seat free, assigned"],
        ["Teams phone", "Set up"],
      ].map(([what, found], i) => (
        <div key={what} className={i === 2 ? s.wideOnly : undefined}>
          <span>{what}</span>
          <span className={s.dim}>{found}</span>
        </div>
      ))}
    </div>
    <div className={`${s.split} ${s.done}`}>
      <span className={s.applied}>
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2">
          <path d="M4 12l5 5L20 6" />
        </svg>
        Ready in about 3 minutes
      </span>
      <span className={`${s.go} ${s.wideOnly}`}>Run</span>
    </div>
  </div>
);

const servicedesk = (
  <div className={s.body}>
    <div className={s.split}>
      <p className={s.strong}>Service desk · Open tickets</p>
      <span className={`${s.note} ${s.wideOnly}`}>First response within 2 h</span>
    </div>
    <div className={s.checks}>
      {[
        ["Printer offline", "Responded in 12 min", false],
        ["Laptop for a new hire", "Assigned", false],
        ["Matter drive access", "Reopened: requester replied", true],
      ].map(([what, found, hot], i) => (
        <div key={what as string} className={i === 1 ? s.wideOnly : undefined}>
          <span>{what}</span>
          <span className={hot ? s.hot : s.dim}>{found}</span>
        </div>
      ))}
    </div>
    <div className={s.split}>
      <span className={s.note}>Weekly report for the IT manager</span>
      <span className={s.go}>Power BI</span>
    </div>
  </div>
);

// the colour each frame fades from, and the window inside it
const MOCKS: Record<string, [string, ReactNode]> = {
  "legal-ai": ["#26336f", legal],
  phishing: ["#2e2350", phishing],
  mailbox: ["#1f4a52", mailbox],
  clinical: ["#3b2a4f", clinical],
  ad: ["#2a3f5c", onboarding],
  servicedesk: ["#3a3550", servicedesk],
};

export const hasMock = (id: string) => id in MOCKS;

/** The framed mock screen for a project. It drifts a few pixels as the page scrolls, unless `still`. */
export function Mock({ id, still, className }: { id: string; still?: boolean; className?: string }) {
  const [tint, node] = MOCKS[id];
  return (
    <div
      className={`${s.frame} ${className ?? ""}`}
      style={{ "--tint": tint } as React.CSSProperties}
      aria-hidden="true"
    >
      {still ? (
        <div className={s.window}>{node}</div>
      ) : (
        <Parallax variant="drift" className={s.window}>
          {node}
        </Parallax>
      )}
    </div>
  );
}

/** How the Legal AI Platform's parts connect. */
export function LegalDiagram() {
  return (
    <div
      className={s.diagram}
      role="img"
      aria-label="A Next.js front end talks to an Express API over streaming and WebSocket. One tool schema runs Claude and OpenAI models. An indexing worker runs apart from chat and fills PostgreSQL, where pgvector and full-text search cite the page for every chunk."
    >
      <div>
        <span className={s.node}>Next.js front end</span>
        <span className={s.edge}>streaming, WebSocket →</span>
        <span className={s.node}>Express API</span>
        <span className={s.edge}>one tool schema →</span>
        <span className={s.models}>
          <span>Claude</span>
          <span>OpenAI</span>
        </span>
      </div>
      <div>
        <span className={`${s.node} ${s.dashed}`}>Indexing worker</span>
        <span className={s.edge}>runs apart from chat →</span>
        <span className={`${s.node} ${s.store}`}>
          PostgreSQL: pgvector + full-text search, every chunk cites its page
        </span>
      </div>
    </div>
  );
}

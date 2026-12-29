export type ChapterSlug = "harper-grey" | "competitions" | "side-projects" | "about";

export type ThemeKey =
  | "night"
  | "night-deep"
  | "sky-pages"
  | "sky-hook"
  | "sky-bubble"
  | "sky-violet"
  | "sky-plum"
  | "sky-dawn"
  | "home-dark"
  | "home-light"
  | "hg-dark"
  | "hg-light"
  | "co-dark"
  | "co-light"
  | "sh-dark"
  | "sh-light"
  | "ab-dark"
  | "ab-light"
  | "grey";

export type ArtKind =
  | "hero"
  | "pages"
  | "plug"
  | "badge"
  | "hook"
  | "letters"
  | "waves"
  | "cluster"
  | "bubble"
  | "leaf"
  | "calendar"
  | "rack"
  | "window"
  | "folders"
  | "key"
  | "bars"
  | "frames"
  | "pipe"
  | "blocks"
  | "nodes"
  | "ticket";

export type ArchRow = { part: string; detail: string; owner?: string; sub?: boolean };

export type FlowStep = { kind: "trigger" | "step" | "llm" | "human" | "result"; text: string };

export type Section =
  | { type: "statement"; title: string; text: string }
  | { type: "chapterHead"; title: string; text: string }
  | {
      type: "row";
      id?: string;
      art: ArtKind;
      title: [string, string];
      body: string;
      made: string;
      fact?: string;
      whose?: string;
      link?: { href: string; label: string };
      alt?: boolean;
      small?: boolean;
    }
  // heading: "h2" where the list sits directly under the page's h1, so no heading level is skipped
  | { type: "list"; title: string; heading?: "h2"; items: { term: string; detail: string }[] }
  | { type: "flow"; title: string; steps: FlowStep[]; failure?: string }
  | { type: "facts"; items: { value: string; label: string }[] }
  | { type: "arch"; title: string; intro: string; rows: ArchRow[] }
  | { type: "quote"; text: string; caption: string }
  | { type: "lead"; text: string }
  | { type: "bleed"; art: ArtKind }
  | { type: "cta"; title: string; id?: string };

export interface Chapter {
  slug: ChapterSlug;
  title: string;
  themePrefix: "hg" | "co" | "sh" | "ab";
  color: string;
  art: ArtKind;
  line: string;
  meta: { title: string; description: string };
  hero: { lead: string; pill: string };
  sections: Section[];
  next: ChapterSlug;
}

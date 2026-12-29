import type { Section } from "./types";

const homeSections: Section[] = [
  {
    type: "facts",
    items: [
      { value: "~500", label: "hours saved in my first year" },
      { value: "~100", label: "people use the Legal AI Platform every month" },
      { value: "~50", label: "phishing reports triaged a week" },
      { value: "~100", label: "clinical feedback sessions a month" },
    ],
  },
  {
    type: "chapterHead",
    title: "Selected work",
    text: "A platform people adopted, an LLM workflow, an automation with no AI in it, and an agent handed to another team. I pick the tool that fits each step.",
  },
  {
    type: "row",
    art: "pages",
    title: ["Legal AI", "platform"],
    body: "The Legal AI Platform is Harper Grey LLP’s in-house AI tool. Lawyers and staff use it to research with cited sources, analyze documents and draft their work. I support the same people who use it, so features such as voice dictation and screenshot paste came from what they asked for.",
    made: "TypeScript, Claude and OpenAI APIs, MCP, WebSockets, Next.js",
    fact: "~100 people use it every month",
    whose: "One of two engineers",
    link: { href: "/harper-grey", label: "Read the case study" },
  },
  {
    type: "row",
    art: "hook",
    title: ["Phishing", "triage"],
    body: "Staff report about 50 suspicious emails a week. A LangGraph workflow reads each one first: it parses the message, checks DKIM, pulls out sender IPs, links, domains and attachments, and looks them up in VirusTotal. A person gets a structured risk assessment and makes the call. The workflow never blocks or deletes anything.",
    made: "Python, LangGraph, LangChain, Microsoft Foundry, VirusTotal",
    fact: "~50 reports a week",
    alt: true,
    link: { href: "/harper-grey#phishing-triage", label: "Read the case study" },
  },
  {
    type: "row",
    art: "letters",
    title: ["Mailbox", "coverage"],
    body: "When an assistant is away, a floater needs that assistant’s mailbox folders and the lawyers’ calendars. Technicians used to grant it by hand in PowerShell. Now HR or the help desk submits one request, about 50 a month, and a runbook applies access scoped to the lawyers being covered. There is no AI in it, because the rules are fixed.",
    made: "Power Apps, SharePoint, Logic Apps, Azure Automation",
    fact: "10 minutes down to 3",
    link: { href: "/harper-grey#mailbox-coverage", label: "Read the case study" },
  },
  {
    type: "row",
    art: "bubble",
    title: ["Clinical", "feedback helper"],
    body: "Nursing preceptors at BCIT write student feedback against four BCCNM standards of practice. One n8n agent with tools asks a follow-up only when feedback lacks a concrete example, and searches a Pinecone index only when improvement strategies are needed. It was handed to the next team with a written handover.",
    made: "n8n, Pinecone, Supabase, few-shot prompting",
    fact: "~100 sessions a month",
    whose: "Team and technical lead, team of eight",
    alt: true,
    link: { href: "/competitions#clinical-feedback-helper", label: "See the project" },
  },
  {
    type: "list",
    title: "How I work",
    items: [
      {
        term: "Find it in the data",
        detail:
          "I build weekly Power BI dashboards from our service desk tickets. A request that keeps coming back shows up there, with what it costs, before I propose automating it.",
      },
      {
        term: "Prototype",
        detail:
          "A first version in the quickest tool that fits. The mailbox tool began as a Power Automate flow.",
      },
      {
        term: "Harden",
        detail:
          "Least-privilege access, checks before anything is changed or deleted, and a person in the loop where the call needs judgement.",
      },
      {
        term: "Measure",
        detail:
          "Minutes per task before and after, times how often the task comes up. That is where the 500 hours comes from.",
      },
      {
        term: "Hand over",
        detail:
          "I trained the three other help desk technicians on every tool I built, and wrote the user and troubleshooting guides in Confluence.",
      },
    ],
  },
];

export const site = {
  name: "Marco Yu",
  role: "AI engineer",
  email: "mwc.yu@outlook.com",
  github: "https://github.com/mwcyu",
  linkedin: "https://linkedin.com/in/mwcyu",
  // the file is src/content/resume.pdf; leave this empty to hide the résumé links
  resume: "/resume.pdf",
  description:
    "Marco Yu, AI engineer in Richmond, BC. One of two engineers on a legal AI platform used by 100+ people a month.",
  // one line under the role on the share image (opengraph-image.tsx)
  shareLine: "AI tools and automations for a 280-person law firm.",
  // the year is the build year: the site is static
  footer: `Marco Yu, ${new Date().getFullYear()}`,
  cta: "Looking for AI automation roles from January 2027",
  // the legacy home page (/legacy)
  home: {
    lead: "AI automation engineer in Richmond, BC. I build LLM tools and automations for a 260-person law firm: about 500 hours saved in my first year.",
    pill: "Available from January 2027",
    chaptersTitle: "Four chapters of work",
    sections: homeSections,
  },
};

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL (no protocol) on every deployment.
// On any other host, set SITE_URL at build time (with protocol, no trailing slash).
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

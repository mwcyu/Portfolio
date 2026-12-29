// Copy for the one-page home (/). Project copy lives in projects.ts; the legacy home's is in site.ts.

export const home = {
  hero: {
    line: "AI engineer in Richmond, BC. I build LLM tools that people use at work, including a legal AI platform with 100+ users a month.",
    primary: "See the work",
    secondary: "Email me",
  },
  proof: [
    ["100+", "people use the Legal AI Platform each month"],
    ["~500", "hours saved in my first year"],
    ["9", "internal tools shipped in my first year"],
    ["1st", "Red Team DefTech Hackathon, Vancouver"],
  ],
  about: {
    portrait: "Portrait of Marco",
    caption: "Richmond, BC. English and Cantonese, conversational Mandarin.",
    lead: "I’m the first person staff call when something doesn’t work.",
    leadAccent: "That’s where my projects start.",
    body: [
      "I’m one of two engineers building the Legal AI Platform at Harper Grey LLP, a 280-person law firm in Vancouver. I built its voice dictation, its web search with citations, and its search across all the documents in a matter.",
      "I also resolve 20+ support tickets a day for the same people who use it, so I hear first what slows them down. Voice dictation and dark mode both got built because lawyers asked for them.",
    ],
    link: "Experience and education",
  },
  // projects listed here come first on the work wall, in this order; the rest keep the order in projects.ts
  order: [] as string[],
  // the projects that get a full row with a mock screen; each needs a `feature` and a mock in Mocks.tsx
  featured: ["legal-ai", "phishing", "mailbox", "clinical"],
  work: {
    title: "Work",
    text: "A platform people adopted, an LLM workflow, an automation with no AI in it, and an agent handed to another team. I pick the tool that fits each step.",
    more: "More projects",
    link: "Read how it was built",
  },
  how: {
    title: "How I work",
    text: "Five steps. Each example opens the project where it happened.",
    // title, text, the example's link text, the project it opens
    steps: [
      [
        "Start from the people",
        "I’m the first person staff call, so I see what slows them down.",
        "Voice dictation came from lawyers asking",
        "legal-ai",
      ],
      [
        "Pick the right tool",
        "Scripts for rule-based work. AI where the work needs an intelligence layer.",
        "The mailbox tool has no AI in it",
        "mailbox",
      ],
      [
        "Build with AI on fundamentals",
        "Spec first, tests before code, and review until I understand it.",
        "The file share migration tool",
        "fileshare",
      ],
      [
        "Evaluate before trusting it",
        "One good answer proves nothing, so I run the same scenarios several times.",
        "120 scenarios, each run 3 times",
        "clinical",
      ],
      [
        "Hand it over",
        "Someone else has to be able to run it, so I write the guides.",
        "Central Services runs Freshservice now",
        "servicedesk",
      ],
    ],
  },
  experience: {
    title: "Experience",
    // when, where, role, detail
    jobs: [
      [
        "Jan 2026 – now",
        "Harper Grey LLP",
        "IT Support Technician / AI Platform Developer",
        "One of two engineers on the Legal AI Platform since May 2026. Shipped 9 internal tools in the first year, while resolving 20+ support tickets a day for a 280-person firm.",
      ],
      [
        "Sept – Dec 2025",
        "BCIT School of Health Sciences",
        "Team and Technical Lead",
        "Led a team of 8 to build the Clinical Feedback Helper, which runs about 100 sessions a month.",
      ],
      [
        "Sept 2025 – now",
        "BCIT Learning Commons",
        "Peer Tutor",
        "About 30 students in Linux, networking, Git and programming.",
      ],
      ["Jan – May 2025", "Private Python Tutor", "", "Students’ grades rose by up to 30%."],
    ],
    // heading, main line, second line
    notes: [
      [
        "Education",
        "BCIT, Computer Information Technology diploma, December 2026. GPA 95%.",
        "Microsoft Certified: Azure Fundamentals, June 2025.",
      ],
      [
        "Awards",
        "1st place, Red Team DefTech Hackathon, Vancouver, and national Grand Finalist, 2026.",
        "3rd of 12, BCIT ISSP Project Expo, 2025.",
      ],
    ],
    skillsTitle: "Skills",
    // the AI skills are picked out in the accent colour
    aiSkills: ["Claude API", "OpenAI Responses API", "MCP", "RAG, pgvector", "LangGraph", "n8n"],
    skills: [
      "Python",
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "PowerShell",
      "Microsoft Graph",
      "Azure Automation",
      "Docker",
      "Power BI",
    ],
  },
  contact: {
    label: "Looking for AI engineer roles",
    title: "Get in touch",
    resume: "Download résumé",
    place: "Richmond, BC",
  },
};

/** The copy one version of the one-page home needs: / uses `home`, /it-support uses `homeIt`. */
export type HomeCopy = typeof home;

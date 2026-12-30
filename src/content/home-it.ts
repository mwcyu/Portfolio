// Copy for /it-support: the one-page home aimed at IT support roles. It shares the layout with / and
// changes only the words and which projects lead. Everything here also appears on the main site,
// except the support skills the person confirmed on 2026-12-29 (hardware, networking, patching and assets)
// and Windows, confirmed on 2026-12-30.
import { home, type HomeCopy } from "./home";

export const homeIt: HomeCopy = {
  hero: {
    line: "IT support in Richmond, BC. I resolve 20+ tickets a day for a 280-person law firm, and I automate the requests that keep coming back.",
    primary: "See the work",
    secondary: "Email me",
  },
  proof: [
    ["20+", "support tickets resolved a day"],
    ["~500", "hours saved in my first year"],
    ["40+", "new hires set up with my onboarding tool"],
    ["~50", "mailbox requests a month, now self-service"],
  ],
  about: {
    ...home.about,
    body: [
      "I’m an IT Support Technician at Harper Grey LLP, a 280-person law firm in Vancouver. I resolve 20+ tickets a day for lawyers and staff, and I moved the service desk to Freshservice and rolled it out to a second department.",
      "When a request keeps coming back, I automate it. New-hire setup went from 30 minutes to 3, and mailbox coverage from 10 minutes to 3. I also build on the firm’s Legal AI Platform.",
    ],
  },
  order: [
    "mailbox",
    "ad",
    "servicedesk",
    "phishing",
    "workflows",
    "audit",
    "fileshare",
    "legal-ai",
  ],
  featured: ["mailbox", "ad", "servicedesk", "phishing"],
  work: {
    ...home.work,
    text: "Mostly support work: onboarding, mailbox access, the service desk and phishing reports. Scripts where the rules are fixed, AI only where it helps.",
  },
  how: {
    ...home.how,
    steps: [
      [
        "Start from the people",
        "I’m the first person staff call, so I see what slows them down.",
        "New-hire setup took 30 minutes each",
        "ad",
      ],
      ...home.how.steps.slice(1),
    ],
  },
  experience: {
    ...home.experience,
    jobs: [
      [
        "Jan 2026 – now",
        "Harper Grey LLP",
        "IT Support Technician / AI Platform Developer",
        "Resolve 20+ support tickets a day for a 280-person firm. Moved the service desk to Freshservice, automated new-hire setup and mailbox access, and shipped 9 internal tools in the first year. One of two engineers on the Legal AI Platform since May 2026.",
      ],
      ...home.experience.jobs.slice(1),
    ],
    // the first list is picked out in the accent colour
    aiSkills: [
      "Windows",
      "Microsoft 365",
      "Active Directory",
      "Azure Automation",
      "PowerShell",
      "Microsoft Graph",
      "Freshservice",
    ],
    skills: [
      "Laptop and desktop setup",
      "Networking: TCP/IP, DNS, DHCP",
      "Patching and asset tracking",
      "Remote support",
      "Power BI",
      "Python",
      "Claude API",
      "LangGraph",
    ],
  },
  contact: {
    ...home.contact,
    label: "Looking for IT and AI automation roles",
  },
};

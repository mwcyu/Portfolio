import { site } from "./site";
import type { Chapter } from "./types";

export const about: Chapter = {
  slug: "about",
  title: "About",
  themePrefix: "ab",
  color: "#1c181d",
  art: "window",
  line: "Background, experience and how to reach me",
  meta: { title: "About", description: "Marco Yu: background, experience and contact." },
  hero: {
    lead: "I build AI tools and automations at a law firm. BCIT Computer Information Technology diploma, December 2026.",
    pill: "Richmond, BC",
  },
  sections: [
    {
      type: "lead",
      text: "I started in IT support and kept building tools for the problems I saw every day. The ticket data shows me what keeps coming back, and I automate it with whatever fits: a script, a workflow tool, or an LLM where the work needs judgement. I build with Claude Code, write the spec and tests first, and only ship code I understand.",
    },
    {
      type: "list",
      heading: "h2",
      title: "Experience",
      items: [
        { term: "IT Support Technician / AI Platform Developer, Harper Grey LLP", detail: "January 2026 to now. One of two engineers on the Legal AI Platform since May 2026, and the builder of the firm’s IT automations. 15+ support tickets a day." },
        { term: "Peer Tutor, BCIT Learning Commons", detail: "September 2025 to now. About 30 students across programming, Linux, networking and databases." },
        { term: "Private Python Tutor", detail: "January to May 2025. Raised students’ grades by up to 30%." },
      ],
    },
    {
      type: "list",
      heading: "h2",
      title: "Working with teams",
      items: [
        { term: "Leading a team", detail: "Team and technical lead of eight on the clinical feedback helper, with weekly client demos and a written handover to the next team." },
        { term: "Pilots and demos", detail: "Legal AI Platform features go to pilot groups first, and I run live demos for the lawyers and staff who use it." },
        { term: "Training and guides", detail: "Trained the three other help desk technicians on every tool I built, and wrote the user and troubleshooting guides in Confluence." },
        { term: "Tutoring", detail: "About 30 BCIT students, one to one and in groups." },
      ],
    },
    {
      type: "list",
      heading: "h2",
      title: "Tools",
      items: [
        { term: "Automation and Microsoft cloud", detail: "PowerShell, Microsoft Graph, Azure Automation, Logic Apps, Power Apps, SharePoint, Active Directory, n8n" },
        { term: "Agents and LLMs", detail: "Claude and OpenAI APIs, MCP, tool calling, RAG, Pinecone, LangGraph, LangChain, prompt caching, Copilot Studio (prototype)" },
        { term: "Data and reporting", detail: "Power BI, Microsoft SQL Server, SQL, PostgreSQL" },
        { term: "Software", detail: "TypeScript, Python, Next.js, React, Node.js, Flask, MongoDB, Docker, NGINX" },
        { term: "Machine learning", detail: "scikit-learn, PyTorch, Keras, pandas, NumPy" },
      ],
    },
    {
      type: "list",
      heading: "h2",
      title: "Education",
      items: [
        { term: "BCIT, Computer Information Technology", detail: "Diploma, December 2026. 95% GPA." },
        { term: "Microsoft Azure Fundamentals", detail: "Certified June 2025." },
        { term: "Languages", detail: "English, Cantonese and Mandarin." },
      ],
    },
    { type: "cta", title: site.cta, id: "contact" },
  ],
  next: "harper-grey",
};

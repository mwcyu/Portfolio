// Checked against the career wiki on 2026-12-25. On 2026-12-28 the featured rows, the Legal AI Platform's
// dialog, the order and the "In production" status took the wording of the home page design.
import type { ArtKind } from "@/content/types";

/** a number and what it counts */
type Stat = [string, string];
/** one headed part of a project's dialog: a paragraph, two titled lists, or a mine-and-shared split */
type Block = {
  h: string;
  text?: string;
  groups?: { title: string; items: [string, string][] }[];
  mine?: string[];
  shared?: string[];
};
export type Project = {
  id: string;
  title: string;
  tracks: string[];
  status: string;
  art: ArtKind;
  /** the one line under the title on the work wall */
  result: string;
  /** set on the projects that get a full row above the tiles */
  feature?: {
    /** a shorter title for the row, when the full one is long */
    title?: string;
    quote: string;
    body: string;
    stats: Stat[];
    stack: string;
  };
  role: string;
  when?: string;
  where?: string;
  summary: string;
  /** the numbers under the summary in the dialog */
  stats?: Stat[];
  sections: Block[];
  lesson?: string;
  /** the heading over the lesson, when it is not the usual one */
  lessonTitle?: string;
  stack: string;
  repo?: string;
};
export const AI = "AI / software";
export const IT = "IT & automation";
export const DATA = "Data";
const S = (h: string, text: string): Block => ({ h: h, text: text });
/** short names for the small label on a tile */
export const SHORT: Record<string, string> = { [AI]: "AI", [IT]: "IT", [DATA]: "Data" };
export const projects: Project[] = [
  {
    id: "legal-ai",
    title: "Legal AI Platform",
    tracks: [AI],
    status: "In production",
    art: "pages",
    result: "100+ people use it each month",
    feature: {
      quote: "Lawyers wanted AI they could trust with client files, so we built our own.",
      body: "Lawyers and staff use it to research, analyze documents and draft. I built the real-time voice dictation, the web search with citations, and the matter search, which combines pgvector with PostgreSQL full-text search and cites the page for every passage.",
      stats: [
        ["100+", "people a month"],
        ["30+", "lawyers dictate"],
        ["1 of 2", "engineers"],
      ],
      stack: "TypeScript, Claude and OpenAI APIs, MCP, WebSockets, pgvector, Next.js",
    },
    role: "One of 2 engineers",
    when: "May 2026 to present",
    where: "Harper Grey LLP",
    stats: [
      ["100+", "people use it each month"],
      ["280", "people have access"],
      ["30+", "lawyers use dictation"],
      ["~100%", "test coverage, provider layer"],
    ],
    summary:
      "The firm's in-house AI platform for research, drafting and document analysis. It works like Harvey or Alexi and is used by 100+ people a month.",
    sections: [
      S(
        "The problem",
        "Lawyers wanted an AI platform for research, drafting and everyday work, where every answer can be checked against its source. We built it in house so the firm controls where its data goes.",
      ),
      {
        h: "Why in house",
        groups: [
          {
            title: "The data stays ours",
            items: [
              [
                "Client confidentiality.",
                "Privileged client documents stay in systems the firm runs, not in a vendor’s app.",
              ],
              ["Data stays in Canada.", "Hosting and storage keep the firm’s data in Canada."],
              [
                "No training on firm data.",
                "The model APIs we use keep prompts and documents out of model training.",
              ],
              [
                "Matter-level access.",
                "People can only search the matters they are allowed to see.",
              ],
            ],
          },
          {
            title: "The tool fits the firm",
            items: [
              [
                "Any model.",
                "One tool schema runs Claude and OpenAI models, so we are not locked to one provider.",
              ],
              [
                "We ship what lawyers ask for.",
                "Voice dictation and dark mode came from their requests, not a vendor’s roadmap.",
              ],
              [
                "Connected to firm systems.",
                "Matter documents and Confluence, through an MCP server, are built in.",
              ],
              ["Lower cost.", "Cheaper than per-seat products like Harvey across 280 people."],
            ],
          },
        ],
      },
      {
        h: "My part",
        mine: [
          "Real-time voice dictation",
          "Web search with citations",
          "Search across a matter’s documents",
          "Conversation compaction",
          "Confluence MCP server",
          "Image paste with LLM-based OCR",
        ],
        shared: [
          "Model provider layer: shared. The Responses API migration and its tests are mine.",
          "Document generation: my teammate’s.",
        ],
      },
      // the diagram for this part is drawn in Mocks.tsx
      S(
        "How it works",
        "One tool schema runs both Claude and OpenAI models. Indexing runs in a separate worker, so it never slows live chat.",
      ),
      S(
        "Decisions",
        "I tested RAGFlow for matter-wide search. The results were strong, but it needed too much computing power to run full time, so we built the parts we needed into the platform’s own search.",
      ),
    ],
    lesson:
      "Browser voice dictation wasn’t good enough in the pilot, so I rebuilt it on OpenAI’s real-time transcription API.",
    lessonTitle: "What went wrong",
    stack:
      "TypeScript, Node.js, Express, Next.js, React, Claude API, OpenAI Responses API, MCP, WebSockets, PostgreSQL with pgvector, NGINX",
  },
  {
    id: "phishing",
    title: "Phishing Email Triage",
    tracks: [AI, IT],
    status: "In production",
    art: "hook",
    result: "About 50 reported emails a week",
    feature: {
      quote: "Staff report about 50 suspicious emails a week. Every one needs a first look.",
      body: "A LangGraph workflow does the first review. It checks DKIM, sender IPs, links and attachments against VirusTotal and returns a structured risk assessment. A person makes the decision: the workflow never blocks or deletes anything.",
      stats: [
        ["~50", "reported emails a week"],
        ["~5 min", "saved on each email"],
      ],
      stack: "Python, LangGraph, LangChain, Microsoft Foundry, VirusTotal",
    },
    role: "Built it",
    when: "2026",
    summary: "A workflow that does the first-pass review of reported phishing emails.",
    sections: [
      S(
        "What it does",
        "Reviews about 50 reported emails a week: checks DKIM, links and attachments against VirusTotal, and returns a risk assessment for a person to decide. It saves about 5 minutes of manual checks on each email.",
      ),
    ],
    stack: "Python, LangGraph, LangChain, Microsoft Foundry, VirusTotal",
  },
  {
    id: "mailbox",
    title: "Mailbox Coverage Request Tool",
    tracks: [IT],
    status: "In production",
    art: "letters",
    result: "10 minutes down to 3 for each request",
    feature: {
      title: "Mailbox Coverage",
      quote: "Technicians used to grant this access by hand in PowerShell.",
      body: "When an assistant is away, a floater needs their mailbox folders and the lawyers’ calendars. Now HR or the help desk submits one request and a runbook applies access scoped to the lawyers being covered. There is no AI in it, because the rules are fixed.",
      stats: [
        ["10 → 3 min", "for each request"],
        ["~50", "requests a month"],
      ],
      stack: "Power Apps, SharePoint, Logic Apps, Azure Automation",
    },
    role: "Built it end to end",
    when: "2026",
    summary:
      "A self-service form for temporary mailbox access when an assistant covers for a colleague.",
    sections: [
      S(
        "The problem",
        "Each request was a ticket: about 50 a month at about 10 minutes each. The firm's rule is that floating assistants do not hold standing access to every mailbox.",
      ),
      S("My part", "Built all of it: the app, the list, the Logic App and the runbook."),
      S(
        "How it works",
        "A Power Apps form writes the request to a SharePoint list. A Logic App picks it up and an Azure Automation runbook applies the permissions, scoped to the lawyers that assistant covers.",
      ),
      S(
        "Decisions",
        "Piloted in Power Automate, then moved to Logic Apps. Calling Azure Automation from Power Automate needs a premium licence for every user, and the service accounts already lived in Azure.",
      ),
      S("Result", "Each request from 10 to 3 minutes. About 70 hours a year."),
    ],
    lesson: "Next time I would price the licences before building the first version.",
    stack: "Power Apps, SharePoint, Azure Logic Apps, Azure Automation",
  },
  {
    id: "clinical",
    title: "Clinical Feedback Helper",
    tracks: [AI, IT],
    status: "In production",
    art: "bubble",
    result: "About 100 sessions a month",
    feature: {
      quote: "Nursing preceptors write feedback against four BCCNM standards of practice.",
      body: "One n8n agent with tools asks a follow-up only when feedback lacks a concrete example, and searches a Pinecone index only when improvement strategies are needed. I led a team of eight and handed it to the next team with a written handover.",
      stats: [
        ["~100", "sessions a month"],
        ["120 × 3", "test scenarios, runs"],
        ["8", "on the team I led"],
      ],
      stack: "n8n, Pinecone, Supabase, few-shot prompting",
    },
    role: "Team and Technical Lead of 8",
    when: "Sept to Dec 2025",
    summary:
      "An AI assistant that helps nursing preceptors write structured feedback, built for BCIT's School of Health Sciences.",
    sections: [
      S(
        "The problem",
        "Busy preceptors write vague, unstructured feedback for nursing students. The tool turns their notes into feedback mapped to the four BCCNM Standards of Practice.",
      ),
      S(
        "My part",
        "Led the team and the client relationship with the Program Head: weekly demos, Scrum and the handover. Built the n8n agent, the retrieval pipeline, and the base of the React front end, including the live preview and PDF report. Teammates built the admin panel.",
      ),
      S(
        "How it works",
        "One n8n AI agent with tools for Supabase, Pinecone and email. It asks a follow-up only when feedback lacks a concrete example. Names and identifiers are stripped before anything is stored, and the preceptor reviews every summary.",
      ),
      S(
        "Decisions",
        "Chose managed hosting at about USD 19 a month, because the client has no developers. Each improvement strategy is its own vector, which keeps retrieval precise and token cost low.",
      ),
      S(
        "Result",
        "About 100 sessions a month. 3rd of 12 at the ISSP Expo. Tested on 120 scenarios, each run 3 times, and in 3 rounds with 25+ people.",
      ),
    ],
    lesson:
      "\u201cSeeing how if it worked once isn't enough, because AI is not deterministic. It is important to find the right balance between guardrail and not having it trigger when we are talking about something on topic.\u201d",
    stack: "n8n, OpenAI GPT-5 models, Pinecone, Supabase (PostgreSQL), React, TypeScript, Render",
    repo: "https://github.com/mwcyu/ISSP-BCIT-SOHS",
  },
  {
    id: "rf",
    title: "RF Signal Classification",
    tracks: [AI, DATA],
    status: "Competition",
    art: "waves",
    result: "1st place, Vancouver. A 5-model ensemble that also flags unknown signals",
    role: "Built the ML pipeline, in a team of 5",
    when: "Mar to Nov 2026",
    summary:
      "A machine learning pipeline that classifies live radio signals and flags types it was never trained on.",
    sections: [
      S(
        "The problem",
        "Live RF signal data streamed at 10 MS/s. 8 signal types in the feed, and only 3 came with labels for training.",
      ),
      S("My part", "Built the full machine learning pipeline for the team's entry."),
      S(
        "How it works",
        "A 5-model weighted ensemble classifies known signals. An autoencoder and a One-Class SVM flag signals the model was never trained on. K-Means clustering over 23 engineered features groups the unlabelled ones.",
      ),
      S(
        "Decisions",
        "Fixed a misclassified class by synthesizing training data in place of scaling the model. Reviewed misclassified signals, labelled them by hand and fed them back in.",
      ),
      S(
        "Result",
        "1st place at the Vancouver kickoff, with 100% accuracy on the judges' unseen evaluation data. Competed at the national Grand Finals in Ottawa.",
      ),
    ],
    lesson:
      "The Ottawa final was a drone competition, not the RF task, and the team did not place. We lacked the drone and hardware experience the final needed.",
    stack: "Python, scikit-learn, PyTorch / Keras, NumPy, Jupyter",
  },
  {
    id: "fileshare",
    title: "Legacy File Share Migration",
    tracks: [IT, DATA],
    status: "In production",
    art: "folders",
    result: "2 hours down to 3 minutes a folder",
    role: "Built the tool, mostly with Claude Code and Cursor under my direction",
    when: "2026",
    summary:
      "The tool used to retire the firm's legacy file share by matching every file to its matter.",
    sections: [
      S(
        "The problem",
        "About 100 TB across about 200 folders. By hand, each folder took about 2 hours to copy, check and delete.",
      ),
      S(
        "My part",
        "Designed the tool, and directed the AI coding agents that wrote most of the code.",
      ),
      S(
        "How it works",
        "It maps each file to its matter record, copies it, then compares file counts and folder sizes with the source. It deletes only after the check passes.",
      ),
      S("Decisions", "The work is rule-based, so the tool is a plain script with no AI inside it."),
      S("Result", "Each folder from 2 hours to 3 minutes. About 390 hours saved."),
    ],
    stack: "Python, PowerShell",
  },
  {
    id: "ad",
    title: "AD Onboarding Automation",
    tracks: [IT],
    status: "In production",
    art: "badge",
    result: "30 minutes down to 3 for each new hire",
    feature: {
      title: "AD Onboarding",
      quote: "New-hire setup was manual: about 30 minutes each, for 5 to 10 hires a month.",
      body: "A Python form builds and checks the new hire’s details. PowerShell then creates the Active Directory account and groups, assigns the Microsoft 365 licence after checking that a seat is free, and sets up Teams telephony. Role templates come from the directory itself, and sign-in is MFA at runtime, so the tool stores no credentials.",
      stats: [
        ["30 → 3 min", "for each new hire"],
        ["40+", "hires set up with it"],
      ],
      stack: "PowerShell, Microsoft Graph API, Python",
    },
    role: "Built it",
    when: "2026",
    summary: "A tool that sets up a new hire's account, licence and phone from role templates.",
    sections: [
      S(
        "The problem",
        "New-hire setup was manual: about 30 minutes each, for 5 to 10 hires a month.",
      ),
      S(
        "My part",
        "Built the tool, and worked out the role templates by measuring how often each group appears among existing staff in a role.",
      ),
      S(
        "How it works",
        "A Python GUI builds and checks a CSV. PowerShell then creates the Active Directory account and groups, assigns the Microsoft 365 licence after checking that a seat is free, and sets up Teams telephony.",
      ),
      S(
        "Decisions",
        "Templates come from the directory, using groups held by over 85% of a role, so they reflect what the firm does. Sign-in is MFA at runtime, so the tool stores no credentials.",
      ),
      S("Result", "About 30 to about 3 minutes of input per hire, across 40+ hires."),
    ],
    stack: "PowerShell, Microsoft Graph API, Python (CustomTkinter)",
  },
  {
    id: "workflows",
    title: "Freshservice Workflow Automation",
    tracks: [IT],
    status: "In production",
    art: "ticket",
    result: "Drive access, 15 minutes down to 5",
    role: "Gathered the requirements and built it",
    when: "2026",
    summary:
      "Request forms and workflows for the jobs that come with every legal matter: opening and closing files, and creating and deleting matter drives.",
    sections: [
      S(
        "The problem",
        "Departments handed this work to each other by email, and a matter drive access request took about 15 minutes.",
      ),
      S(
        "My part",
        "Gathered requirements with Central Services, Litigation Support and the IT team, then configured the request forms, the approval steps and the workflows behind them.",
      ),
      S(
        "How it works",
        "File opening and closing tickets call Azure Automation runbooks by webhook. The runbooks read the matter record and create its document workspace. Matter drive requests go through an approval step before a runbook does the work.",
      ),
      S(
        "Result",
        "Matter drive access requests went from 15 to 5 minutes. Under 50 file openings and closings a month run through it.",
      ),
    ],
    stack: "Freshservice, Azure Automation, webhooks",
  },
  {
    id: "audit",
    title: "Mailbox Permission Audit",
    tracks: [IT],
    status: "In production",
    art: "key",
    result: "Covers every mailbox in the firm",
    role: "Built it and run the audits",
    when: "2026",
    summary: "An audit of who has access to each mailbox in the firm.",
    sections: [
      S(
        "What it does",
        "PowerShell runbooks report who has access. After a dry run that the team reviews, they remove access held by disabled, inactive and archived accounts. A Logic App then drafts an email so each lawyer can choose what else to remove. Built at the Help Desk Manager's request.",
      ),
    ],
    stack: "Azure Automation, Azure Logic Apps, PowerShell",
  },
  {
    id: "ethical",
    title: "Ethical Wall Agents",
    tracks: [AI],
    status: "Prototype",
    art: "plug",
    result: "Prototype",
    role: "Prototyped it",
    when: "2026",
    summary: "A Copilot Studio prototype for handling ethical-wall requests.",
    sections: [
      S(
        "What it was",
        "Agents read uploaded PDF request forms, check for existing walls, and call an Azure Automation runbook through a custom connector.",
      ),
    ],
    stack: "Microsoft Copilot Studio, Azure Automation, SharePoint, Teams",
  },
  {
    id: "servicedesk",
    title: "Service desk: Freshservice migration and KPI reporting",
    tracks: [IT, DATA],
    status: "In production",
    art: "cluster",
    result: "Weekly KPI reports for the IT manager",
    feature: {
      title: "Freshservice service desk",
      quote:
        "IT ran its tickets on an older tool, and departments handed work to each other by email.",
      body: "I configured Freshservice and migrated the service desk from InvGate, with workflow automations such as required fields before a ticket closes and automatic reopening when a requester replies. Then I rolled it out to Central Services and showed them how to customize it themselves.",
      stats: [
        ["2 h", "first-response SLA, reported weekly in Power BI"],
        ["2", "departments on it: IT and Central Services"],
      ],
      stack: "Freshservice, Microsoft SQL Server, Power BI",
    },
    role: "Configured, migrated and rolled out",
    when: "2026",
    summary:
      "Moving the firm's service desk to Freshservice, rolling it out to another department, and reporting on it.",
    sections: [
      S(
        "The problem",
        "IT ran its tickets on an older tool, and departments handed work to each other by email.",
      ),
      S(
        "My part",
        "Configured Freshservice and migrated the service desk from InvGate. Built 6 to 10 workflow automations, including required fields before a ticket closes and automatic reopening when a requester replies. Rolled it out to Central Services and showed them how to customize it themselves.",
      ),
      S(
        "Reporting",
        "Weekly Power BI reports for the IT manager from Freshservice data, tracking the two-hour first-response SLA.",
      ),
    ],
    stack: "Freshservice, Microsoft SQL Server, Power BI",
  },
  {
    id: "aluminum",
    title: "US Aluminum Import Forecasting",
    tracks: [DATA, AI],
    status: "Coursework, team of 3",
    art: "bars",
    result: "Coursework. Test error cut by 34%",
    role: "Team of 3. I worked on every stage",
    when: "Sept to Dec 2026",
    summary:
      "Forecasting next month's US aluminum import value by product and country, in a team of 3 at BCIT.",
    sections: [
      S(
        "The question",
        "Can 5 years of US Census trade data predict next month's import value for each product and partner country?",
      ),
      S(
        "The data",
        "70,256 rows pulled from the US Census trade API and cleaned to 49,689. The 20 partner countries cover 88.7% of import value.",
      ),
      S(
        "How it works",
        "6 features built from each series' own history, a log-transformed target, and Linear and Lasso regression tuned with 5-fold grid search. A Tableau dashboard shows duty rising from 3.4% to 37.1% of import value after the 2025 tariff increases.",
      ),
      S(
        "Decisions",
        "Split the data by calendar month so no future month leaks into training. Measured the result against a simple last-month forecast.",
      ),
      S(
        "Result",
        "Tuning cut test error by 34%. The model still finished 0.97% behind the last-month forecast.",
      ),
    ],
    lesson:
      "\u201cYou need more than just data to predict the demand and supply chain of aluminum. Geopolitics factors as well.\u201d",
    stack: "Python, pandas, scikit-learn, Tableau, US Census trade API",
  },
  {
    id: "store",
    title: "Seasonal Store",
    tracks: [AI, DATA],
    status: "Coursework",
    art: "leaf",
    result: "Coursework. 109 automated tests",
    role: "Team project",
    when: "Apr to May 2025",
    summary: "A seasonal e-commerce web app built in about 4 weeks as a BCIT team project.",
    sections: [
      S(
        "What it is",
        "Browse by season and category, carts, coupons, order fulfilment with live inventory, and an admin console.",
      ),
      S(
        "How it works",
        "A Flask app factory with blueprints and an 8-model SQLAlchemy schema. Sign-in with Google or GitHub, email two-factor codes, CSRF protection and rate limiting.",
      ),
      S(
        "Decisions",
        "Order logic lives in the model: one method validates stock, decrements inventory and timestamps the order, so a route cannot half-complete an order.",
      ),
      S(
        "Result",
        "109 tests at 71% coverage, run on every push and pull request. Deployed on Render.",
      ),
    ],
    stack: "Python, Flask, SQLAlchemy, pytest, GitHub Actions",
    repo: "https://github.com/mwcyu/ACIT2911Group18",
  },
  {
    id: "image",
    title: "Image Conversion Utility",
    tracks: [IT],
    status: "In production",
    art: "frames",
    result: "Installed firm-wide",
    role: "Built it",
    when: "2026",
    summary: "A desktop app for staff who could not open HEIC and CR2 images.",
    sections: [
      S(
        "What it does",
        "Converts the images to JPG or PNG. Packaged as EXE and MSI installers and deployed firm-wide through PDQ Deploy.",
      ),
    ],
    stack: "Python, CustomTkinter, Pillow, PDQ Deploy",
  },
  {
    id: "discord",
    title: "Discord Attendance Bot",
    tracks: [AI],
    status: "Personal",
    art: "calendar",
    result: "About 50 active users",
    role: "Solo",
    summary: "A bot that tracks event absences for a community.",
    sections: [
      S(
        "What it is",
        "Used by a community of about 50 active users, with slash commands, multi-server support, MongoDB and Docker.",
      ),
    ],
    stack: "Node.js, MongoDB, Docker",
    repo: "https://github.com/mwcyu/DiscordBotV1",
  },
  {
    id: "homelab",
    title: "Proxmox Homelab",
    tracks: [IT],
    status: "Personal",
    art: "rack",
    result: "Self-hosted at home",
    role: "Solo",
    when: "June 2025 to present",
    summary: "A home server I run on bare metal.",
    sections: [
      S(
        "What it is",
        "VMs, containers, VLANs and firewall rules, with tiered storage and scheduled backups. A media stack runs behind a VPN gateway container.",
      ),
    ],
    stack: "Proxmox VE, Docker Compose, ZFS, VLANs",
  },
  {
    id: "cicd",
    title: "CI/CD Environment",
    tracks: [IT],
    status: "Coursework",
    art: "pipe",
    result: "Coursework",
    role: "BCIT ACIT 4850",
    when: "Sept to Dec 2026",
    summary: "A build pipeline environment built for a BCIT course.",
    sections: [
      S(
        "What it is",
        "Jenkins with build agents in Docker Compose on Azure, GitLab webhooks on every push, and SonarQube quality gates that fail the build on new issues.",
      ),
    ],
    stack: "Jenkins, Docker, GitLab, SonarQube, Azure",
  },
  {
    id: "iac",
    title: "Infrastructure as Code Labs",
    tracks: [IT],
    status: "Coursework",
    art: "blocks",
    result: "Coursework",
    role: "BCIT ACIT 4640 labs",
    when: "Sept to Dec 2026",
    summary: "BCIT labs on provisioning AWS infrastructure as code.",
    sections: [
      S(
        "What it is",
        "AWS networking from the command line, EC2 with Terraform, a custom image with Packer, and configuration with Ansible.",
      ),
    ],
    stack: "AWS CLI, Terraform, Packer, Ansible",
  },
  {
    id: "netlab",
    title: "Network Lab and Linux Server Automation",
    tracks: [IT],
    status: "Coursework",
    art: "nodes",
    result: "Coursework",
    role: "BCIT coursework",
    when: "Jan to Apr 2025",
    summary: "BCIT coursework in networking and Linux administration.",
    sections: [
      S(
        "What it is",
        "A virtual network with OSPF routing, DHCP, NAT and firewall rules, plus Bash-built Linux servers with key-based SSH and systemd timers.",
      ),
    ],
    stack: "OSPF, DHCP, NAT, nftables, Bash, systemd",
  },
];
/** the four featured rows and the six tiles under them, shown until someone picks a filter */
export const SELECTED_COUNT = 10;
export const SELECTED = "Selected";
export const TRACKS = [SELECTED, AI, IT, DATA, "All"];

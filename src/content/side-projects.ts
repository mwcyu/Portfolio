import type { Chapter } from "./types";

export const sideProjects: Chapter = {
  slug: "side-projects",
  title: "Side projects",
  themePrefix: "sh",
  color: "#2d1c2d",
  art: "leaf",
  line: "A Flask API, a Discord bot and a homelab",
  meta: {
    title: "Side projects",
    description: "A tested Flask REST API, a Discord bot with about 50 users, and a Proxmox homelab.",
  },
  hero: {
    lead: "Smaller things, built to learn or because a friend asked.",
    pill: "School and home",
  },
  sections: [
    {
      type: "statement",
      title: "Where I learned most of what I use at work",
      text: "A Python backend with real tests, a bot a community relies on, and a server rack in my room.",
    },
    {
      type: "row",
      art: "leaf",
      title: ["Seasonal", "Store"],
      body: "The Python backend for a storefront built by a team of five: a Flask REST API with SQLAlchemy 2.0, Google and GitHub sign-in, and two-factor authentication. Deployed, with unit and integration tests running in CI on every push.",
      made: "Flask 3, SQLAlchemy 2.0, OAuth 2.0, pytest, GitHub Actions",
      fact: "109 tests",
    },
    {
      type: "row",
      art: "calendar",
      title: ["Roll call", "bot"],
      body: "A Discord bot that lets a gaming community log event absences and lets admins manage the list. Works across servers, stores everything in MongoDB and ships in Docker.",
      made: "Node.js, MongoDB, Express, Docker",
      fact: "About 50 active users",
      alt: true,
      link: { href: "https://github.com/mwcyu/DiscordBotV1", label: "See the code" },
    },
    {
      type: "row",
      art: "rack",
      title: ["Homelab", ""],
      body: "Proxmox on bare metal with VMs and LXC containers, VLANs and firewall rules, SSD and HDD storage tiers on ZFS and LVM, and a Jellyfin media stack in Docker Compose.",
      made: "Proxmox, ZFS, LVM, Docker Compose, Linux",
    },
  ],
  next: "about",
};

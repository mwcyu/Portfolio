import type { ReactNode } from "react";

/** One line drawing per project, by project id, for its tile. Drawn on a 32 by 32 grid. */
export const ICONS: Record<string, ReactNode> = {
  "legal-ai": (
    <>
      <path d="M8 4h12l5 5v19H8z" />
      <path d="M20 4v5h5M12 15h9M12 19h9M12 23h5" />
    </>
  ),
  phishing: (
    <>
      <rect x="4" y="8" width="24" height="17" />
      <path d="M4 9l12 9 12-9" />
    </>
  ),
  mailbox: (
    <>
      <path d="M4 18l4-11h16l4 11v7H4z" />
      <path d="M4 18h8a4 4 0 0 0 8 0h8" />
    </>
  ),
  clinical: (
    <>
      <path d="M5 6h22v15H14l-6 5v-5H5z" />
      <path d="M11 12h10M11 16h6" />
    </>
  ),
  rf: <path d="M2 16c3-8 5-8 7 0s4 8 7 0 4-8 7 0 4 8 7 0" />,
  fileshare: (
    <>
      <path d="M3 9h9l3 3h14v15H3z" />
      <path d="M12 19h10m-3-3 3 3-3 3" />
    </>
  ),
  ad: (
    <>
      <rect x="6" y="4" width="20" height="25" rx="2" />
      <circle cx="16" cy="14" r="4" />
      <path d="M10 24c1-3 3.5-4 6-4s5 1 6 4M13 4v3h6V4" />
    </>
  ),
  workflows: (
    <>
      <path d="M4 9h24v5a3 3 0 0 0 0 5v5H4v-5a3 3 0 0 0 0-5z" />
      <path d="M12 9v15" strokeDasharray="2 3" />
    </>
  ),
  audit: (
    <>
      <circle cx="11" cy="16" r="6" />
      <path d="M17 16h12m-4 0v5m-4-5v3" />
    </>
  ),
  ethical: <path d="M16 3v26M6 8h7v16H6zM19 8h7v16h-7z" />,
  servicedesk: <path d="M4 27h24M8 27V17M14 27V9M20 27V14M26 27V20" />,
  aluminum: (
    <>
      <path d="M4 5v22h24" />
      <path d="M7 21l6-6 5 4 8-10" />
    </>
  ),
  store: (
    <>
      <path d="M6 11h20l-2 17H8z" />
      <path d="M11 11a5 5 0 0 1 10 0" />
    </>
  ),
  image: (
    <>
      <rect x="4" y="6" width="24" height="20" />
      <circle cx="11" cy="13" r="2.5" />
      <path d="M4 23l8-7 5 4 4-3 7 6" />
    </>
  ),
  discord: (
    <>
      <rect x="5" y="7" width="22" height="20" />
      <path d="M5 13h22M11 4v6M21 4v6M11 20l3 3 6-6" />
    </>
  ),
  homelab: (
    <>
      <rect x="5" y="5" width="22" height="9" />
      <rect x="5" y="18" width="22" height="9" />
      <path d="M9 9.5h3M9 22.5h3" />
    </>
  ),
  cicd: (
    <>
      <circle cx="7" cy="16" r="3" />
      <circle cx="25" cy="16" r="3" />
      <path d="M10 16h12m-4-4 4 4-4 4" />
    </>
  ),
  iac: (
    <>
      <path d="M16 4l11 6-11 6L5 10z" />
      <path d="M5 16l11 6 11-6M5 22l11 6 11-6" />
    </>
  ),
  netlab: (
    <>
      <circle cx="16" cy="7" r="3" />
      <circle cx="7" cy="24" r="3" />
      <circle cx="25" cy="24" r="3" />
      <path d="M14.5 9.5l-6 12M17.5 9.5l6 12M10 24h12" />
    </>
  ),
};

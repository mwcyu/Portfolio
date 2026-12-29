# Marco Yu, portfolio

Next.js 16 site for the Editorial direction (`designs/multi/`).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` / `npm start` | Production build and server |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright, desktop + iPhone 13) |
| `npm run typecheck` / `npm run lint` | TypeScript and ESLint |

`vite` is listed in `devDependencies` although only Vitest uses it. Keep it: without it, npm drops Vite's native binaries from `package-lock.json` on the next install and the unit tests stop starting.

## Editing content

All copy lives in `src/content/`, except the home page's own sections (`src/components/home/OnePage.tsx`). The projects on the home page are in `projects.ts`.

The previous version is at `/legacy`, with its chapter pages. It is not linked from the home page and is hidden from search engines. Each chapter is one file with a list of typed sections; the page renders them in order. Add a section by adding an object to `sections`. TypeScript tells you which fields each section type needs.

The résumé at `/resume.pdf` is `src/content/resume.pdf`. Replace that file to update it.

## Where things are

- `src/motion/` holds all animation (GSAP via `useGSAP`, Lenis smooth scroll, theme switching). It is the only place with scroll or animation logic. `artTimeline.ts` has the short animation each project's artwork plays; the parts it moves are marked `data-a` in `src/components/art/motifs.ts`.
- `src/lib/themes.ts` holds the page colours. On the home page they follow the scroll from night to dawn: each section sets its own with `data-theme`, and a featured project sets it in `row.theme` in `projects.ts`.
- `src/components/sections/` has one component per section type.
- `src/components/chrome/` holds the fixed top bar, dock, menu, projects overlay and scroll ring.
- `src/styles/tokens.css` holds the design tokens: the vw-based type scale multiplied by `--s` (1, 1.54 at ≤991px, 2.25 at ≤650px).

`designs/` and `designdocs/` are the original prototypes and research. They are kept locally for reference and are not in git or part of the build.

## Deploying

On Vercel the site finds its own address. On any other host, set `SITE_URL` (for example `https://example.com`, no trailing slash) when building, or the sitemap, canonical links and share image will point at localhost.

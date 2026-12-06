# AGENTS.md

## Overview & Architecture

Personal portfolio SPA for **Zasim Mallik** (`https://zasimmallik.com`) — Software Engineer and Founder of Zeraql & Rizmiq — deployed on Vercel (`vercel.json`).

- **Stack:** React 18, TypeScript (`strict: true`), Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Lenis (`lenis/react`), `next-themes` (class-based `.dark` theme + View Transitions API), Radix UI primitives (`components.json`), Prism.js, and `react-icon-cloud`.
- **Entry & Rendering Flow:** `src/main.tsx` wraps `<App />` in `ErrorBoundary` and `ThemeProvider` (`attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`). `src/App.tsx` renders a single-page anchor-scrolled layout via `SECTION_CONFIG` (`home`, `about`, `skills`, `experience`, `projects`, `contact`) inside `<ReactLenis root>`, using `IntersectionObserver` (`SCROLL_OBSERVER_OPTIONS`) for active-section tracking.

## Directory Layout

- `public/` — Static icons, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `site.webmanifest`.
- `src/pages/` — Section modules (`Header`, `Hero`, `About`, `Skills`, `Experience`, `Projects`, `Contact`).
- `src/components/` — Top-level feature components (`ThemeToggle`, `AnimatedGrid`, `globe`, `enhanced-portfolio-card`), `ui/` (Radix/shadcn-style primitives & effect components), and `shared/` (`ErrorBoundary`, `LoadingSpinner`).
- `src/config/` — Centralized copy/contact constants (`constants.ts`) and nav/scroll-observer config (`navigation.ts`).
- `src/hooks/` — Reusable hooks (`useIntersectionObserver`, `usePrefersReducedMotion`, `useScrollPosition`, `useWindowSize`).
- `src/lib/utils.ts` — Canonical `cn()` utility (`clsx` + `tailwind-merge`).
- `src/utils/` — Form validators (`validators.ts`), error handler (`errorHandler.ts`), and legacy `cn.ts`.
- `src/assets/css/` — `index.css` (Tailwind v4 `@theme`, dual-theme base rules, keyframes) and `tomorrow.css` (Prism.js theme).
- `index.html` — Entry HTML containing SEO metadata and Schema.org `@graph` JSON-LD.

## Commands

Use `npm` (`package-lock.json` is committed):

- `npm install` — Install dependencies.
- `npm run dev` — Start Vite dev server (`http://localhost:5173`).
- `npm run lint` — Run ESLint v9 flat config (`eslint.config.ts`) across the repo.
- `npm run typecheck` — Run `tsc --noEmit` (strict TypeScript check; `vite build` does not typecheck).
- `npm run build` — Production Vite bundle to `dist/` (manual chunks: `vendor`, `ui`).
- `npm run preview` — Preview the production build locally.

**Testing & Formatting:** No test runner (Vitest/Jest) and no Prettier config are currently installed. Treat `npm run lint && npm run typecheck && npm run build` as the required verification gate before finishing any change.

## Coding Conventions & Patterns

- **TypeScript:** Strict mode is enabled (`tsconfig.json`); avoid `any` and type component props cleanly.
- **Path Aliases:** Always use the `@/*` path alias (`./src/*`, configured in `tsconfig.json` and `vite.config.ts`) for cross-directory imports.
- **Styling & Dual Theme:** Define theme tokens in `src/assets/css/index.css` (`@theme` and CSS variables). Maintain parity between light mode (*Frosted Zinc* `#DFE4EC` / `#F3F5F9` / `#C5CDD9`) and dark mode (*Stealth Obsidian* `#050507` / `#13141A` / `#22242D`) using Tailwind `dark:` variants (configured via `@custom-variant dark (&:where(.dark, .dark *));`). Typography: `Supreme` (`font-display` / headings), `Switzer` (`font-sans`), `JetBrains Mono` (`font-mono`).
- **Motion & Accessibility:** Use Framer Motion for transitions, preserve Lenis smooth scrolling, respect reduced motion (`usePrefersReducedMotion`) when adding new motion, and preserve View Transitions API theme toggling in `src/components/ThemeToggle.tsx`.
- **Configuration:** Keep shared copy, navigation links, and contact details in `src/config/constants.ts` and `src/config/navigation.ts`.

## Project-Specific Gotchas

- **Tailwind v4 CSS-first vs. legacy files:** Styling is compiled by `@tailwindcss/vite` from `src/assets/css/index.css`. Root `tailwind.config.ts` and `postcss.config.ts` are legacy v3-era files—do not assume edits to `tailwind.config.ts` affect Tailwind v4 `@theme` tokens.
- **Contact form environment variable:** `src/pages/Contact/Contact.tsx` submits to Web3Forms (`https://api.web3forms.com/submit`) using `import.meta.env.VITE_WEB3FORMS_KEY`. Note that `.env.example` still lists unused `VITE_EMAIL_*` placeholders, and `.env.production` is tracked in Git—never commit secrets.
- **Duplicate `cn()` helper:** Prefer `@/lib/utils` (`ClassValue`-typed) over `src/utils/cn.ts` for new code.
- **Expected Vite build warning:** `npm run build` emits Rollup warnings about `eval` inside `node_modules/react-icon-cloud/dist/react-icon-cloud.esm.js`. This is an upstream package warning, not a local regression.
- **SEO & LLM context sync:** When updating biography, roles, ventures, or featured projects, check `index.html` (Schema.org `@graph` JSON-LD & Open Graph tags), `public/llms.txt`, and `public/llms-full.txt` so public/AI-facing metadata stays consistent.
- **Router packages installed but unused:** `react-router-dom` and `create-react-router` are listed in `package.json` (and bundled in the `vendor` chunk), while the app currently renders as a single-page scrolled layout in `src/App.tsx`.

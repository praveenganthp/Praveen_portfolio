# Portfolio Engineering Audit (`PORTFOLIO_AUDIT.md`)

**Repository:** `praveenganthp/Praveen_portfolio`
**Audited Commit:** `b0ce55f` (after merged PRs #1 and #2)
**Audit Date:** 2026-12-26
**Live URL:** https://praveenganth-dev.netlify.app/

---

## Executive Summary

The repository builds cleanly (`tsc -b && vite build` in ~430ms) and has strong underlying projects, including merged upstream PRs (`vercel/ai#23508`, `#23510`). However, several engineering, accessibility, positioning, and bundle-hygiene issues limit its credibility when evaluated by senior engineers and hiring managers reviewing a **nearly 3 years** Full Stack Developer.

| Severity | Count | Key Themes |
| --- | :---: | --- |
| **Critical / High** | 6 | Overstated security claims, dead unused dependencies (`three`, `ogl`), 6 ESLint errors, unsplit 560 KB JS bundle, missing WCAG 2.2 AA basics (keyboard/ARIA/Escape/focus), missing `site.webmanifest` (404) & OG/canonical SEO tags |
| **Medium** | 6 | 3.4 MB unused legacy images in `src/assets` & `public/`, GSAP logic coupled tightly inside `App.tsx` with no `prefers-reduced-motion` fallback, flat skill wall with no core vs secondary hierarchy, duplicated `ClickSpark.tsx` & unused UI components, placeholder `Education.tsx` adding 120px blank space, no deep case studies / architecture diagrams |
| **Low** | 4 | Duplicate `"About me"` eyebrow + `<h2>`, stock Vite `README.md`, PNG hero portrait (289 KB) instead of WebP, right contact card hidden on mobile (`display: none`) |

---

## Detailed Findings

### 1. Security & Credibility Positioning (High)
- **Affected files:** `src/constants/data.ts`, `src/components/sections/Hero.tsx`, `src/components/sections/Projects.tsx`
- **Issue:** CipherChat used marketing phrasing ("zero-knowledge", "forward secrecy", "Signal-level 60-digit safety numbers") and SecureScan lacked explicit scoping disclaimers (not a substitute for manual pentesting / no complete OWASP coverage claim). Experience phrasing rounded `2 years 10 months` to `3 years` without clarifying *"nearly 3 years"*. Hero positioning emphasized AI ahead of the core **Full Stack Developer (React & TypeScript)** identity.
- **Fix:** Rewrite positioning to **Full Stack Developer** (`React · TypeScript · Node.js · FastAPI · Applied AI`) with *"Nearly 3 years of professional experience"*. Tighten security/privacy wording to verified capabilities and add explicit disclaimers and private-project labels.

### 2. Unused Dependencies & Dead Bundle/Asset Weight (High)
- **Affected files:** `package.json`, `src/assets/*`, `public/portrait-amber-studio-*.png`, `src/App.css`, `src/components/ClickSpark.tsx`, `src/components/ui/{Badge,Button,Card,SectionHeading}.tsx`
- **Issue:**
  - `three` (`^0.180.0`) and `@types/three`: **0 imports** anywhere in `src/`.
  - `ogl` (`^1.0.11`): **0 imports** anywhere in `src/`.
  - `src/assets/` contains **11 unused legacy files** (~3.4 MB), and `public/` contains 2 unused duplicate portrait PNGs (463 KB).
  - `src/components/ClickSpark.tsx` is a stale duplicate of `src/components/ui/ClickSpark.tsx` (0 imports).
  - `src/App.css` and 4 UI wrapper files have 0 imports.
- **Fix:** Remove `three`, `@types/three`, and `ogl` from `package.json` (only check/uninstall cleanly). Delete unused legacy images and unused duplicate `ClickSpark.tsx` / `App.css`.

### 3. ESLint & Code Quality Errors (High)
- **Affected files:** `src/components/sections/Hero.tsx` (lines 106–111, 746), `src/components/ui/Folder.tsx` (line 51)
- **Issue:** `npm run lint` fails with **6 errors**:
  - `react-hooks/purity` (`Math.random()` inside render-scoped callback in `Hero.tsx`)
  - `@typescript-eslint/no-explicit-any` in `Hero.tsx` line 746
  - `react-hooks/set-state-in-effect` in `Folder.tsx` line 51 (redundant effect — `closeModal()` already resets state)
- **Fix:** Move random position generation into an event helper, replace `any` with proper types, remove the redundant `useEffect` in `Folder.tsx`. Verify `npm run lint` exits with 0 errors.

### 4. Performance & Code Splitting (High)
- **Affected files:** `src/App.tsx`, `src/components/sections/Hero.tsx`, `src/assets/portrait-hero-new.png`
- **Baseline measurement:** `dist/assets/index-BAWQ-vX7.js` = **560 KB** (single chunk, ~182 KB gzipped), hero PNG = **289 KB**.
- **Issue:** All sections load eagerly on initial bundle; hero portrait is uncompressed RGBA PNG instead of WebP; no route/section dynamic imports or explicit `width`/`height` attributes to guard CLS.
- **Fix:** Convert hero portrait to WebP (`portrait-hero.webp`), add explicit dimensions, lazy-load below-the-fold sections with `React.lazy` + `Suspense`, and split vendor chunks in `vite.config.ts`.

### 5. Accessibility — WCAG 2.2 AA Gaps (High)
- **Affected files:** `Navbar.tsx`, `Hero.tsx`, `Projects.tsx`, `Contact.tsx`, `Footer.tsx`, `Folder.tsx`, `src/index.css`
- **Issues:**
  - No skip-to-content link.
  - Only 3 `aria-label` attributes across the entire codebase; mobile menu toggle, icon-only contact links, and clickable orbit icons lack accessible labels.
  - Orbit icons use `div` `onClick` instead of native `<button>` elements (unreachable via keyboard Tab/Enter/Space).
  - Mobile menu lacks `aria-expanded`, `aria-controls`, and `Escape` key closing + focus restoration.
  - No global `:focus-visible` ring styling or `prefers-reduced-motion` guard.
  - Light/dark contrast issues on amber-on-cream small muted labels (`#F5A623` on `#FAF9F6` < 4.5:1 for small text).
- **Fix:** Implement semantic `<main>`, skip link, visible `:focus-visible` rings, keyboard-accessible `<button>` orbit icons, Escape handling and ARIA attributes for mobile nav & modals/drawers, high-contrast WCAG AA tokens across dark (default `#0B1020`) and light themes, and full `prefers-reduced-motion` support.

### 6. SEO, Manifest & Broken Requests (High)
- **Affected files:** `index.html`, `public/`
- **Issues:**
  - `<link rel="manifest" href="/site.webmanifest" />` points to a **missing file** (404).
  - Missing `<link rel="canonical" href="https://praveenganth-dev.netlify.app/" />`.
  - Missing `og:image`, `og:url`, and `twitter:image`.
  - `theme-color` hardcoded to `#FAF8F5`.
- **Fix:** Add `public/site.webmanifest`, generate a clean `public/og-image.png` (1200×630), add canonical/OG/Twitter tags, and align `theme-color`.

### 7. Architecture, GSAP Lifecycle & Information Architecture (Medium)
- **Affected files:** `src/App.tsx`, `src/components/sections/*`
- **Issues:**
  - ~230 lines of raw GSAP ScrollTrigger orchestration live inline inside `App.tsx` with hardcoded `TRUE_PSCALE = 320 / 560` and no `prefers-reduced-motion` bailout.
  - `Education.tsx` renders an invisible `display: none` placeholder with `60px` top/bottom padding.
  - Section order placed `About` and `Skills` ahead of `Experience`, delaying proof of real-world engineering ownership.
  - `Projects.tsx` mixed featured, additional, and private work together as 2-bullet summary cards without case studies or architecture diagrams.
  - `Stats.tsx` showed `"3"` and `"500+ commits"` without clarifying verified context.
- **Fix:** Extract orbit scroll animation to `src/hooks/useOrbitScrollAnimation.ts` with proper `gsap.context()` cleanup, resize refresh, Strict Mode safety, and reduced-motion static fallback. Reorder sections strictly per information architecture: **Hero → Professional Experience → Featured Projects (4) → Enterprise Case Studies (5) → Open-Source Contributions → Technical Skills (7 categories) → Additional Projects (4) → Education & Certifications → Contact**.

### 8. Design System & Responsiveness (Medium / Low)
- **Affected files:** `src/index.css`, `Navbar.tsx`, `About.tsx`, `Contact.tsx`, `README.md`
- **Issues:** Hardcoded light `rgba(250,248,245,0.90)` navbar backdrop, inline style sprawl, duplicate `"About me"` label/heading, right contact card hidden on mobile, stock Vite `README.md`.
- **Fix:** Implement cohesive CSS-variable design system defaulting to dark engineering theme (`#0B1020`, `#111827`, `#151E30`, `#F8FAFC`, `#94A3B8`, `#60A5FA`, `#A78BFA`) with an accessible light-theme toggle persisted in `localStorage`. Replace `README.md` with accurate repository documentation.

---

## Live-Verified Open Source Status (2026-12-26)
- `vercel/ai#23508`: **MERGED** (`2026-10-20`)
- `vercel/ai#23510`: **MERGED** (`2026-10-20`)
- `vercel/ai#23512`: **OPEN**
- `n8n-io/n8n#42060`: **OPEN**

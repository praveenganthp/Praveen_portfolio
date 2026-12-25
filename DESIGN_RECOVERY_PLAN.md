# Design Recovery Plan (`DESIGN_RECOVERY_PLAN.md`)

**Branch:** `fix/restore-original-design` (based on `origin/main` `4b3e9dc`, which merged PR #3)
**Original Source-of-Truth Commit:** `b0ce55f` (merged PRs #1 and #2 — identical visual design, CSS, and GSAP choreography to pre-PR `1635821`, plus the user's cropped portrait and 14-icon orbit).

---

## Root Cause

PR #3 (`9666e56`, merged as `4b3e9dc`) replaced the portfolio's distinctive warm editorial identity (`#FAF9F6` cream + `#F5A623` amber), interactive GSAP scroll choreography, paper-card timeline, interactive credential folders, and `ClickSpark` wrapper with a generic dark card layout.

---

## Original Design & Animation Files Restored from `b0ce55f`

| File | Original Feature Restored |
| --- | --- |
| `src/App.tsx` | Exact GSAP ScrollTrigger timelines (`tlAbout` Hero → About explode/assemble, spin pause/resume, `tlSkills` flying orbit icons landing on `[data-skill-box]` top borders), top gradient scroll progress bar, `ClickSpark` wrapper, and original section order (`Hero → Stats → About → Skills → Experience → Projects → OpenSource → Certifications → Education → Contact`) |
| `src/index.css` | Original warm cream/amber design tokens (`#FAF9F6`, `#F5A623`, `#FFFFFF`, `#F3F2EE`, `#111827`), `float-anim`, `blob-anim`, `tech-pill`, `nav-link`, `card-hover`, `blinking-friend` animations |
| `src/components/sections/Hero.tsx` | Warm cream hero, cropped portrait inside dual concentric amber orbit rings, 14 rotating icons (4 inner + 10 outer), click-to-pair `FRIEND_MAP` interaction, mist fade |
| `src/components/sections/Stats.tsx` | Count-up stat cards |
| `src/components/sections/About.tsx` | `#about-orbit-target` anchor required by GSAP `tlAbout` and `tlSkills` |
| `src/components/sections/Skills.tsx` | `[data-skill-box]` cards receiving flying orbit icons |
| `src/components/sections/Experience.tsx` + `src/components/ui/PaperCard.tsx` | Original paper-stream timeline with role filter pills |
| `src/components/sections/Projects.tsx` | Original light category-filterable project cards |
| `src/components/sections/OpenSource.tsx` | Original light upstream PR cards |
| `src/components/sections/Certifications.tsx` + `src/components/ui/Folder.tsx` | Original interactive fan-out credential folders |
| `src/components/sections/Education.tsx` | Original placeholder paired with Certifications folder |
| `src/components/sections/Contact.tsx` | Original warm contact section + PV blob card |
| `src/components/layout/Navbar.tsx` + `Footer.tsx` | Original light sticky navbar with amber accent + original dark footer |
| `src/components/ui/ClickSpark.tsx` + `Section.tsx` | Original click spark effect and section wrapper |

---

## Redesign-Only Files Removed

- `src/components/sections/FeaturedProjects.tsx`
- `src/components/sections/CaseStudies.tsx`
- `src/components/sections/AdditionalProjects.tsx`
- `src/components/ui/ArchitectureFlow.tsx`
- `src/hooks/useTheme.ts`
- `src/hooks/useOrbitScrollAnimation.ts`
- `PORTFOLIO_AUDIT.md`, `PORTFOLIO_FINAL_REPORT.md`

---

## Safe Non-Visual Improvements Retained

1. **Image optimization:** `src/assets/portrait-hero.webp` (33.2 KB vs 295.8 KB PNG — exact same cropped portrait cutout).
2. **Unused dependency & asset cleanup:** `three`, `@types/three`, `ogl` remain removed; 11 unused legacy images (~3.4 MB), 2 duplicate public PNGs, and duplicate `src/components/ClickSpark.tsx` / `src/App.css` remain deleted.
3. **SEO & broken request fix:** `public/site.webmanifest` (updated to `#FAF9F6` theme matching the original site), `public/og-image.png`, canonical URL, Open Graph & Twitter tags in `index.html`.
4. **Accurate content (without altering original design):**
   - **Full Stack Developer** · `React · TypeScript · Node.js · FastAPI · Applied AI` · **"Nearly 3 years of professional experience"** (`2 years 10 months`).
   - Honest disclaimers on **SecureScan** (automated aid, does not replace manual pentesting) and **CipherChat** (unaudited personal project; no Signal-level / perfect-forward-secrecy claims).
   - Clear **Private enterprise project** labels and individual vs. team ownership distinctions.
   - Live-verified Open Source PR statuses (`vercel/ai#23508` & `#23510` Merged `2026-10-20`; `vercel/ai#23512` & `n8n-io/n8n#42060` Open).
5. **Non-visual Accessibility & Code Quality:**
   - Skip-to-content link, `:focus-visible` outline, and `@media (prefers-reduced-motion: reduce)` fallback in `src/index.css` & `src/App.tsx` (preserving **100%** of animations when motion is allowed).
   - `aria-label`, `aria-expanded`, `aria-controls`, and `Escape` close on mobile menu in `Navbar.tsx`.
   - `aria-label` on icon-only links in `Contact.tsx` and keyboard `onKeyDown` + `aria-label` on orbit icons in `Hero.tsx` (keeping exact visual appearance).
   - Fix all 6 pre-existing ESLint errors (`Hero.tsx` random helper + explicit type, redundant `useEffect` in `Folder.tsx`).
   - Fix duplicate `"About me"` eyebrow in `About.tsx` (`Who I Am` → `About me`).
   - Accurate `README.md`.

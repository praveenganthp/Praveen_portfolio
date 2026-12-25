# Design Recovery Report (`DESIGN_RECOVERY_REPORT.md`)

**Branch:** `fix/restore-original-design` (created from `origin/main` `4b3e9dc`)
**Restored Visual Source:** `b0ce55f` (identical design/CSS/GSAP to `1635821`, plus merged PR #1 cropped portrait & PR #2 14-icon orbit)
**Git State:** Uncommitted local working tree (**no commit, no push**, per instructions)

## Restored Original Identity & Animations
- Original warm cream & amber editorial palette (`#FAF9F6`, `#F5A623`, `#FFFFFF`, `#F3F2EE`, `#111827`).
- Original GSAP ScrollTrigger timelines in `src/App.tsx`:
  - `tlAbout` (Hero → About morph, explode & reassemble around `#about-orbit-target`).
  - Spin pause/resume `ScrollTrigger` at `#about`.
  - `tlSkills` flying orbit icons landing on `[data-skill-box]` top borders.
- Original `Hero.tsx` (14-icon dual concentric orbit + click-to-pair `FRIEND_MAP` + mist-faded cropped portrait).
- Original `Stats`, `About`, `Skills`, `Experience` + `PaperCard`, `Projects`, `OpenSource`, `Certifications` + interactive `Folder`, `Education`, `Contact`, `Navbar`, `Footer`, and `ClickSpark`.

## Safe Non-Visual Improvements Retained
- `src/assets/portrait-hero.webp` (`33.2 KB` vs `295.8 KB` PNG — **-88.8%**, exact same cropped portrait).
- Unused packages (`three`, `@types/three`, `ogl`) and 11 unused legacy images (~3.4 MB) remain removed.
- `public/site.webmanifest` (warm `#FAF9F6`, fixes previous 404), `public/og-image.png`, canonical URL, OG/Twitter tags in `index.html`.
- `0` ESLint errors / `0` warnings (fixed `Hero.tsx` purity + `any` errors and removed redundant `useEffect` in `Folder.tsx`).
- Non-visual a11y: skip-to-content link, `:focus-visible` outline, `prefers-reduced-motion` safeguard preserving full animations when motion is allowed, mobile nav `aria-expanded` / `aria-controls` / `Escape` close, `aria-label` on icon-only contact links, fixed duplicate `"About me"` eyebrow (`Who I Am`).
- Accurate content: **Full Stack Developer**, `React · TypeScript · Node.js · FastAPI · Applied AI`, **"Nearly 3 years of professional experience"** (`2 years 10 months`), honest SecureScan/CipherChat disclaimers, `Private enterprise project` labels, live-verified OSS statuses.

## Verification
- `npm run lint`: **0 errors, 0 warnings**
- `npm run build`: **Pass (`396ms`)**, `dist/` = `928 KB`, `portrait-hero.webp` = `33.22 KB`, CSS = `12.77 KB`
- Static assets (`/`, `/Praveen_Resume.pdf`, `/site.webmanifest`, `/og-image.png`, `/favicon.svg`): **All `HTTP 200`**
- Screenshots visually verified at `1440×950`, `390×844`, and `360×740`.

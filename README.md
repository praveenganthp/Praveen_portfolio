# Praveenganth V — Portfolio (`praveenganth-dev.netlify.app`)

Personal engineering portfolio for **Praveenganth V**, Full Stack Developer (`React · TypeScript · Node.js · FastAPI · Applied AI`) with nearly 3 years of professional experience.

## Design & Architecture

Preserves the original warm editorial palette (`#FAF9F6` cream, `#F5A623` amber, `#FFFFFF` surfaces) and interactive GSAP choreography:

- **Hero → About → Skills orbit choreography** (`src/App.tsx`): 14 orbiting tech icons explode on scroll, reassemble around the About portrait, and fly onto matching `[data-skill-box]` cards — with `prefers-reduced-motion` safeguards.
- **Interactive click-to-pair icons** in `Hero.tsx`.
- **Paper-inspired Experience timeline** (`Experience.tsx` + `PaperCard.tsx`).
- **Interactive fan-out Credentials folders** (`Certifications.tsx` + `Folder.tsx`).
- **Category-filterable Projects** (`Projects.tsx`) and **Open Source PRs** (`OpenSource.tsx`).
- **`ClickSpark`** interaction and top scroll progress bar.

## Scripts

```bash
npm install
npm run dev      # local development server
npm run lint     # ESLint checks
npm run build    # TypeScript check + production build
npm run preview  # preview production build locally
```

See [`DESIGN_RECOVERY_PLAN.md`](DESIGN_RECOVERY_PLAN.md) for the recovery inventory and retained non-visual improvements.

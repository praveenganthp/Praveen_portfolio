# Praveenganth V — Portfolio (`praveenganth-dev.netlify.app`)

Personal engineering portfolio for **Praveenganth V**, Full Stack Developer (`React · TypeScript · Node.js · FastAPI · Applied AI`) with nearly 3 years of professional software development experience.

## Information Architecture

1. **Hero** — Clear positioning, stack summary, CTAs (`View Projects`, `Download Resume`, `GitHub`, `LinkedIn`, `Contact Me`), and accessible orbiting tech icons (`useOrbitScrollAnimation`).
2. **Professional Experience** — Plenome Technologies Pvt Ltd (Mar 2024 – Present) and Automios (2023 – 2024).
3. **Featured Projects** — SecureScan, CipherChat, MemoSpace, and AutoFin ERP (private) with architecture flow diagrams and honest security/scope disclaimers.
4. **Enterprise Case Studies** — Sanitized 7-part breakdowns for AutoFin ERP/Backend, Ashwin AI, Transtan/OTMS, MeitY Startup Hub POC, and SuryaChain/SMMS.
5. **Open-Source Contributions** — Live-verified PRs in `vercel/ai` (`#23508`, `#23510` merged; `#23512` open) and `n8n-io/n8n` (`#42060` open).
6. **Technical Skills** — Seven categorized domains with tier labels (no arbitrary percentage bars) and project references.
7. **Additional Projects** — Nova Call Assist, DailyThings, Ashwin AI (private), and MeetMind (local-only, in development).
8. **Education & Certifications** — B.Sc. Chemistry, Full Stack (MERN), and WCAG 2.2 certification.
9. **Contact** — Email, phone, LinkedIn, GitHub, and direct resume PDF download (`public/Praveen_Resume.pdf`).

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** + CSS custom properties (Dark default + Light theme toggle)
- **GSAP** (isolated in `src/hooks/useOrbitScrollAnimation.ts` with `prefers-reduced-motion` support and cleanup)
- **Framer Motion** (accessible mobile nav drawer with `<MotionConfig reducedMotion="user">`)
- **lucide-react** & **react-icons**

## Scripts

```bash
npm install
npm run dev      # local development server
npm run lint     # ESLint checks
npm run build    # TypeScript check + production build
npm run preview  # preview production build locally
```

## Notes

- See [`PORTFOLIO_AUDIT.md`](PORTFOLIO_AUDIT.md) for the pre-upgrade audit findings and [`PORTFOLIO_FINAL_REPORT.md`](PORTFOLIO_FINAL_REPORT.md) for measured results, accessibility notes, and remaining follow-ups.
- Private enterprise repositories, staging IPs, and credentials are intentionally excluded.

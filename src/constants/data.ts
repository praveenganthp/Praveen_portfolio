export const PROFILE = {
  name: "Praveenganth V",
  role: "AI Full Stack Developer",
  location: "Chennai, India",
  phone: "+91-9500915939",
  email: "vpraveenganth666@gmail.com",
  linkedin: "linkedin.com/in/praveenganth-v",
  github: "github.com/praveenganthp",
  headline: "AI Full Stack Developer with 3 years of experience",
  summary:
    "AI Full Stack Developer with 3 years of experience architecting and shipping production-grade web, desktop, and applied AI applications across government healthcare, enterprise ERP/SaaS, and cybersecurity domains. Proficient across React 19, Next.js, TypeScript, FastAPI, NestJS, Fastify, Node.js, and PostgreSQL (RLS).",
  about:
    "I'm Praveenganth V, an AI Full Stack Developer based in Chennai, India. Over the past 3 years, I've progressed from crafting accessible React interfaces to owning end-to-end architecture — multi-tenant NestJS & FastAPI backends, PostgreSQL with Row-Level Security, on-device AI pipelines (Faster-Whisper, whisper.cpp, Ollama, Transformers.js), and automated security platforms built for real-world scale.",
};

export const SKILLS = [
  {
    category: "Frontend",
    items: ["React 19", "Next.js (15/16)", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS v4", "Material UI (MUI)", "Framer Motion", "GSAP", "Recharts"],
  },
  {
    category: "State Management",
    items: ["Redux Toolkit", "RTK Query", "Zustand", "TanStack Query", "React Hook Form", "Zod"],
  },
  {
    category: "Backend / Database",
    items: [
      "FastAPI (Python)",
      "NestJS 12",
      "Fastify v5",
      "Node.js",
      "PostgreSQL (RLS)",
      "MongoDB",
      "Redis",
      "SQLite",
      "Drizzle / Prisma ORM",
    ],
  },
  {
    category: "Applied AI & Speech",
    items: [
      "Faster-Whisper",
      "whisper.cpp",
      "Ollama (Local LLMs)",
      "Transformers.js",
      "Vercel AI SDK",
      "Tesseract.js OCR",
      "Web Speech API",
    ],
  },
  {
    category: "Security & Auth",
    items: [
      "OWASP ZAP",
      "Semgrep (SAST)",
      "E2EE Web Crypto",
      "CSP / XSS Hardening",
      "RBAC & TOTP 2FA",
      "JWT & Fernet",
      "SSRF Defense",
    ],
  },
  {
    category: "Desktop & Mobile",
    items: ["Electron", "Tauri 2 (Rust)", "Flutter", "Riverpod", "Kotlin / Android NDK", "PWA"],
  },
  {
    category: "Developer Tools",
    items: ["Docker Compose", "Git & GitHub Actions", "Playwright", "Vitest & Pytest", "Postman", "Swagger"],
  },
  {
    category: "Core Concepts",
    items: ["Multi-Tenant SaaS", "Atomic Design", "WebSockets / MQTT", "WCAG 2.2", "Performance Optimization", "Agile/Scrum"],
  },
];

export const EXPERIENCE = [
  {
    id: 1,
    role: "Full Stack Developer (AI & Product Engineering)",
    company: "Plenome Technologies Pvt Ltd",
    location: "Chennai, India",
    duration: "Mar 2024 – Present",
    description:
      "Progressed from Frontend Developer to owning end-to-end full-stack architecture, multi-tenant backends, and applied AI workflows across enterprise and government platforms.",
    highlights: [
      "AutoFin ERP & Backend (Sole Engineer — 216 commits): Architected a multi-tenant Indian Procure-to-Pay ERP SaaS (GST, TDS, MSME, budgets, payment runs) using React 19, TypeScript, NestJS 12, PostgreSQL 17 (RLS), and Drizzle ORM with TOTP 2FA, RBAC, hash-chained append-only audit trails, and OCR invoice workflows.",
      "Ashwin AI (240+ commits): Led frontend engineering for an AI clinical documentation platform integrating FastAPI, FHIR, and waveform audio capture; shipped resilient recording-pipeline recovery, structured Diagnosis/TreatmentAdvice SOAP mapping, and hospital-ready printable case sheets.",
      "Transtan / OTMS (TN Government Healthcare): Engineered CSP-compliant, XSS-resistant organ transplant modules, migrated Context API to Redux Toolkit & RTK Query to eliminate redundant API calls, and standardized UI with an Atomic Design library.",
      "MeitY Startup Hub POC: Built a Next.js 16 portal with an in-browser AI semantic search & voice assistant powered by Transformers.js (all-MiniLM-L6-v2), Fuse.js, and Web Speech API with instant keyword fallback.",
      "SuryaChain / SMMS (Sole Frontend Engineer): Delivered multi-role Smart Meter Management workflows (Admin, DISCOM, Regulator, Consumer/Prosumer) covering billing cycles, QR ledger verification, rooftop solar approvals, and disputes.",
      "Resolved production performance and WCAG 2.2 accessibility bottlenecks across product lines inside Agile sprints.",
    ],
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "Automios",
    location: "Chennai, India",
    duration: "2023 – 2024",
    description:
      "Built and shipped production React.js features styled with Tailwind CSS under senior engineering mentorship, contributing directly to live releases.",
    highlights: [
      "Engineered reusable UI components and REST API integrations, improving consistency and reducing development time across responsive web interfaces.",
      "Debugged production issues and delivered features within Agile sprints, building a strong foundation in end-to-end SDLC practices.",
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "AI & Security"
  | "Full Stack"
  | "Enterprise Work"
  | "Desktop & Mobile";

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  type: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  description: string;
  tech: string[];
  highlights: string[];
  linkLive: string;
  linkGithub: string;
  statusLabel?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Security",
  "Full Stack",
  "Enterprise Work",
  "Desktop & Mobile",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "SecureScan",
    subtitle: "Enterprise Web Application Security Assessment Platform",
    type: "AI & Security",
    category: "AI & Security",
    featured: true,
    description:
      "Automated web application vulnerability assessment, authenticated SPA/API discovery, SAST/SCA analysis, remediation retesting, and enterprise PDF/HTML/JSON/CSV reporting.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Playwright", "OWASP ZAP", "Semgrep", "React 19", "Docker"],
    highlights: [
      "Orchestrates Playwright SPA/API discovery, isolated OWASP ZAP contexts, Semgrep SAST, pip-audit/npm audit SCA, and custom HTTP/TLS/CORS/JWT/two-account BOLA analyzers.",
      "Maps deduplicated findings to CWE, OWASP ASVS 5.0, WSTG v4.2, and API Security Top 10 (2023) with multi-tenant RBAC, Fernet credential encryption, and SSRF protection.",
    ],
    linkLive: "",
    linkGithub: "https://github.com/praveenganthp/SecureScan",
  },
  {
    id: 2,
    title: "CipherChat",
    subtitle: "Zero-Knowledge E2EE Real-Time Messaging Platform",
    type: "Security / Full Stack",
    category: "AI & Security",
    featured: true,
    description:
      "Privacy-first real-time chat monorepo where plaintext, attachments, and private keys never leave authorized client devices — powered by native W3C Web Crypto.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Fastify v5", "WebSockets", "PostgreSQL", "Prisma", "Web Crypto API"],
    highlights: [
      "Client-side E2EE with ECDH P-256, HKDF-SHA256, AES-256-GCM, ephemeral forward secrecy, Signal-style 60-digit safety numbers, and multi-device revocation.",
      "Atomic view-once/view-twice media enforcement (HTTP 410 on expiry), TTL disappearing-message cleanup workers, encrypted blob attachments, and IME-safe composer.",
    ],
    linkLive: "https://luma-chat-live.netlify.app/",
    linkGithub: "https://github.com/praveenganthp/cipherchat",
  },
  {
    id: 3,
    title: "MeetMind",
    subtitle: "100% Offline Desktop AI Meeting Companion",
    type: "AI & Desktop",
    category: "AI & Security",
    featured: true,
    description:
      "Privacy-first Ubuntu desktop app capturing live system call audio, transcribing locally with Faster-Whisper, and generating structured Minutes of Meeting via local Ollama LLMs.",
    tech: ["Tauri 2 (Rust)", "React", "TypeScript", "FastAPI", "SQLite WAL", "Faster-Whisper", "Ollama", "Pydantic", "ReportLab"],
    highlights: [
      "PipeWire/PulseAudio monitor capture with floating always-on-top widget, real-time RMS/dB telemetry, and INT8 VAD transcription — zero cloud API calls.",
      "Schema-validated local LLM extraction of summaries, decisions, action items, blockers, Markdown/PDF export, and GNOME Keyring-secured SMTP delivery.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Local Desktop AI",
  },
  {
    id: 4,
    title: "AutoFin ERP & Backend",
    subtitle: "Multi-Tenant Procure-to-Pay SaaS — Plenome Technologies",
    type: "Enterprise SaaS",
    category: "Enterprise Work",
    featured: true,
    description:
      "End-to-end Indian Procure-to-Pay, budget control, reimbursement, and payment-run platform supporting INR, GST, TDS, and MSME compliance.",
    tech: ["React 19", "TypeScript 7", "Tailwind v4", "Zustand", "NestJS 12", "PostgreSQL 17 (RLS)", "Drizzle ORM", "Tesseract.js"],
    highlights: [
      "Sole engineer across both frontend (112 commits) and NestJS/PostgreSQL backend (104 commits) with Row-Level Security multi-tenancy and per-company roles.",
      "Built in-house auth with TOTP 2FA, hash-chained append-only audit trails, gapless FY document numbering, and OCR-assisted invoice workflows.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Private / Production",
  },
  {
    id: 5,
    title: "Ashwin AI",
    subtitle: "AI-Powered Medical Documentation Platform",
    type: "AI / Healthcare",
    category: "Enterprise Work",
    description:
      "Converts doctor-patient conversations into structured clinical SOAP notes and case sheets, cutting manual charting overhead in hospital workflows.",
    tech: ["React 19", "TypeScript", "Redux Toolkit", "Tailwind v4", "MUI", "FHIR", "FastAPI", "wavesurfer.js"],
    highlights: [
      "Led frontend development across 240+ commits including resilient audio-recording recovery after browser tab suspension and structured AI Diagnosis/TreatmentAdvice mapping.",
      "Integrated FastAPI AI services, FHIR client tooling, and printable clinical case-sheet generation under Atomic Design.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Private / Production",
  },
  {
    id: 6,
    title: "MeitY Startup Hub POC",
    subtitle: "Next.js Portal with In-Browser Semantic AI Chat",
    type: "AI / Web",
    category: "Enterprise Work",
    description:
      "Next.js 16 (App Router) portal featuring a client-side AI assistant that answers typed or spoken questions using local vector embeddings and voice APIs.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Transformers.js", "Fuse.js", "Web Speech API"],
    highlights: [
      "Runs all-MiniLM-L6-v2 embeddings directly in the browser via Transformers.js for semantic search with instant Fuse.js keyword fallback while the model loads.",
      "Supports spoken queries and read-aloud responses using the native Web Speech API with zero external backend dependency.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Private / POC",
  },
  {
    id: 7,
    title: "Transtan / OTMS",
    subtitle: "Organ Transplant Management System — Tamil Nadu Govt",
    type: "Healthcare Platform",
    category: "Enterprise Work",
    description:
      "Government healthcare platform coordinating statewide organ transplant workflows, hospitals, and sensitive patient records across multiple stakeholders.",
    tech: ["React.js", "TypeScript", "Redux Toolkit", "RTK Query", "Tailwind CSS", "MUI", "CSP Security"],
    highlights: [
      "Hardened frontend against client-side threats using CSP-compliant, XSS-resistant architecture protecting sensitive medical data.",
      "Migrated Context API state to Redux Toolkit & RTK Query, cutting redundant API calls and standardizing reusable workflow components.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Private / GovTech",
  },
  {
    id: 8,
    title: "SuryaChain / SMMS",
    subtitle: "Smart Meter & Rooftop Solar Portal",
    type: "Enterprise SaaS",
    category: "Enterprise Work",
    description:
      "Multi-role smart meter management system connecting Platform Admins, DISCOM operations, Regulators, and Consumer/Prosumer accounts around verifiable billing records.",
    tech: ["React 19", "TypeScript", "Redux Toolkit", "React Hook Form", "Zod", "Recharts", "MUI", "Tailwind v4"],
    highlights: [
      "Sole frontend engineer delivering dedicated dashboards for billing cycles, QR-based bill verification, rooftop solar approvals, P2P energy orders, and disputes.",
      "Built resilient per-card loading/error states across role-scoped APIs with strict Zod validation.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Private / MVP",
  },
  {
    id: 9,
    title: "MemoSpace (v1.1.0)",
    subtitle: "100% Offline Desktop Sticky Notes",
    type: "Desktop App",
    category: "Desktop & Mobile",
    description:
      "Private, local-first cross-platform sticky notes for Linux and Windows with SQLite persistence, themes, reminders, and optional opt-in mobile sync.",
    tech: ["Electron", "React 19", "TypeScript", "Tailwind v4", "Zustand", "SQLite", "Zod", "Vitest"],
    highlights: [
      "Zero external calls by default; ships signed-checksum releases for Linux (.deb / AppImage) and Windows (NSIS / Portable) via cross-platform CI.",
      "Optional encrypted Netlify Blobs sync enables editing notes on mobile and syncing cleanly back to desktop.",
    ],
    linkLive: "",
    linkGithub: "https://github.com/praveenganthp/memospace",
  },
  {
    id: 10,
    title: "Nova Call Assist",
    subtitle: "Offline Android Voice Calling Assistant",
    type: "Mobile / Edge AI",
    category: "Desktop & Mobile",
    description:
      "Hands-free Android voice assistant powered by on-device OpenAI Whisper (whisper.cpp) compiled natively with Android NDK for offline Indian-English name recognition.",
    tech: ["Kotlin", "Jetpack Compose", "C++ / NDK", "whisper.cpp", "ARM NEON", "OpenMP"],
    highlights: [
      "Continuous RMS energy wake-word gating keeps idle CPU near zero while tracking model load time, latency, and Real-Time Factor (RTF).",
      "Multi-tier deterministic contact matcher (exact, prefix, token overlap, substring, Levenshtein phonetic distance) with ambiguity disambiguation.",
    ],
    linkLive: "",
    linkGithub: "https://github.com/praveenganthp/nova-call-assist",
  },
  {
    id: 11,
    title: "DailyThings",
    subtitle: "Local-First Daily Task Planner PWA",
    type: "Full Stack",
    category: "Full Stack",
    description:
      "Psychology-driven, installable offline PWA task planner featuring midnight rollover, drag-and-drop prioritization, streaks, and synthesized audio feedback.",
    tech: ["React 19", "TypeScript", "Tailwind v4", "Zustand", "Framer Motion", "PWA"],
    highlights: [
      "Automatic daily reset and carry-forward engine with JSON backup/restore and zero trackers.",
      "Built-in XSS sanitization primitives securing user inputs across offline local-storage state.",
    ],
    linkLive: "https://daily-things.netlify.app/",
    linkGithub: "https://github.com/praveenganthp/dailythings",
  },
  {
    id: 12,
    title: "Election SaaS Platform",
    subtitle: "Real-Time Election Monitoring — IITM Hostels",
    type: "SaaS Platform",
    category: "Full Stack",
    description:
      "Multi-election SaaS platform enabling real-time vote tracking over MQTT, CSV bulk data uploads, and live administrative dashboards.",
    tech: ["React.js", "TypeScript", "Redux Toolkit", "MQTT", "Tailwind CSS"],
    highlights: [
      "Integrated MQTT to stream live vote counts and election results across concurrent institutional elections.",
      "Streamlined candidate and voter administration with CSV bulk-upload workflows and live analytics.",
    ],
    linkLive: "",
    linkGithub: "",
    statusLabel: "Production SaaS",
  },
];

export interface OpenSourcePR {
  repo: string;
  title: string;
  number: number;
  status: "Merged" | "Open";
  url: string;
  summary: string;
}

export const OPEN_SOURCE: OpenSourcePR[] = [
  {
    repo: "vercel/ai",
    title: "feat(assemblyai): add languageCodes provider option and response metadata",
    number: 23512,
    status: "Open",
    url: "https://github.com/vercel/ai/pull/23512",
    summary: "Adds AssemblyAI multi-language code configuration and typed response metadata.",
  },
  {
    repo: "vercel/ai",
    title: "docs: fix broken links and update language model spec references to v4",
    number: 23508,
    status: "Merged",
    url: "https://github.com/vercel/ai/pull/23508",
    summary: "Aligned SDK documentation links and references with LanguageModelV4 specs.",
  },
  {
    repo: "vercel/ai",
    title: "docs: fix typos, grammar, and markdown formatting across documentation",
    number: 23510,
    status: "Merged",
    url: "https://github.com/vercel/ai/pull/23510",
    summary: "Cleaned up documentation clarity and markdown formatting across guides.",
  },
  {
    repo: "n8n-io/n8n",
    title: "fix(editor): preserve resolvable decorations during IME composition",
    number: 42060,
    status: "Open",
    url: "https://github.com/n8n-io/n8n/pull/42060",
    summary: "Fixes editor expression decoration loss during IME composition and non-overlapping edits.",
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Chemistry",
    institution: "Don Bosco College, Dharmapuri",
    duration: "2017 – 2020",
    score: "GPA: 8.4",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Full Stack Development (MERN)",
    issuer: "GUVI, Chennai",
    duration: "2022 – 2023",
    description: "Completed an intensive full-time course covering MongoDB, Express.js, React, and Node.js",
  },
  {
    title: "WCAG 2.2 — UI/UX Accessibility & Usability",
    issuer: "Online Certification",
    duration: "2023",
    description: "Certified in web accessibility standards and usability best practices for inclusive UI design",
  },
];

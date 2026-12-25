export const PROFILE = {
  name: "Praveenganth V",
  initials: "PV",
  role: "Full Stack Developer",
  stackLine: "React · TypeScript · Node.js · FastAPI · Applied AI",
  intro:
    "I build production applications across enterprise platforms, healthcare, application security and privacy-first AI systems.",
  experienceLabel: "Nearly 3 years of professional experience",
  experienceExact: "2 years 10 months",
  location: "Chennai, India",
  phone: "+91-9500915939",
  email: "vpraveenganth666@gmail.com",
  linkedin: "https://linkedin.com/in/praveenganth-v",
  linkedinDisplay: "linkedin.com/in/praveenganth-v",
  github: "https://github.com/praveenganthp",
  githubDisplay: "github.com/praveenganthp",
  portfolioUrl: "https://praveenganth-dev.netlify.app/",
  resumePath: "/Praveen_Resume.pdf",
  summary:
    "Full Stack Developer with nearly 3 years of professional experience (2 years 10 months), grounded in React and TypeScript engineering with hands-on ownership across Node.js, NestJS, Fastify, FastAPI, PostgreSQL, application security tooling, desktop apps, and applied AI workflows.",
  availability:
    "Open to mid-level Frontend, React + TypeScript, and Full Stack Developer roles across product engineering teams.",
};

export interface ExperienceRole {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  scope: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 1,
    role: "Full Stack Developer (progressed from Frontend Developer)",
    company: "Plenome Technologies Pvt Ltd",
    location: "Chennai, India",
    duration: "Mar 2024 – Present",
    scope: "Enterprise SaaS, GovTech Healthcare & Applied AI",
    description:
      "Joined as a Frontend Developer and grew into owning end-to-end full-stack features, multi-tenant backend services, accessibility, and AI-assisted workflows across multiple enterprise and government product lines.",
    highlights: [
      "Sole engineer across both frontend and backend repositories for AutoFin ERP, building multi-tenant Procure-to-Pay workflows with NestJS, PostgreSQL Row-Level Security (RLS), Drizzle ORM, TOTP 2FA, RBAC, and audit trails.",
      "Core frontend contributor on Ashwin AI (clinical voice-to-SOAP documentation), working closely with backend engineers on FastAPI integration, resilient audio-recording recovery, and structured clinical print views.",
      "Built and hardened production frontend modules for Transtan / OTMS (Tamil Nadu Government organ transplant platform), including CSP-compliant architecture and migrating state management from Context API to Redux Toolkit & RTK Query.",
      "Sole frontend engineer on SuryaChain / SMMS, delivering role-scoped dashboards for Admin, DISCOM, Regulator, and Consumer/Prosumer billing, solar approvals, and QR bill verification.",
      "Built the MeitY Startup Hub POC in Next.js 16 featuring an in-browser semantic search and voice assistant powered by Transformers.js and Web Speech API with Fuse.js keyword fallback.",
      "Standardized shared UI patterns via Atomic Design and addressed production performance and WCAG 2.2 accessibility issues within Agile sprints.",
    ],
    stack: ["React", "TypeScript", "Next.js", "Redux Toolkit", "RTK Query", "NestJS", "FastAPI", "PostgreSQL"],
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "Automios",
    location: "Chennai, India",
    duration: "2023 – 2024",
    scope: "Production Web Engineering",
    description:
      "Built and shipped responsive React.js and Tailwind CSS features under senior engineering mentorship, contributing directly to live releases.",
    highlights: [
      "Developed reusable UI components and integrated REST APIs to reduce duplicated code across responsive web screens.",
      "Debugged production issues and delivered sprint tasks within Agile workflows, building a foundation in Git, code review, and end-to-end SDLC practices.",
    ],
    stack: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "Git"],
  },
];

export interface ArchitectureNode {
  label: string;
  detail?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  visibility: "Public" | "Private enterprise project" | "Local-only (in development)";
  positioning: string;
  tech: string[];
  capabilities: string[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  disclaimer?: string;
  linkGithub?: string;
  linkLive?: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "securescan",
    title: "SecureScan",
    subtitle: "Web Application Security Assessment Platform",
    visibility: "Public",
    positioning:
      "An extensible web application security assessment platform integrating automated discovery, vulnerability scanning, finding normalization and reporting.",
    tech: ["React 19", "TypeScript", "FastAPI", "Playwright", "OWASP ZAP", "Semgrep", "Celery", "Redis", "PostgreSQL"],
    capabilities: [
      "Browser-based SPA/API discovery using Playwright with authenticated scanning workflows (form, cookie, Bearer token, and custom headers).",
      "OWASP ZAP integration with per-scan isolated contexts alongside Semgrep SAST and pip-audit / npm audit SCA adapters.",
      "Asynchronous scan orchestration via Celery and Redis with cancellation and timeout controls.",
      "Vulnerability normalization and deduplication separating severity from confidence, mapped to CWE, OWASP WSTG v4.2, and OWASP ASVS 5.0.",
      "Targeted retesting workflows, baseline-vs-current scan comparisons, and PDF/HTML/JSON/CSV report generation.",
    ],
    architectureSummary:
      "React 19 client submits authorized scan jobs to FastAPI; Celery workers coordinate isolated Playwright, ZAP, and Semgrep adapters and persist normalized findings in PostgreSQL.",
    architectureNodes: [
      { label: "React 19 UI", detail: "Policies, results & SSE" },
      { label: "FastAPI API", detail: "RBAC, SSRF guard, Fernet" },
      { label: "Celery + Redis", detail: "Async scan queue" },
      { label: "Engines", detail: "Playwright · ZAP · Semgrep" },
      { label: "PostgreSQL", detail: "Normalized findings & reports" },
    ],
    disclaimer:
      "Automated assessment aid only — does not replace manual penetration testing, security audits, or guarantee complete OWASP coverage.",
    linkGithub: "https://github.com/praveenganthp/SecureScan",
  },
  {
    id: "cipherchat",
    title: "CipherChat",
    subtitle: "Privacy-Focused Real-Time Messaging Application",
    visibility: "Public",
    positioning:
      "A privacy-focused real-time messaging application implementing client-side encryption and secure messaging workflows.",
    tech: ["Next.js 15", "Fastify v5", "WebSockets", "PostgreSQL", "Prisma", "Web Crypto API"],
    capabilities: [
      "Client-side encryption using W3C Web Crypto primitives: ECDH P-256 key agreement, HKDF-SHA256 derivation, and AES-256-GCM authenticated encryption.",
      "Persistent Fastify v5 WebSocket gateway supporting message routing, presence, typing indicators, and delivery confirmations.",
      "Multi-device identity key bundles with per-device revocation support.",
      "Message expiry (TTL) with background cleanup workers and transactional view-once / view-twice media enforcement.",
      "Encrypted file attachment upload flow so the server stores opaque ciphertext blobs rather than plaintext content.",
    ],
    architectureSummary:
      "Next.js 15 encrypts message payloads in the browser via SubtleCrypto before sending opaque envelopes through Fastify WebSockets to PostgreSQL (via Prisma).",
    architectureNodes: [
      { label: "Next.js 15 Client", detail: "Web Crypto (ECDH / AES-GCM)" },
      { label: "Fastify v5 + WS", detail: "Envelope routing & auth" },
      { label: "Prisma + Postgres", detail: "Ciphertext & TTL limits" },
      { label: "Blob Store", detail: "Encrypted attachments" },
    ],
    disclaimer:
      "Personal engineering project — cryptography has not been independently audited. Do not treat as a substitute for audited production messengers.",
    linkGithub: "https://github.com/praveenganthp/cipherchat",
    linkLive: "https://luma-chat-live.netlify.app/",
  },
  {
    id: "memospace",
    title: "MemoSpace",
    subtitle: "Local-First Desktop Productivity Application",
    visibility: "Public",
    positioning:
      "A local-first desktop productivity application designed around persistent notes, offline usability and cross-platform distribution.",
    tech: ["Electron", "React 19", "TypeScript", "SQLite", "Zustand", "Tailwind CSS v4", "Vitest"],
    capabilities: [
      "Local SQLite persistence (better-sqlite3) configured with WAL mode and transactional note/layout updates.",
      "Debounced autosave workflow with Zod schema validation across IPC boundaries.",
      "Electron desktop lifecycle management covering multi-window sticky notes, reminders, tray behavior, and clean shutdown.",
      "Cross-platform packaging and release artifacts for Linux (.deb, AppImage) and Windows (NSIS installer, portable executable).",
      "Offline-first by default with zero required external API calls; optional opt-in sync documented separately.",
    ],
    architectureSummary:
      "Sandboxed React 19 renderer manages UI state in Zustand and communicates over typed Electron IPC channels with the main process, which owns SQLite (WAL) transactions and window lifecycle.",
    architectureNodes: [
      { label: "React 19 Renderer", detail: "Zustand UI state & autosave" },
      { label: "Typed IPC Bridge", detail: "Preload & Zod validation" },
      { label: "Electron Main", detail: "Window & tray lifecycle" },
      { label: "SQLite (WAL)", detail: "Transactional local storage" },
    ],
    linkGithub: "https://github.com/praveenganthp/memospace",
  },
  {
    id: "autofin-erp",
    title: "AutoFin ERP",
    subtitle: "Enterprise Financial & Procure-to-Pay Platform",
    visibility: "Private enterprise project",
    positioning:
      "Enterprise financial workflow platform involving secure multi-tenant architecture and business-critical operational workflows.",
    tech: ["React 19", "TypeScript", "Zustand", "NestJS", "PostgreSQL (RLS)", "Drizzle ORM", "TOTP 2FA"],
    capabilities: [
      "Multi-tenant data model isolating organizations and companies using PostgreSQL Row-Level Security (RLS) session contexts.",
      "In-house authentication supporting email/password, server-side sessions, TOTP two-factor authentication, and step-up verification.",
      "Fine-grained Role-Based Access Control (RBAC) across company memberships, module access, and approval matrices.",
      "Append-only business audit trails and gapless per-company financial-year document numbering.",
      "Invoice OCR assistance and structured procurement, budget, reimbursement, and payment-run workflows.",
    ],
    architectureSummary:
      "Sanitized overview: React 19 frontend shares pure domain validators with a NestJS modular API backed by PostgreSQL 17 with RLS tenant isolation and an append-only audit layer.",
    architectureNodes: [
      { label: "React 19 SPA", detail: "Shared domain validation" },
      { label: "NestJS API", detail: "Auth, TOTP, RBAC guards" },
      { label: "Workflow Engine", detail: "Approvals, OCR & audit" },
      { label: "PostgreSQL 17", detail: "Row-Level Security (RLS)" },
    ],
    disclaimer:
      "Private enterprise project — repository URLs, internal endpoints, credentials, and business data are intentionally omitted.",
  },
];

export interface CaseStudy {
  id: string;
  project: string;
  company: string;
  ownership:
    | "Individual ownership"
    | "Individual ownership (Frontend)"
    | "Team contribution (Frontend lead)"
    | "Team contribution";
  visibility: string;
  context: string;
  problem: string;
  responsibilities: string[];
  architecture: string;
  architectureNodes: ArchitectureNode[];
  challenges: string;
  decisions: string;
  outcome: string;
  stack: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-autofin",
    project: "AutoFin ERP / Backend",
    company: "Plenome Technologies",
    ownership: "Individual ownership",
    visibility: "Private enterprise project",
    context:
      "Multi-tenant Indian Procure-to-Pay, budget control, reimbursement, and payment-run SaaS designed to replace a localStorage-backed Phase 1 demo.",
    problem:
      "Businesses needed strict tenant/company isolation, multi-role approval chains, GST/TDS/MSME compliance validation, and tamper-evident financial auditability before moving off browser-only state.",
    responsibilities: [
      "Owned end-to-end architecture and implementation across both frontend (ERP) and backend (NestJS + PostgreSQL) repositories.",
      "Designed PostgreSQL RLS tenancy, Drizzle SQL migrations, server-side session auth with TOTP 2FA, approval workflows, and document numbering.",
      "Built modular React 19 screens for procurement, budgets, claims, vendor onboarding, and payment runs.",
    ],
    architecture:
      "React 19 frontend communicates with a modular NestJS REST API. Request context propagates tenant/company identity into PostgreSQL transactions protected by Row-Level Security, alongside an append-only audit service and local OCR/file abstractions.",
    architectureNodes: [
      { label: "React 19", detail: "Typed services layer" },
      { label: "NestJS Modules", detail: "Auth · Org · Workflow · Payables" },
      { label: "AsyncLocalStorage", detail: "Request & tenant context" },
      { label: "PostgreSQL RLS", detail: "Isolated rows & audit trail" },
    ],
    challenges:
      "Keeping business rules (PAN/GSTIN/IFSC checks, role permissions, approval transitions) consistent across frontend instant feedback and authoritative server enforcement without adopting a monorepo immediately.",
    decisions:
      "Kept pure TypeScript domain logic in a shared, synced core folder verified by drift checks in scripts, chose SQL-first Drizzle migrations with PostgreSQL RLS instead of application-only WHERE filters, and pinned dependency versions behind audit checks.",
    outcome:
      "Core platform foundation completed across tenancy, RLS, hash-chained audit trails, auth/2FA, RBAC, workflow core, vendor/employee masters, and attachments. Production customer rollout metrics are not publicly disclosed.",
    stack: ["React 19", "TypeScript", "Zustand", "NestJS", "PostgreSQL 17", "Drizzle ORM", "Zod", "Tesseract.js"],
  },
  {
    id: "cs-ashwin",
    project: "Ashwin AI",
    company: "Plenome Technologies",
    ownership: "Team contribution (Frontend lead)",
    visibility: "Private enterprise project",
    context:
      "Healthcare documentation platform converting doctor-patient conversations into structured clinical notes (SOAP notes and case sheets).",
    problem:
      "Clinicians spend significant consultation time typing notes manually, and long browser-based audio sessions risk failing silently if tabs are hidden or backgrounded during appointments.",
    responsibilities: [
      "Led frontend development across clinical screens, audio capture controls, waveform rendering, and printable case sheets.",
      "Integrated FastAPI AI services and FHIR client utilities in coordination with backend and AI engineers.",
      "Maintained shared Atomic Design UI components across modules.",
    ],
    architecture:
      "React 19 + Redux Toolkit client records consultation audio with wavesurfer.js, calls FastAPI services for speech processing and structured extraction, maps AI responses into editable clinical forms, and outputs hospital-ready PDF/print sheets.",
    architectureNodes: [
      { label: "Audio Capture UI", detail: "wavesurfer.js + resume guard" },
      { label: "FastAPI Services", detail: "Transcription & AI extraction" },
      { label: "Form Mapper", detail: "Diagnosis & SOAP fields" },
      { label: "Print / PDF", detail: "Case sheet renderer" },
    ],
    challenges:
      "Recovering silent recording pipelines after browser tab suspension and preventing fragile mapping when structured AI output merged diagnosis and treatment advice.",
    decisions:
      "Rebuilt the recording pipeline explicitly on resume rather than relying on fragile heuristics, separated AI Diagnosis and Treatment Advice into distinct validated fields, and ensured print views omit duplicate or empty headings.",
    outcome:
      "Delivered active production enhancements across recording reliability, structured clinical documentation mapping, and print formatting. No private clinical metrics are published.",
    stack: ["React 19", "TypeScript", "Redux Toolkit", "Tailwind CSS v4", "MUI", "wavesurfer.js", "FHIR", "FastAPI"],
  },
  {
    id: "cs-transtan",
    project: "Transtan / OTMS",
    company: "Plenome Technologies",
    ownership: "Team contribution",
    visibility: "Private government project",
    context:
      "Organ Transplant Management System built for the Tamil Nadu Government to coordinate hospitals and sensitive transplant workflows across stakeholders.",
    problem:
      "As modules scaled, Context API state caused redundant API requests and inconsistent UI patterns, while handling sensitive patient data demanded strict client-side XSS/CSP hardening.",
    responsibilities: [
      "Engineered production frontend modules for transplant workflow coordination.",
      "Implemented CSP-compliant, XSS-resistant frontend architecture patterns.",
      "Led the frontend migration from Context API to Redux Toolkit and RTK Query.",
    ],
    architecture:
      "React + TypeScript SPA with normalized RTK Query caching, role-gated workflow modules, shared UI components, and Content Security Policy guardrails.",
    architectureNodes: [
      { label: "CSP-Hardened SPA", detail: "XSS-resistant UI patterns" },
      { label: "RTK Query Cache", detail: "Normalized server state" },
      { label: "Workflow Modules", detail: "Hospital coordination" },
    ],
    challenges:
      "Migrating tightly coupled Context API consumers incrementally without disrupting active hospital workflow releases.",
    decisions:
      "Centralized server state and caching inside RTK Query and standardized workflow widgets into reusable components so new modules avoided duplicating API orchestration.",
    outcome:
      "Reduced redundant network calls via RTK Query caching and standardized frontend patterns across transplant modules (exact traffic figures are confidential).",
    stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Tailwind CSS", "MUI", "CSP Security"],
  },
  {
    id: "cs-meity",
    project: "MeitY Startup Hub POC",
    company: "Plenome Technologies",
    ownership: "Team contribution",
    visibility: "Private POC",
    context:
      "Proof-of-concept recreation of the MeitY Startup Hub portal featuring a typed and spoken chat assistant running without a dedicated backend database.",
    problem:
      "Users navigating dense government portal menus struggle to find schemes and information quickly, especially before large semantic embedding models finish downloading in the browser.",
    responsibilities: [
      "Built Next.js 16 App Router pages, navigation architecture, and responsive portal components.",
      "Integrated the browser-based semantic search assistant combining Transformers.js, Fuse.js, and Web Speech API.",
      "Added keyword fallback handling while the embedding model preloads in the background.",
    ],
    architecture:
      "Static-friendly Next.js 16 app preloading all-MiniLM-L6-v2 embeddings in the browser with Fuse.js providing immediate fuzzy fallback, paired with browser Web Speech API for voice input and read-aloud.",
    architectureNodes: [
      { label: "Next.js 16 UI", detail: "App Router & voice controls" },
      { label: "Fuse.js Fallback", detail: "Instant keyword matching" },
      { label: "Transformers.js", detail: "all-MiniLM-L6-v2 in browser" },
      { label: "Prepared Index", detail: "Client-side JSON dataset" },
    ],
    challenges:
      "Preventing cold-start lag when a user asks a question before the client-side embedding model finishes downloading.",
    decisions:
      "Served immediate keyword answers via Fuse.js while preloading the semantic model asynchronously, upgrading subsequent queries transparently.",
    outcome:
      "Delivered a responsive POC demonstrating zero-backend typed and spoken portal search.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Transformers.js", "Fuse.js", "Web Speech API"],
  },
  {
    id: "cs-smms",
    project: "SuryaChain / SMMS",
    company: "Plenome Technologies",
    ownership: "Individual ownership (Frontend)",
    visibility: "Private enterprise MVP",
    context:
      "Smart Meter Management System MVP serving Platform Admin, DISCOM operations, Regulator oversight, and Consumer/Prosumer accounts.",
    problem:
      "Four distinct operational roles needed clean, segregated workflows for smart meter readings, billing cycles, rooftop solar approvals, disputes, and independent bill verification without exposing unauthorized endpoints.",
    responsibilities: [
      "Sole frontend engineer implementing role-scoped routing, dashboards, billing cycle preview/issue flows, QR bill verification, and dispute workflows.",
      "Integrated MVP REST APIs with resilient per-card loading and error states.",
      "Enforced strict client-side schema validation using React Hook Form and Zod.",
    ],
    architecture:
      "Role-aware React 19 portal where login resolves the user's landing route and permitted navigation. Independent cards fetch and fail gracefully without taking down surrounding views.",
    architectureNodes: [
      { label: "Role-Gated Router", detail: "Admin · DISCOM · Regulator · User" },
      { label: "Zod + RHF Forms", detail: "Billing, solar & disputes" },
      { label: "Charts & QR Views", detail: "Recharts & bill verification" },
    ],
    challenges:
      "Aligning UI features accurately with evolving MVP backend capabilities so unavailable actions are clearly hidden rather than failing silently.",
    decisions:
      "Scoped every screen strictly to live API contracts, isolated widget-level fetch failures, and prioritized a mobile-first layout for consumer/prosumer accounts.",
    outcome:
      "Completed role-based MVP frontend covering organizations, consumers, meters, billing cycles, QR verification, solar approvals, and dispute tracking. Internal staging endpoints are intentionally omitted.",
    stack: ["React 19", "TypeScript", "Redux Toolkit", "React Hook Form", "Zod", "Recharts", "MUI", "Tailwind CSS v4"],
  },
];

export interface OpenSourcePR {
  repo: string;
  number: number;
  title: string;
  status: "Merged" | "Open";
  mergedDate?: string;
  verifiedDate: string;
  url: string;
  contribution: string;
}

export const OPEN_SOURCE: OpenSourcePR[] = [
  {
    repo: "vercel/ai",
    number: 23508,
    title: "docs: fix broken links and update language model specification references to v4",
    status: "Merged",
    mergedDate: "2026-10-20",
    verifiedDate: "2026-12-26",
    url: "https://github.com/vercel/ai/pull/23508",
    contribution:
      "Repaired broken documentation links and updated specification references to align with LanguageModelV4 docs.",
  },
  {
    repo: "vercel/ai",
    number: 23510,
    title: "docs: fix typos, grammar, and markdown formatting across documentation",
    status: "Merged",
    mergedDate: "2026-10-20",
    verifiedDate: "2026-12-26",
    url: "https://github.com/vercel/ai/pull/23510",
    contribution:
      "Fixed typos, grammar issues, and markdown formatting inconsistencies across SDK documentation pages.",
  },
  {
    repo: "vercel/ai",
    number: 23512,
    title: "feat(assemblyai): add languageCodes provider option and response metadata",
    status: "Open",
    verifiedDate: "2026-12-26",
    url: "https://github.com/vercel/ai/pull/23512",
    contribution:
      "Proposes adding the AssemblyAI languageCodes provider option alongside typed response metadata support (awaiting maintainer review).",
  },
  {
    repo: "n8n-io/n8n",
    number: 42060,
    title: "fix(editor): Preserve resolvable decorations during IME composition and non-overlapping edits",
    status: "Open",
    verifiedDate: "2026-12-26",
    url: "https://github.com/n8n-io/n8n/pull/42060",
    contribution:
      "Fixes loss of resolvable expression decorations in the workflow editor during IME text composition and non-overlapping edits (awaiting review).",
  },
];

export interface SkillGroup {
  category: string;
  tier: "Primary" | "Production" | "Supporting";
  items: string[];
  usedIn: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: "Core Frontend",
    tier: "Primary",
    items: ["React", "JavaScript", "TypeScript", "Next.js", "HTML", "CSS"],
    usedIn: ["AutoFin ERP", "Ashwin AI", "Transtan / OTMS", "SecureScan", "CipherChat"],
  },
  {
    category: "Backend",
    tier: "Production",
    items: ["Node.js", "Express.js", "NestJS", "Fastify", "FastAPI", "REST APIs"],
    usedIn: ["AutoFin Backend", "CipherChat", "SecureScan", "MeetMind"],
  },
  {
    category: "State Management and UI",
    tier: "Primary",
    items: ["Redux Toolkit", "RTK Query", "Zustand", "Context API", "Tailwind CSS", "Material UI"],
    usedIn: ["Transtan / OTMS", "Ashwin AI", "AutoFin ERP", "MemoSpace", "DailyThings"],
  },
  {
    category: "Databases",
    tier: "Production",
    items: ["PostgreSQL", "MongoDB", "SQLite", "Redis"],
    usedIn: ["AutoFin ERP (RLS)", "SecureScan", "CipherChat", "MemoSpace"],
  },
  {
    category: "Applied AI",
    tier: "Supporting",
    items: ["Vercel AI SDK", "Faster-Whisper", "whisper.cpp", "Ollama", "LLM integration"],
    usedIn: ["Ashwin AI", "MeetMind", "Nova Call Assist", "MeitY POC", "vercel/ai PRs"],
  },
  {
    category: "Engineering and Security",
    tier: "Production",
    items: ["Docker", "Git", "Playwright", "OWASP ZAP", "Semgrep", "Web Crypto API", "JWT", "RBAC"],
    usedIn: ["SecureScan", "CipherChat", "AutoFin ERP", "Transtan / OTMS"],
  },
  {
    category: "Additional Platforms",
    tier: "Supporting",
    items: ["Electron", "Tauri", "Kotlin", "Jetpack Compose", "Android NDK"],
    usedIn: ["MemoSpace", "MeetMind", "Nova Call Assist"],
  },
];

export interface AdditionalProject {
  id: string;
  title: string;
  label: string;
  description: string;
  tech: string[];
  details: string[];
  linkGithub?: string;
  linkLive?: string;
}

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: "nova-call-assist",
    title: "Nova Call Assist",
    label: "Public · Native Android",
    description:
      "Offline Android voice calling assistant built around on-device speech recognition and deterministic contact matching with no cloud speech API dependency.",
    tech: ["Kotlin", "Jetpack Compose", "Android NDK", "C++", "whisper.cpp"],
    details: [
      "Integrates whisper.cpp natively via Android NDK (ARM NEON / OpenMP) for on-device recognition, including Indian-English contact names.",
      "Uses RMS audio-energy wake-word gating and multi-tier Levenshtein contact resolution to handle ambiguous matches.",
    ],
    linkGithub: "https://github.com/praveenganthp/nova-call-assist",
  },
  {
    id: "dailythings",
    title: "DailyThings",
    label: "Public · Web PWA",
    description:
      "Local-first daily task planner packaged as an installable offline PWA focusing on responsive interaction, daily rollover, and clean client state.",
    tech: ["React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "PWA"],
    details: [
      "Offline persistence via Zustand with automated midnight rollover, carry-forward tasks, and JSON backup/restore.",
      "Includes input sanitization primitives and keyboard-friendly drag-and-drop prioritization.",
    ],
    linkGithub: "https://github.com/praveenganthp/dailythings",
    linkLive: "https://daily-things.netlify.app/",
  },
  {
    id: "ashwin-ai-add",
    title: "Ashwin AI",
    label: "Private professional project",
    description:
      "Clinical documentation workflow translating doctor-patient voice conversations into structured medical notes and printable hospital PDF case sheets.",
    tech: ["React 19", "TypeScript", "Redux Toolkit", "wavesurfer.js", "FastAPI", "PDF"],
    details: [
      "Voice input and speech-processing pipeline paired with structured editable Diagnosis, Treatment Advice, and SOAP fields.",
      "No private endpoints or sensitive patient information are published.",
    ],
  },
  {
    id: "meetmind",
    title: "MeetMind",
    label: "Local-only · In development",
    description:
      "Local-first meeting intelligence desktop companion capturing system audio for offline transcription and structured minutes extraction.",
    tech: ["Tauri 2", "React", "FastAPI", "Faster-Whisper", "Ollama", "SQLite"],
    details: [
      "Uses PipeWire/PulseAudio monitor capture, Faster-Whisper INT8 transcription, and schema-validated local Ollama summarization.",
      "Not publicly released — currently developed and tested locally.",
    ],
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
    description: "Intensive full-time training covering MongoDB, Express.js, React, and Node.js.",
  },
  {
    title: "WCAG 2.2 — UI/UX Accessibility & Usability",
    issuer: "Online Certification",
    duration: "2023",
    description: "Web accessibility standards and inclusive usability practices.",
  },
];

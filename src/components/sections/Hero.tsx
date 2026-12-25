import { useRef, useState } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import {
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOwasp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import portraitImg from "../../assets/portrait-hero.webp";
import { PROFILE } from "../../constants/data";
import { useOrbitScrollAnimation } from "../../hooks/useOrbitScrollAnimation";

const INNER_ORBIT = [
  { name: "React", icon: SiReact, color: "#0ea5e9", angle: 0 },
  { name: "TypeScript", icon: SiTypescript, color: "#2563eb", angle: 90 },
  { name: "Node.js", icon: SiNodedotjs, color: "#16a34a", angle: 180 },
  { name: "Python", icon: SiPython, color: "#3b82f6", angle: 270 },
];

const OUTER_ORBIT = [
  { name: "Next.js", icon: SiNextdotjs, color: "#0f172a", angle: 0 },
  { name: "NestJS", icon: SiNestjs, color: "#dc2626", angle: 36 },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#2563eb", angle: 72 },
  { name: "Redux Toolkit", icon: SiRedux, color: "#7c3aed", angle: 108 },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#0891b2", angle: 144 },
  { name: "FastAPI", icon: SiFastapi, color: "#0d9488", angle: 180 },
  { name: "Ollama", icon: SiOllama, color: "#111827", angle: 216 },
  { name: "OWASP", icon: SiOwasp, color: "#1e293b", angle: 252 },
  { name: "Docker", icon: SiDocker, color: "#0284c7", angle: 288 },
  { name: "Flutter", icon: SiFlutter, color: "#0369a1", angle: 324 },
];

const TECH_NOTES: Record<string, string> = {
  React: "Core frontend framework across enterprise platforms & personal apps",
  TypeScript: "Primary language for strict end-to-end application safety",
  "Node.js": "Production APIs, WebSockets, and full-stack tooling",
  Python: "FastAPI services, security scanners, and applied AI pipelines",
  "Next.js": "App Router portals (CipherChat, MeitY POC)",
  NestJS: "Modular multi-tenant backend (AutoFin ERP)",
  PostgreSQL: "RLS multi-tenancy, relational modeling & Prisma/Drizzle",
  "Redux Toolkit": "Enterprise state & RTK Query caching (Transtan, Ashwin AI)",
  "Tailwind CSS": "Responsive design systems across modern web apps",
  FastAPI: "Async Python APIs (SecureScan, MeetMind, Ashwin AI)",
  Ollama: "Local LLM structured extraction (MeetMind)",
  OWASP: "ASVS 5.0 / WSTG v4.2 mapping & ZAP integration (SecureScan)",
  Docker: "Containerized security scanning & service orchestration",
  Flutter: "Cross-platform mobile apps (Local Tutor LT)",
};

export const Hero = () => {
  const orbitRef = useRef<HTMLDivElement>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  useOrbitScrollAnimation(orbitRef);

  const rInner = 192;
  const rOuter = 256;

  const renderOrbitItem = (
    item: (typeof INNER_ORBIT)[number],
    radius: number,
    isSelected: boolean
  ) => {
    const rad = (item.angle * Math.PI) / 180;
    const x = Math.round(radius * Math.cos(rad));
    const y = Math.round(radius * Math.sin(rad));
    const Icon = item.icon;

    return (
      <button
        key={item.name}
        type="button"
        onClick={() => setSelectedTech((prev) => (prev === item.name ? null : item.name))}
        aria-label={`${item.name}: ${TECH_NOTES[item.name] || ""}`}
        aria-pressed={isSelected}
        title={item.name}
        style={{
          position: "absolute",
          left: `calc(50% + ${x}px)`,
          top: `calc(50% + ${y}px)`,
          transform: "translate(-50%, -50%)",
          width: "38px",
          height: "38px",
          borderRadius: "50%",
          border: isSelected ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
          background: "var(--color-icon-badge)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          pointerEvents: "auto",
          boxShadow: "var(--shadow-sm)",
          padding: 0,
        }}
      >
        <Icon size={18} color={item.color} aria-hidden="true" />
      </button>
    );
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      style={{
        minHeight: "min(92vh, 860px)",
        paddingTop: "100px",
        paddingBottom: "56px",
        display: "flex",
        alignItems: "center",
        background: "var(--color-background)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="container-shell hero-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.95fr)",
          gap: "3rem",
          alignItems: "center",
        }}
      >
        {/* Left: Immediate, crisp identity & CTAs (zero delay animations) */}
        <div>
          <p
            className="section-label"
            style={{
              padding: "0.3rem 0.75rem",
              borderRadius: "999px",
              background: "var(--color-accent-soft)",
              border: "1px solid rgba(96, 165, 250, 0.3)",
              marginBottom: "1.1rem",
            }}
          >
            {PROFILE.experienceLabel}
          </p>

          <h1
            style={{
              fontSize: "clamp(2.25rem, 4.4vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "var(--color-foreground)",
            }}
          >
            {PROFILE.role}
          </h1>

          <p
            style={{
              marginTop: "0.9rem",
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(0.85rem, 1.3vw, 0.98rem)",
              fontWeight: 500,
              color: "var(--color-accent)",
              letterSpacing: "-0.01em",
            }}
          >
            {PROFILE.stackLine}
          </p>

          <p
            style={{
              marginTop: "1.1rem",
              maxWidth: "36rem",
              fontSize: "1.06rem",
              lineHeight: 1.65,
              color: "var(--color-foreground-muted)",
            }}
          >
            {PROFILE.intro}
          </p>

          {/* Primary CTAs */}
          <div
            style={{
              marginTop: "1.75rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Praveenganth_V_Full_Stack_Resume.pdf"
              className="btn-secondary"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Secondary direct recruiter links */}
          <div
            style={{
              marginTop: "1.15rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "1rem",
              fontSize: "0.875rem",
            }}
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "var(--color-foreground-muted)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              <FaGithub size={16} aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "var(--color-foreground-muted)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              <FaLinkedinIn size={15} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "var(--color-foreground-muted)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              <Mail size={15} aria-hidden="true" />
              Contact Me
            </a>
          </div>

          {/* Interactive orbit selection readout (polite live region) */}
          <div
            aria-live="polite"
            style={{
              marginTop: "1.25rem",
              minHeight: "1.6rem",
              fontSize: "0.82rem",
              color: "var(--color-muted)",
            }}
          >
            {selectedTech ? (
              <span>
                <strong style={{ color: "var(--color-foreground)" }}>{selectedTech}:</strong>{" "}
                {TECH_NOTES[selectedTech]}
              </span>
            ) : (
              <span>
                Based in {PROFILE.location}
                <span className="hidden lg:inline"> · Select any orbit icon for usage context.</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Restrained orbit + crisp WebP portrait */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            ref={orbitRef}
            className="hero-orbit-shell"
            style={{
              position: "relative",
              width: "540px",
              height: "540px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Ring strokes */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: `${rInner * 2}px`,
                height: `${rInner * 2}px`,
                borderRadius: "50%",
                border: "1px dashed var(--color-border)",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: `${rOuter * 2}px`,
                height: `${rOuter * 2}px`,
                borderRadius: "50%",
                border: "1px solid var(--color-border-soft)",
              }}
            />

            {/* Subtle soft ambient glow behind portrait */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background: "radial-gradient(circle, var(--color-accent-soft) 0%, transparent 72%)",
                pointerEvents: "none",
              }}
            />

            {/* Inner orbit behind portrait */}
            <div
              className="gsap-orbit-rotate-inner orbit-rings-layer"
              style={{
                position: "absolute",
                width: `${rInner * 2}px`,
                height: `${rInner * 2}px`,
                zIndex: 2,
                pointerEvents: "none",
              }}
            >
              {INNER_ORBIT.map((item) =>
                renderOrbitItem(item, rInner, selectedTech === item.name)
              )}
            </div>

            {/* Outer orbit around portrait perimeter */}
            <div
              className="gsap-orbit-rotate-outer orbit-rings-layer"
              style={{
                position: "absolute",
                width: `${rOuter * 2}px`,
                height: `${rOuter * 2}px`,
                zIndex: 4,
                pointerEvents: "none",
              }}
            >
              {OUTER_ORBIT.map((item) =>
                renderOrbitItem(item, rOuter, selectedTech === item.name)
              )}
            </div>

            {/* Portrait */}
            <div
              style={{
                position: "relative",
                zIndex: 3,
                width: "306px",
                height: "306px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid var(--color-border)",
                background: "var(--color-surface-2)",
                pointerEvents: "none",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <img
                src={portraitImg}
                alt="Portrait of Praveenganth V, Full Stack Developer"
                width={560}
                height={585}
                fetchPriority="high"
                decoding="async"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-layout {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .hero-orbit-shell {
            width: 340px !important;
            height: 340px !important;
          }
          .orbit-rings-layer {
            display: none !important;
          }
          .hero-orbit-shell > div[aria-hidden="true"] {
            display: none !important;
          }
          .hero-orbit-shell > div:last-child {
            width: 260px !important;
            height: 272px !important;
          }
        }
        @media (max-width: 430px) {
          .hero-orbit-shell {
            width: 260px !important;
            height: 260px !important;
          }
          .hero-orbit-shell > div:last-child {
            width: 230px !important;
            height: 240px !important;
          }
        }
      `}</style>
    </section>
  );
};

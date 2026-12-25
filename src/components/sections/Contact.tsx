import { Download, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { PROFILE } from "../../constants/data";

export const Contact = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: "var(--color-background)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <div
          className="contact-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.85fr)",
            gap: "2.5rem",
            alignItems: "stretch",
          }}
        >
          <div>
            <span className="section-label">Contact</span>
            <h2
              id="contact-heading"
              style={{
                fontSize: "clamp(1.85rem, 3.4vw, 2.6rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: "0.45rem 0 0.8rem",
                lineHeight: 1.15,
              }}
            >
              Let's talk about engineering roles
            </h2>
            <p style={{ color: "var(--color-foreground-muted)", fontSize: "1rem", maxWidth: "36rem", lineHeight: 1.65, margin: "0 0 1.75rem" }}>
              {PROFILE.availability}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2rem" }}>
              <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                <Mail size={16} aria-hidden="true" />
                Email Me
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

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.92rem" }}>
              <a
                href={`mailto:${PROFILE.email}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem", color: "var(--color-foreground-muted)", textDecoration: "none" }}
              >
                <Mail size={16} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem", color: "var(--color-foreground-muted)", textDecoration: "none" }}
              >
                <Phone size={16} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                {PROFILE.phone}
              </a>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem", color: "var(--color-muted)" }}>
                <MapPin size={16} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <aside
            className="card-surface"
            style={{
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "1.1rem",
            }}
          >
            <div>
              <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-foreground)" }}>
                {PROFILE.name}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--color-accent)", fontWeight: 600, marginTop: "0.15rem" }}>
                {PROFILE.role} · {PROFILE.experienceExact}
              </div>
            </div>

            <p style={{ fontSize: "0.87rem", color: "var(--color-muted)", margin: 0, lineHeight: 1.55 }}>
              Core focus: React, TypeScript, Node.js, FastAPI, PostgreSQL, and maintainable full-stack delivery.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: "0.55rem 1rem", fontSize: "0.85rem" }}
              >
                <FaLinkedinIn size={15} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: "0.55rem 1rem", fontSize: "0.85rem" }}
              >
                <FaGithub size={15} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

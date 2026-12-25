import { PROFILE } from "../../constants/data";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-soft)",
        padding: "2.25rem 0",
      }}
    >
      <div
        className="container-shell"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--color-foreground)" }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: "0.82rem", color: "var(--color-muted)" }}>
            {PROFILE.role} · {PROFILE.stackLine}
          </div>
        </div>

        <nav aria-label="Footer navigation" style={{ display: "flex", flexWrap: "wrap", gap: "1.1rem", fontSize: "0.85rem" }}>
          {[
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Case Studies", href: "#case-studies" },
            { label: "Open Source", href: "#opensource" },
            { label: "Skills", href: "#skills" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{ color: "var(--color-muted)", textDecoration: "none", fontWeight: 500 }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-muted)",
              textDecoration: "none",
            }}
          >
            <FaGithub size={16} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-muted)",
              textDecoration: "none",
            }}
          >
            <FaLinkedinIn size={15} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-muted)",
              textDecoration: "none",
            }}
          >
            <Mail size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className="container-shell"
        style={{
          marginTop: "1.25rem",
          paddingTop: "1rem",
          borderTop: "1px solid var(--color-border-soft)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.5rem",
          fontSize: "0.78rem",
          color: "var(--color-muted)",
        }}
      >
        <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Vite.</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
};

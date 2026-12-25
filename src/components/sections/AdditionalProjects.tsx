import { ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ADDITIONAL_PROJECTS } from "../../constants/data";

export const AdditionalProjects = () => {
  return (
    <section
      id="additional-projects"
      aria-labelledby="additional-projects-heading"
      style={{
        background: "var(--color-background)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.25rem", maxWidth: "46rem" }}>
          <span className="section-label">Additional Engineering Work</span>
          <h2
            id="additional-projects-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Additional Projects
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.96rem", margin: 0 }}>
            Supporting native mobile, offline PWA, healthcare documentation, and local-first desktop AI explorations.
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {ADDITIONAL_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="card-surface"
              style={{
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
                height: "100%",
              }}
            >
              <div>
                <div style={{ fontSize: "0.7rem", fontWeight: 600, fontFamily: "var(--font-mono)", color: "var(--color-accent)", marginBottom: "0.3rem" }}>
                  {project.label}
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, margin: 0 }}>
                  {project.title}
                </h3>
              </div>

              <p style={{ fontSize: "0.89rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.58 }}>
                {project.description}
              </p>

              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                {project.details.map((d) => (
                  <li key={d} style={{ display: "flex", gap: "0.5rem", fontSize: "0.83rem", color: "var(--color-muted)", lineHeight: 1.48 }}>
                    <span aria-hidden="true" style={{ color: "var(--color-accent-2)" }}>▪</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "auto" }}>
                {project.tech.map((t) => (
                  <span key={t} className="tech-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", paddingTop: "0.75rem", borderTop: "1px solid var(--color-border-soft)" }}>
                {project.linkGithub ? (
                  <a
                    href={project.linkGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "0.45rem 0.9rem", fontSize: "0.8rem" }}
                  >
                    <FaGithub size={14} aria-hidden="true" />
                    GitHub
                  </a>
                ) : (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--color-muted)",
                    }}
                  >
                    <Lock size={12} aria-hidden="true" />
                    {project.label.includes("Local-only") ? "Not publicly released" : "Private repository"}
                  </span>
                )}

                {project.linkLive && (
                  <a
                    href={project.linkLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: "0.45rem 0.9rem", fontSize: "0.8rem" }}
                  >
                    Live
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

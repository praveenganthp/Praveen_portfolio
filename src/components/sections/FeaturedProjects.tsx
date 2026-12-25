import { ExternalLink, Info, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FEATURED_PROJECTS } from "../../constants/data";
import { ArchitectureFlow } from "../ui/ArchitectureFlow";

export const FeaturedProjects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        background: "var(--color-background)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.5rem", maxWidth: "46rem" }}>
          <span className="section-label">Featured Engineering Work</span>
          <h2
            id="projects-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Featured Projects
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.98rem", margin: 0 }}>
            Four primary projects spanning automated security assessment, client-side encrypted messaging, local-first desktop engineering, and multi-tenant enterprise SaaS.
          </p>
        </header>

        <div
          className="featured-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1.5rem",
          }}
        >
          {FEATURED_PROJECTS.map((project) => {
            const isPrivate = project.visibility === "Private enterprise project";
            return (
              <article
                key={project.id}
                className="card-surface"
                style={{
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  height: "100%",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                  <div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, margin: 0 }}>
                      {project.title}
                    </h3>
                    <p style={{ fontSize: "0.84rem", color: "var(--color-accent)", fontWeight: 600, margin: "0.2rem 0 0" }}>
                      {project.subtitle}
                    </p>
                  </div>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      padding: "0.26rem 0.65rem",
                      borderRadius: "999px",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                      background: isPrivate ? "var(--color-warning-soft)" : "var(--color-success-soft)",
                      color: isPrivate ? "var(--color-warning)" : "var(--color-success)",
                    }}
                  >
                    {isPrivate && <Lock size={11} aria-hidden="true" />}
                    {project.visibility}
                  </span>
                </div>

                <p style={{ fontSize: "0.93rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.6 }}>
                  {project.positioning}
                </p>

                <div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--color-muted)",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Architecture
                  </div>
                  <ArchitectureFlow
                    nodes={project.architectureNodes}
                    label={`${project.title} architecture flow`}
                  />
                  <p style={{ fontSize: "0.8rem", color: "var(--color-muted)", margin: "0.5rem 0 0", lineHeight: 1.5 }}>
                    {project.architectureSummary}
                  </p>
                </div>

                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                  }}
                >
                  {project.capabilities.map((cap) => (
                    <li
                      key={cap}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.55rem",
                        fontSize: "0.86rem",
                        color: "var(--color-foreground-muted)",
                        lineHeight: 1.5,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: "var(--color-accent-2)",
                          marginTop: "0.52rem",
                          flexShrink: 0,
                        }}
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {project.disclaimer && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      padding: "0.65rem 0.8rem",
                      borderRadius: "8px",
                      background: "var(--color-surface-2)",
                      border: "1px solid var(--color-border-soft)",
                      fontSize: "0.78rem",
                      color: "var(--color-muted)",
                      lineHeight: 1.45,
                    }}
                  >
                    <Info size={14} aria-hidden="true" style={{ color: "var(--color-warning)", marginTop: "2px", flexShrink: 0 }} />
                    <span>{project.disclaimer}</span>
                  </div>
                )}

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "auto" }}>
                  {project.tech.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.65rem",
                    paddingTop: "0.85rem",
                    borderTop: "1px solid var(--color-border-soft)",
                  }}
                >
                  {project.linkGithub ? (
                    <a
                      href={project.linkGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: "0.5rem 1rem", fontSize: "0.82rem" }}
                    >
                      <FaGithub size={15} aria-hidden="true" />
                      Source Repository
                    </a>
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        padding: "0.5rem 0.9rem",
                        borderRadius: "8px",
                        background: "var(--color-surface-2)",
                        border: "1px solid var(--color-border)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--color-muted)",
                      }}
                    >
                      <Lock size={13} aria-hidden="true" />
                      Repository Private
                    </span>
                  )}

                  {project.linkLive && (
                    <a
                      href={project.linkLive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ padding: "0.5rem 1rem", fontSize: "0.82rem" }}
                    >
                      Live Demo
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .featured-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCE, PROFILE } from "../../constants/data";

export const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-soft)",
        borderBottom: "1px solid var(--color-border-soft)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.5rem", maxWidth: "46rem" }}>
          <span className="section-label">Professional Experience</span>
          <h2
            id="experience-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Engineering Experience
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.98rem", margin: 0 }}>
            {PROFILE.summary}
          </p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {EXPERIENCE.map((exp) => (
            <article
              key={exp.id}
              className="card-surface"
              style={{
                padding: "1.75rem 1.85rem",
                background: "var(--color-background)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                  marginBottom: "0.85rem",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0 }}>
                    {exp.role}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginTop: "0.3rem",
                      fontSize: "0.88rem",
                      color: "var(--color-foreground-muted)",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 600 }}>
                      <Briefcase size={14} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                      {exp.company}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--color-muted)" }}>
                      <MapPin size={13} aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "0.28rem 0.7rem",
                      borderRadius: "999px",
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                      background: "var(--color-accent-soft)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {exp.duration}
                  </span>
                  <div style={{ fontSize: "0.74rem", color: "var(--color-muted)", marginTop: "0.3rem" }}>
                    {exp.scope}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: "0.94rem", color: "var(--color-foreground-muted)", margin: "0 0 1rem", lineHeight: 1.6 }}>
                {exp.description}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  margin: "0 0 1.25rem",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                }}
              >
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.65rem",
                      fontSize: "0.9rem",
                      lineHeight: 1.58,
                      color: "var(--color-foreground-muted)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "var(--color-accent)",
                        marginTop: "0.55rem",
                        flexShrink: 0,
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {exp.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../../constants/data";

export const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-soft)",
        borderBottom: "1px solid var(--color-border-soft)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.25rem", maxWidth: "46rem" }}>
          <span className="section-label">Credentials</span>
          <h2
            id="education-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0",
            }}
          >
            Education &amp; Certifications
          </h2>
        </header>

        <div
          className="edu-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1.5rem",
          }}
        >
          <article className="card-surface" style={{ padding: "1.6rem", background: "var(--color-background)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <GraduationCap size={20} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>Education</h3>
            </div>
            {EDUCATION.map((edu) => (
              <div key={edu.degree}>
                <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--color-foreground)" }}>
                  {edu.degree}
                </div>
                <div style={{ fontSize: "0.9rem", color: "var(--color-foreground-muted)", marginTop: "0.2rem" }}>
                  {edu.institution}
                </div>
                <div style={{ fontSize: "0.82rem", fontFamily: "var(--font-mono)", color: "var(--color-muted)", marginTop: "0.35rem" }}>
                  {edu.duration} · {edu.score}
                </div>
              </div>
            ))}
          </article>

          <article className="card-surface" style={{ padding: "1.6rem", background: "var(--color-background)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <Award size={20} aria-hidden="true" style={{ color: "var(--color-accent-2)" }} />
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>Certifications</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title}>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--color-foreground)" }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: "0.82rem", fontFamily: "var(--font-mono)", color: "var(--color-muted)", marginTop: "0.15rem" }}>
                    {cert.issuer} · {cert.duration}
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--color-foreground-muted)", margin: "0.25rem 0 0", lineHeight: 1.48 }}>
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .edu-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

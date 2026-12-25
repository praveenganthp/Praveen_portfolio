import { useState } from "react";
import { ChevronDown, Lock } from "lucide-react";
import { CASE_STUDIES } from "../../constants/data";
import { ArchitectureFlow } from "../ui/ArchitectureFlow";

export const CaseStudies = () => {
  const [openId, setOpenId] = useState<string>(CASE_STUDIES[0].id);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-soft)",
        borderBottom: "1px solid var(--color-border-soft)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.5rem", maxWidth: "46rem" }}>
          <span className="section-label">Enterprise &amp; Government Work</span>
          <h2
            id="case-studies-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Enterprise Case Studies
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.98rem", margin: 0 }}>
            Sanitized architectural breakdowns showing context, problem framing, ownership scope, trade-offs, and verified outcomes. Private endpoints, credentials, and business data are excluded.
          </p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {CASE_STUDIES.map((cs) => {
            const isOpen = openId === cs.id;
            const panelId = `${cs.id}-panel`;
            const headerId = `${cs.id}-header`;

            return (
              <article
                key={cs.id}
                style={{
                  borderRadius: "16px",
                  border: isOpen ? "1px solid rgba(96, 165, 250, 0.5)" : "1px solid var(--color-border)",
                  background: "var(--color-background)",
                  overflow: "hidden",
                  transition: "border-color 0.2s ease",
                }}
              >
                <h3 style={{ margin: 0 }}>
                  <button
                    id={headerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((prev) => (prev === cs.id ? "" : cs.id))}
                    style={{
                      width: "100%",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "1.25rem 1.5rem",
                      background: "transparent",
                      border: "none",
                      color: "var(--color-foreground)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 700 }}>{cs.project}</div>
                      <div style={{ fontSize: "0.82rem", color: "var(--color-muted)", marginTop: "0.18rem" }}>
                        {cs.company} · {cs.ownership}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          padding: "0.24rem 0.65rem",
                          borderRadius: "999px",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          fontFamily: "var(--font-mono)",
                          background: "var(--color-warning-soft)",
                          color: "var(--color-warning)",
                        }}
                      >
                        <Lock size={11} aria-hidden="true" />
                        {cs.visibility}
                      </span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        style={{
                          color: "var(--color-muted)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </div>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    style={{
                      padding: "0 1.5rem 1.65rem",
                      borderTop: "1px solid var(--color-border-soft)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.1rem",
                    }}
                  >
                    <div
                      className="cs-two-col"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "1rem",
                        paddingTop: "1.15rem",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent)", marginBottom: "0.3rem" }}>
                          1. Context
                        </div>
                        <p style={{ fontSize: "0.89rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.58 }}>
                          {cs.context}
                        </p>
                      </div>
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent)", marginBottom: "0.3rem" }}>
                          2. Problem Solved
                        </div>
                        <p style={{ fontSize: "0.89rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.58 }}>
                          {cs.problem}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent)", marginBottom: "0.35rem" }}>
                        3. My Responsibilities ({cs.ownership})
                      </div>
                      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        {cs.responsibilities.map((r) => (
                          <li key={r} style={{ fontSize: "0.88rem", color: "var(--color-foreground-muted)", display: "flex", gap: "0.5rem", lineHeight: 1.5 }}>
                            <span aria-hidden="true" style={{ color: "var(--color-accent)" }}>▪</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent)", marginBottom: "0.45rem" }}>
                        4. Technical Architecture (Sanitized)
                      </div>
                      <ArchitectureFlow nodes={cs.architectureNodes} label={`${cs.project} architecture`} />
                      <p style={{ fontSize: "0.84rem", color: "var(--color-muted)", margin: "0.45rem 0 0", lineHeight: 1.5 }}>
                        {cs.architecture}
                      </p>
                    </div>

                    <div
                      className="cs-two-col"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "1rem",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent-2)", marginBottom: "0.3rem" }}>
                          5. Engineering Challenges
                        </div>
                        <p style={{ fontSize: "0.88rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.55 }}>
                          {cs.challenges}
                        </p>
                      </div>
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-accent-2)", marginBottom: "0.3rem" }}>
                          6. Technical Decisions
                        </div>
                        <p style={{ fontSize: "0.88rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.55 }}>
                          {cs.decisions}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: "0.8rem 1rem",
                        borderRadius: "10px",
                        background: "var(--color-surface)",
                        border: "1px solid var(--color-border-soft)",
                      }}
                    >
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-success)", marginBottom: "0.25rem" }}>
                        7. Outcome
                      </div>
                      <p style={{ fontSize: "0.88rem", color: "var(--color-foreground-muted)", margin: 0, lineHeight: 1.55 }}>
                        {cs.outcome}
                      </p>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {cs.stack.map((s) => (
                        <span key={s} className="tech-chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cs-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

import { SKILLS } from "../../constants/data";

const TIER_STYLES = {
  Primary: { bg: "var(--color-accent-soft)", color: "var(--color-accent)" },
  Production: { bg: "var(--color-accent-2-soft)", color: "var(--color-accent-2)" },
  Supporting: { bg: "var(--color-surface-2)", color: "var(--color-muted)" },
} as const;

export const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-soft)",
        borderBottom: "1px solid var(--color-border-soft)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.5rem", maxWidth: "46rem" }}>
          <span className="section-label">Technical Skills</span>
          <h2
            id="skills-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Technical Stack &amp; Depth
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.96rem", margin: 0 }}>
            Grouped by focus rather than arbitrary percentage bars — React and TypeScript are my strongest daily foundations, supported by backend, security, desktop, mobile, and applied AI engineering.
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {SKILLS.map((group) => {
            const tierStyle = TIER_STYLES[group.tier];
            return (
              <article
                key={group.category}
                className="card-surface"
                style={{
                  padding: "1.5rem",
                  background: "var(--color-background)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.95rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <h3 style={{ fontSize: "0.98rem", fontWeight: 700, margin: 0 }}>
                    {group.category}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-mono)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "999px",
                      background: tierStyle.bg,
                      color: tierStyle.color,
                    }}
                  >
                    {group.tier}
                  </span>
                </div>

                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                  }}
                >
                  {group.items.map((item) => (
                    <li key={item} className="tech-chip">
                      {item}
                    </li>
                  ))}
                </ul>

                <p style={{ fontSize: "0.78rem", color: "var(--color-muted)", margin: "auto 0 0", lineHeight: 1.45 }}>
                  <strong style={{ color: "var(--color-foreground-muted)" }}>Used in:</strong>{" "}
                  {group.usedIn.join(" · ")}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

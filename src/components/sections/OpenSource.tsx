import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { OPEN_SOURCE } from "../../constants/data";

export const OpenSource = () => {
  return (
    <section
      id="opensource"
      aria-labelledby="opensource-heading"
      style={{
        background: "var(--color-background)",
        padding: "88px 0",
      }}
    >
      <div className="container-shell">
        <header style={{ marginBottom: "2.5rem", maxWidth: "46rem" }}>
          <span className="section-label">Open Source Collaboration</span>
          <h2
            id="opensource-heading"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0.45rem 0 0.65rem",
            }}
          >
            Open-Source Contributions
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "0.96rem", margin: 0 }}>
            Upstream pull requests to widely used developer tools. Merged and open contributions are distinguished explicitly (status last verified via GitHub API on 2026-12-26).
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {OPEN_SOURCE.map((pr) => {
            const isMerged = pr.status === "Merged";
            return (
              <article
                key={`${pr.repo}-${pr.number}`}
                className="card-surface"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 700, color: "var(--color-foreground)" }}>
                    {pr.repo}{" "}
                    <span style={{ color: "var(--color-muted)", fontWeight: 500 }}>#{pr.number}</span>
                  </span>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      padding: "0.24rem 0.65rem",
                      borderRadius: "999px",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      background: isMerged ? "var(--color-success-soft)" : "var(--color-accent-soft)",
                      color: isMerged ? "var(--color-success)" : "var(--color-accent)",
                    }}
                  >
                    {isMerged ? <GitMerge size={12} aria-hidden="true" /> : <GitPullRequest size={12} aria-hidden="true" />}
                    {pr.status}
                  </span>
                </div>

                <h3 style={{ fontSize: "0.96rem", fontWeight: 600, lineHeight: 1.4, margin: "0 0 0.5rem" }}>
                  {pr.title}
                </h3>

                <p style={{ fontSize: "0.86rem", color: "var(--color-foreground-muted)", lineHeight: 1.55, margin: "0 0 1.1rem", flex: 1 }}>
                  {pr.contribution}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.5rem",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid var(--color-border-soft)",
                    fontSize: "0.78rem",
                  }}
                >
                  <span style={{ color: "var(--color-muted)" }}>
                    {pr.mergedDate ? `Merged ${pr.mergedDate}` : `Open · checked ${pr.verifiedDate}`}
                  </span>
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      fontWeight: 600,
                      color: "var(--color-accent)",
                      textDecoration: "none",
                    }}
                  >
                    View PR
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

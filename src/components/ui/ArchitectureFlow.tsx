import type { ArchitectureNode } from "../../constants/data";
import { ArrowRight } from "lucide-react";

interface ArchitectureFlowProps {
  nodes: ArchitectureNode[];
  label: string;
}

/**
 * Compact, accessible, sanitized architecture flow diagram rendered with
 * semantic HTML + CSS so it scales cleanly across mobile and desktop viewports
 * with full contrast in both dark and light themes.
 */
export const ArchitectureFlow = ({ nodes, label }: ArchitectureFlowProps) => {
  return (
    <div
      role="group"
      aria-label={label}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "stretch",
        gap: "0.5rem",
        padding: "0.9rem",
        borderRadius: "12px",
        background: "var(--color-surface-2)",
        border: "1px solid var(--color-border-soft)",
      }}
    >
      {nodes.map((node, index) => (
        <div
          key={node.label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flex: "1 1 130px",
            minWidth: "120px",
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "0.55rem 0.7rem",
              borderRadius: "8px",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              minHeight: "54px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--color-foreground)",
                lineHeight: 1.25,
              }}
            >
              {node.label}
            </div>
            {node.detail && (
              <div
                style={{
                  fontSize: "0.68rem",
                  color: "var(--color-muted)",
                  lineHeight: 1.3,
                  marginTop: "2px",
                }}
              >
                {node.detail}
              </div>
            )}
          </div>
          {index < nodes.length - 1 && (
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="arch-arrow"
              style={{ color: "var(--color-accent)", flexShrink: 0 }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

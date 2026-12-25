import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { PROFILE } from "../../constants/data";

export const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Main Footer Card */}
      <footer
        ref={footerRef}
        style={{
          position: "relative",
          zIndex: 2,
          background: "#0E0C12",
          borderTop: "1px solid rgba(243, 166, 35, 0.6)",
          // boxShadow: '0 -12px 35px rgba(243, 166, 35, 0.35), 0 -2px 12px rgba(243, 166, 35, 0.4)',
          padding: "3.5rem 0 2.5rem 0",
          marginTop: "4rem",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 3,
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                Praveenganth V
              </span>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                  color: "#94A3B8",
                  marginTop: "4px",
                  margin: 0,
                }}
              >
                AI Full Stack Developer • React, FastAPI, NestJS & Applied AI
              </p>
            </div>

            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
              {["About", "Projects", "Experience", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "#CBD5E1",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#F3A623")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#CBD5E1")}
                >
                  {link}
                </a>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <a
                href={`https://${PROFILE.github}`}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#CBD5E1",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#F3A623";
                  e.currentTarget.style.borderColor = "#F3A623";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(243, 166, 35, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#CBD5E1";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <FaGithub size={18} />
              </a>
              <a
                href={`https://${PROFILE.linkedin}`}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#CBD5E1",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#F3A623";
                  e.currentTarget.style.borderColor = "#F3A623";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(243, 166, 35, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#CBD5E1";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              paddingTop: "1.5rem",
            }}
          >
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "#64748B", margin: 0 }}>
              © {new Date().getFullYear()} Praveenganth V. All rights reserved.
            </p>

            <button
              onClick={scrollToTop}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-sans)",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "#94A3B8",
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "20px",
                padding: "6px 14px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#F3A623";
                e.currentTarget.style.borderColor = "#F3A623";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#94A3B8";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

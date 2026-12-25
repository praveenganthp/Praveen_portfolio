import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { Download, ArrowRight } from "lucide-react";
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiNestjs,
  SiFastapi,
  SiTailwindcss,
  SiRedux,
  SiNextdotjs,
  SiOllama,
  SiOwasp,
  SiDocker,
  SiFlutter,
} from "react-icons/si";
import type { IconType } from "react-icons";
import portraitImg from "../../assets/portrait-hero.webp";

function computePairPositions(width: number, height: number, scrollY: number) {
  const safeMargin = 100;
  const randomX_a = safeMargin + Math.random() * Math.max(width - safeMargin * 2, 100);
  const randomY_a = safeMargin + Math.random() * Math.max(height - safeMargin * 2, 100);
  const randomX_b = randomX_a + (Math.random() > 0.5 ? 60 : -60);
  const randomY_b = randomY_a + (Math.random() > 0.5 ? 60 : -60);
  return {
    finalXa: randomX_a,
    finalYa: randomY_a + scrollY,
    finalXb: randomX_b,
    finalYb: randomY_b + scrollY,
  };
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] as const },
});

// Dual Concentric Orbit Configurations (14 icons: 4 inner + 10 outer)
const INNER_ORBIT = [
  { name: "React.js", icon: SiReact, color: "#61DAFB", angle: 0 },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", angle: 90 },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", angle: 180 },
  { name: "Python", icon: SiPython, color: "#3776AB", angle: 270 },
];

const OUTER_ORBIT = [
  { name: "Next.js", icon: SiNextdotjs, color: "#0f172a", angle: 0 },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E", angle: 36 },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", angle: 72 },
  { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC", angle: 108 },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", angle: 144 },
  { name: "FastAPI (Python)", icon: SiFastapi, color: "#009688", angle: 180 },
  { name: "Ollama", icon: SiOllama, color: "#111827", angle: 216 },
  { name: "OWASP", icon: SiOwasp, color: "#0f172a", angle: 252 },
  { name: "Docker", icon: SiDocker, color: "#2496ED", angle: 288 },
  { name: "Flutter", icon: SiFlutter, color: "#02569B", angle: 324 },
];

const INNER_DOTS = [45, 135, 225, 315];
const OUTER_DOTS = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342];

const FRIEND_MAP: Record<string, string> = {
  "React.js": "Redux Toolkit",
  "Redux Toolkit": "React.js",
  "TypeScript": "Next.js",
  "Next.js": "TypeScript",
  "Node.js": "NestJS",
  "NestJS": "Node.js",
  "FastAPI (Python)": "PostgreSQL",
  "PostgreSQL": "FastAPI (Python)",
  "Python": "Ollama",
  "Ollama": "Python",
  "Tailwind CSS": "Flutter",
  "Flutter": "Tailwind CSS",
  "Docker": "OWASP",
  "OWASP": "Docker",
};

type PairedFriend = {
  name: string;
  startX: number;
  startY: number;
  finalX: number;
  finalY: number;
};

export const Hero = () => {
  const resumeUrl = import.meta.env.VITE_RESUME_URL || "/Praveen_Resume.pdf";

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = resumeUrl;
    a.download = "Praveenganth_V_AI_Full_Stack_Resume.pdf";
    a.target = "_blank";
    a.rel = "noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const rInner = 185;
  const rOuter = 265;

  const [activeBlink, setActiveBlink] = useState<{ source: string; target: string } | null>(null);
  const [pairedFriends, setPairedFriends] = useState<PairedFriend[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleIconClick = (e: React.MouseEvent, clickedName: string) => {
    e.stopPropagation();
    
    // If they clicked the currently blinking target (a successful match!)
    if (activeBlink && activeBlink.target === clickedName) {
      if (timerRef.current) clearTimeout(timerRef.current);
      
      const sourceEl = document.querySelector(`[data-tech="${activeBlink.source}"]`);
      const targetEl = document.querySelector(`[data-tech="${activeBlink.target}"]`);
      
      if (sourceEl && targetEl) {
        const sourceRect = sourceEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        
        const { finalXa, finalYa, finalXb, finalYb } = computePairPositions(
          window.innerWidth,
          window.innerHeight,
          window.scrollY
        );
        
        const newPairs = [
          ...pairedFriends,
          { name: activeBlink.source, startX: sourceRect.left, startY: sourceRect.top + window.scrollY, finalX: finalXa, finalY: finalYa },
          { name: activeBlink.target, startX: targetRect.left, startY: targetRect.top + window.scrollY, finalX: finalXb, finalY: finalYb }
        ];
        setPairedFriends(newPairs);
      }
      setActiveBlink(null);
      return;
    }

    // Otherwise, if they clicked a valid source that has a friend (and neither are already paired)
    const friendName = FRIEND_MAP[clickedName];
    if (friendName && !pairedFriends.some(p => p.name === clickedName) && !pairedFriends.some(p => p.name === friendName)) {
      if (timerRef.current) clearTimeout(timerRef.current);
      
      setActiveBlink({ source: clickedName, target: friendName });
      
      timerRef.current = setTimeout(() => {
        setActiveBlink(null);
      }, 5000);
    }
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "calc(100vh - 80px)",
        backgroundColor: "var(--color-background)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "60px",
        paddingBottom: "40px",
      }}
    >
      {/* Background Soft Glow */}
      <div
        className="ambient-glow-bg"
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "22rem",
          height: "22rem",
          borderRadius: "50%",
          backgroundColor: "rgba(245, 166, 35, 0.04)",
          filter: "blur(6rem)",
          pointerEvents: "none",
        }}
      />

      {/* PAIRED FRIENDS CONTAINER */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 100 }}>
        {pairedFriends.map((paired) => {
          const item = [...INNER_ORBIT, ...OUTER_ORBIT].find(i => i.name === paired.name);
          if (!item) return null;
          const Icon = item.icon;
          return <PairedIconAnim key={paired.name} paired={paired} icon={Icon} color={item.color} />;
        })}
      </div>

      <div
        className="hero-container"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "84rem",
          margin: "0 auto",
          padding: "0 2rem",
          display: "grid",
          alignItems: "center",
        }}
      >
        {/* Left Column: Content */}
        <div className="hero-content" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", textAlign: "left" }}>
          {/* Eyebrow */}
          <motion.div
            {...fadeUp(0)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.35rem 0.9rem",
              borderRadius: "9999px",
              backgroundColor: "rgba(245, 166, 35, 0.1)",
              border: "1px solid rgba(245, 166, 35, 0.25)",
              color: "var(--color-accent)",
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ width: "0.4rem", height: "0.4rem", borderRadius: "50%", backgroundColor: "var(--color-accent)" }} />
            FULL STACK DEVELOPER
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(100)}
            style={{
              marginTop: "1.25rem",
              width: "100%",
              maxWidth: "600px",
              fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--color-foreground)",
              fontFamily: "var(--font-heading)",
              wordBreak: "break-word",
            }}
          >
            I build scalable <br className="hero-br" />
            <span style={{ color: "#F5A623" }}>digital experiences.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeUp(180)}
            style={{
              marginTop: "1.25rem",
              width: "100%",
              maxWidth: "540px",
              fontSize: "1.05rem",
              color: "var(--color-muted)",
              lineHeight: 1.65,
              wordBreak: "break-word",
            }}
          >
            I build production applications across enterprise platforms, healthcare, application security and privacy-first AI systems.
          </motion.p>
          <motion.p
            {...fadeUp(210)}
            style={{
              marginTop: "0.6rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "var(--color-accent-dark)",
              letterSpacing: "0.01em",
            }}
          >
            React · TypeScript · Node.js · FastAPI · Applied AI
          </motion.p>

          {/* Primary & Secondary Buttons */}
          <motion.div
            {...fadeUp(260)}
            style={{
              marginTop: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "1rem",
              width: "100%",
            }}
            className="hero-buttons"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="btn-projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                padding: "0 1.6rem",
                height: "48px",
                borderRadius: "0.75rem",
                background: "linear-gradient(135deg, #F5A623 0%, #e8941a 100%)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.9375rem",
                boxShadow: "0 4px 14px rgba(245,158,11,0.2)",
                textDecoration: "none",
              }}
            >
              View Projects{" "}
              <ArrowRight size={17} className="arrow-icon" style={{ transition: "transform 0.2s ease" }} />
            </motion.a>

            {resumeUrl ? (
              <motion.button
                onClick={handleDownload}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  padding: "0 1.6rem",
                  height: "48px",
                  borderRadius: "0.75rem",
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-foreground)",
                  border: "1px solid var(--color-border)",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  boxShadow: "var(--shadow-sm)",
                  cursor: "pointer",
                }}
              >
                <Download size={17} />
                Download Resume
              </motion.button>
            ) : (
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  padding: "0 1.6rem",
                  height: "48px",
                  borderRadius: "0.75rem",
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-foreground)",
                  border: "1px solid var(--color-border)",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  boxShadow: "var(--shadow-sm)",
                  textDecoration: "none",
                }}
              >
                <Download size={17} />
                Download Resume
              </motion.a>
            )}
          </motion.div>

          {/* Small Credibility Text Below Buttons */}
          <motion.div
            {...fadeUp(320)}
            style={{
              marginTop: "1.25rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--color-muted)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#F5A623" }} />
            Nearly 3 years of professional experience
          </motion.div>
        </div>

        {/* Right Column: Interactive Orbit */}
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <div
            id="hero-orbit"
            className="orbit-wrapper"
            style={{
              position: "relative",
              width: "560px",
              height: "560px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Soft Warm Amber/Orange Radial Backdrop Glow Behind Head */}
            <div
              className="portrait-glow-bg"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "28rem",
                height: "28rem",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(245, 166, 35, 0.25) 0%, rgba(245, 166, 35, 0.06) 52%, transparent 75%)",
                filter: "blur(2.8rem)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />

            {/* INNER ORBIT RING (Clockwise 30s) */}
            <div className="orbit-layer" style={{ position: "absolute", width: `${rInner * 2}px`, height: `${rInner * 2}px`, zIndex: 3, pointerEvents: "none" }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                }}
              >
              <div className="gsap-ring-graphic" style={{ position: "absolute", inset: 0 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "1.5px dashed rgba(245, 166, 35, 0.35)",
                    pointerEvents: "none",
                  }}
                />
                {INNER_DOTS.map((angle, idx) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = rInner * Math.cos(rad);
                  const y = rInner * Math.sin(rad);
                  return (
                    <div
                      key={`inner-dot-${idx}`}
                      style={{
                        position: "absolute",
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        backgroundColor: "#F5A623",
                        transform: "translate(-50%, -50%)",
                        boxShadow: "0 0 5px rgba(245, 166, 35, 0.8)",
                      }}
                    />
                  );
                })}
              </div>
              </motion.div>
            </div>

            {/* INNER ORBIT ICONS */}
            <div className="orbit-layer" style={{ position: "absolute", width: `${rInner * 2}px`, height: `${rInner * 2}px`, zIndex: 4, pointerEvents: "none" }}>
              <div
                className="gsap-orbit-rotate-inner"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                }}
              >
              {INNER_ORBIT.filter(item => !pairedFriends.some(p => p.name === item.name)).map((item) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = rInner * Math.cos(rad);
                const y = rInner * Math.sin(rad);
                const Icon = item.icon;

                const isBlinking = activeBlink?.target === item.name;
                
                return (
                  <div
                    key={item.name}
                    className="gsap-skill-icon-outer"
                    data-tech={item.name}
                    data-x-native={x}
                    data-y-native={y}
                    style={{
                      position: "absolute",
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                      zIndex: 15,
                      pointerEvents: "auto",
                    }}
                  >
                    <div className={`gsap-skill-icon-inner ${isBlinking ? "blinking-friend" : ""}`} style={{ width: "100%", height: "100%" }}>
                      <div
                        onClick={(e) => handleIconClick(e, item.name)}
                        title={item.name}
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-surface)",
                        border: "1.5px solid var(--color-border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                        cursor: "pointer",
                        transition: "background-color 0.3s ease, border-color 0.3s ease",
                      }}
                    >
                      <Icon size={18} color={item.color} />
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>

            {/* OUTER ORBIT RING (Counter-Clockwise 45s) */}
            <div className="orbit-layer" style={{ position: "absolute", width: `${rOuter * 2}px`, height: `${rOuter * 2}px`, zIndex: 2, pointerEvents: "none" }}>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, ease: "linear", repeat: Infinity }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                }}
              >
              <div className="gsap-ring-graphic" style={{ position: "absolute", inset: 0 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "1.5px solid rgba(245, 166, 35, 0.45)",
                    pointerEvents: "none",
                  }}
                />
                {OUTER_DOTS.map((angle, idx) => {
                  const rad = (angle * Math.PI) / 180;
                  const x = rOuter * Math.cos(rad);
                  const y = rOuter * Math.sin(rad);
                  return (
                    <div
                      key={`outer-dot-${idx}`}
                      style={{
                        position: "absolute",
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        backgroundColor: "#F5A623",
                        transform: "translate(-50%, -50%)",
                        boxShadow: "0 0 6px rgba(245, 166, 35, 0.8)",
                      }}
                    />
                  );
                })}
              </div>
              </motion.div>
            </div>

            {/* OUTER ORBIT ICONS */}
            <div className="orbit-layer" style={{ position: "absolute", width: `${rOuter * 2}px`, height: `${rOuter * 2}px`, zIndex: 15, pointerEvents: "none" }}>
              <div
                className="gsap-orbit-rotate-outer"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                }}
              >
              {OUTER_ORBIT.filter(item => !pairedFriends.some(p => p.name === item.name)).map((item) => {
                const rad = (item.angle * Math.PI) / 180;
                const x = rOuter * Math.cos(rad);
                const y = rOuter * Math.sin(rad);
                const Icon = item.icon;

                const isBlinking = activeBlink?.target === item.name;

                return (
                  <div
                    key={item.name}
                    className="gsap-skill-icon-outer"
                    data-tech={item.name}
                    data-x-native={x}
                    data-y-native={y}
                    style={{
                      position: "absolute",
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                      zIndex: 15,
                      pointerEvents: "auto",
                    }}
                  >
                    <div className={`gsap-skill-icon-inner ${isBlinking ? "blinking-friend" : ""}`} style={{ width: "100%", height: "100%" }}>
                      <div
                        onClick={(e) => handleIconClick(e, item.name)}
                        title={item.name}
                        style={{
                          width: "34px",
                          height: "34px",
                          borderRadius: "50%",
                          backgroundColor: "var(--color-surface)",
                          border: "1.5px solid var(--color-border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 6px 18px rgba(0,0,0,0.09)",
                          cursor: "pointer",
                          transition: "background-color 0.3s ease, border-color 0.3s ease",
                        }}
                      >
                        <Icon size={18} color={item.color} />
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>

            {/* Center Clean Original Portrait Photo */}
            <div className="orbit-layer gsap-portrait" style={{ position: "absolute", zIndex: 5, width: "420px", height: "510px", display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1, y: [-8, -13, -8] }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.1, ease: "easeOut" },
                  scale: { duration: 0.7, delay: 0.1, ease: "easeOut" },
                  y: { duration: 7, ease: "easeInOut", repeat: Infinity },
                }}
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-end",
                  pointerEvents: "none",
                }}
              >
              <img
                src={portraitImg}
                alt="Praveenganth V - AI Full Stack Developer"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center top",
                  maskImage: "linear-gradient(to bottom, black 50%, rgba(0, 0, 0, 0.72) 64%, rgba(0, 0, 0, 0.2) 76%, transparent 84%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 50%, rgba(0, 0, 0, 0.72) 64%, rgba(0, 0, 0, 0.2) 76%, transparent 84%)",
                  filter: "none",
                  pointerEvents: "none",
                }}
              />

              {/* Clean Background-Matched Soft Mist Fog Layer concealing bottom edge */}
              <div
                className="portrait-bottom-mist"
                style={{
                  position: "absolute",
                  bottom: "-10px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "540px",
                  height: "130px",
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse at 50% 100%, var(--color-background) 38%, rgba(250, 249, 246, 0.72) 68%, transparent 100%)",
                  filter: "blur(1.4rem)",
                  pointerEvents: "none",
                  zIndex: 8,
                }}
              />
              </motion.div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .hero-container {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 3.5rem;
        }

        .btn-projects:hover .arrow-icon {
          transform: translateX(3px);
        }

        @keyframes ambientGlowPulse {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }

        .portrait-glow-bg {
          animation: ambientGlowPulse 7s ease-in-out infinite;
        }

        @media (max-width: 1120px) {
          .hero-container {
            grid-template-columns: minmax(0, 1fr);
            gap: 3rem;
          }
          .hero-content {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-content p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-br {
            display: none;
          }
          .orbit-wrapper {
            transform: scale(0.9);
            margin: -1.75rem 0;
          }
        }

        @media (max-width: 640px) {
          .hero-container {
            padding-top: 100px;
            padding-left: 1.25rem !important;
            padding-right: 1.25rem !important;
          }
          .orbit-wrapper {
            transform: scale(0.68);
            margin: -5.5rem 0;
          }
          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }
          .hero-buttons > * {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portrait-glow-bg,
          .ambient-glow-bg {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};

const PairedIconAnim = ({ paired, icon: Icon, color }: { paired: PairedFriend; icon: IconType; color: string }) => {
  const elRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!elRef.current) return;
    gsap.fromTo(elRef.current, 
      { left: paired.startX, top: paired.startY, scale: 1 },
      { left: paired.finalX, top: paired.finalY, scale: 0.75, rotation: 360, duration: 1.5, ease: "back.out(1.2)" }
    );
  }, [paired]);

  return (
    <div
      ref={elRef}
      style={{
        position: "absolute",
        pointerEvents: "auto",
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        backgroundColor: "var(--color-surface)",
        border: `2px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        transform: "translate(-50%, -50%)",
        zIndex: 50
      }}
    >
      <Icon size={24} color={color} />
    </div>
  );
};




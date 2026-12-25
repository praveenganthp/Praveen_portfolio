import { motion, MotionConfig, useScroll, useSpring, type Variants } from "framer-motion";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Stats } from "./components/sections/Stats";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { OpenSource } from "./components/sections/OpenSource";
import { Education } from "./components/sections/Education";
import { Certifications } from "./components/sections/Certifications";
import { Contact } from "./components/sections/Contact";
import ClickSpark from "./components/ui/ClickSpark";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};


function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroOrbit = document.querySelector("#hero-orbit") as HTMLElement;
    const aboutTarget = document.querySelector("#about-orbit-target") as HTMLElement;
    const skillsSection = document.querySelector("#skills") as HTMLElement;
    
    if (!heroOrbit || !aboutTarget || !skillsSection) return;

    const iconsOuter = gsap.utils.toArray(".gsap-skill-icon-outer");
    const iconsInner = gsap.utils.toArray(".gsap-skill-icon-inner");
    const portrait = document.querySelector(".gsap-portrait");
    const rings = gsap.utils.toArray(".gsap-ring-graphic");

    // Timeline 1: Hero to About
    // Explodes midway, then assembles precisely into the About section
    const tlAbout = gsap.timeline({
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        endTrigger: "#about",
        end: "center center",
        scrub: 1.5,
        invalidateOnRefresh: true,
      }
    });

    // 1. Move the ENTIRE orbit wrapper to the About section
    tlAbout.to(heroOrbit, {
      x: () => {
        const heroRect = heroOrbit.getBoundingClientRect();
        const targetRect = aboutTarget.getBoundingClientRect();
        return targetRect.left + targetRect.width / 2 - (heroRect.left + heroRect.width / 2);
      },
      y: () => {
        const heroRect = heroOrbit.getBoundingClientRect();
        const targetRect = aboutTarget.getBoundingClientRect();
        return targetRect.top + targetRect.height / 2 - (heroRect.top + heroRect.height / 2);
      },
      scale: () => {
        const heroRect = heroOrbit.getBoundingClientRect();
        const targetRect = aboutTarget.getBoundingClientRect();
        return targetRect.width / heroRect.width;
      },
      ease: "power2.inOut",
      duration: 1
    }, 0);

    // 1.5 Fade out the ring lines early
    tlAbout.to(rings, {
      opacity: 0,
      duration: 0.1,
      ease: "power1.out"
    }, 0);

    // 2. Explode Phase (0% - 50% of the timeline)
    tlAbout.to(iconsOuter, {
      x: () => gsap.utils.random(-800, 800),
      y: () => gsap.utils.random(-800, 800),
      rotation: () => gsap.utils.random(-360, 360),
      scale: () => gsap.utils.random(0.5, 2.5),
      ease: "power1.inOut",
      duration: 0.5
    }, 0);

    tlAbout.to(portrait, {
      y: -300,
      scale: 0.8,
      ease: "power1.inOut",
      duration: 0.5
    }, 0);

    // 3. Assemble Phase (50% - 100% of the timeline)
    tlAbout.to(iconsOuter, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1.4, // Scale them slightly down from 2.0
      ease: "back.out(1.5)",
      duration: 0.5
    }, 0.5);

    tlAbout.to(portrait, {
      y: 0,
      scale: 1,
      ease: "back.out(1.2)",
      duration: 0.5
    }, 0.5);

    tlAbout.to(rings, {
      opacity: 1,
      duration: 0.1,
      ease: "power1.in"
    }, 0.9);


    // Start initial infinite spins with forced GPU acceleration
    gsap.to(".gsap-orbit-rotate-inner", { rotationZ: 360, duration: 30, repeat: -1, ease: "none", force3D: true });
    gsap.to(".gsap-orbit-rotate-outer", { rotationZ: -360, duration: 45, repeat: -1, ease: "none", force3D: true });
    
    // Independent ScrollTrigger to manage rotation state strictly
    ScrollTrigger.create({
      trigger: "#about",
      start: "bottom center",
      onEnter: () => {
        gsap.killTweensOf(".gsap-orbit-rotate-inner");
        gsap.killTweensOf(".gsap-orbit-rotate-outer");
        gsap.to([".gsap-orbit-rotate-inner", ".gsap-orbit-rotate-outer"], { rotationZ: 0, duration: 1.5, ease: "power2.out", overwrite: "auto", force3D: true });
      },
      onLeaveBack: () => {
        gsap.killTweensOf(".gsap-orbit-rotate-inner");
        gsap.killTweensOf(".gsap-orbit-rotate-outer");
        gsap.to(".gsap-orbit-rotate-inner", { rotationZ: "+=360", duration: 30, repeat: -1, ease: "none", overwrite: "auto", force3D: true });
        gsap.to(".gsap-orbit-rotate-outer", { rotationZ: "-=360", duration: 45, repeat: -1, ease: "none", overwrite: "auto", force3D: true });
      }
    });

    // Timeline 2: About to Skills
    // The icons break out of the About orbit and fly to their specific tags
    const tlSkills = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "bottom center", // Gap between center and bottom allows them to settle
        endTrigger: "#skills",
        end: "center center",
        scrub: 1.5,
        invalidateOnRefresh: true,
      }
    });

    // We must reset the orbit rotation to 0 so the flight paths are perfectly straight
    // and the icons stop rotating when they land.
    tlSkills.to([".gsap-orbit-rotate-inner", ".gsap-orbit-rotate-outer"], {
      rotation: 0,
      duration: 1,
      ease: "power2.inOut",
    }, 0);
    
    const SKILL_CATEGORIES: Record<string, string> = {
      "React.js": "Frontend",
      "Next.js": "Frontend",
      "JavaScript (ES6+)": "Frontend",
      "TypeScript": "Frontend",
      "HTML5": "Frontend",
      "CSS3": "Frontend",
      "Tailwind CSS": "Styling",
      "Material UI (MUI)": "Styling",
      "Bootstrap": "Styling",
      "Framer Motion": "Styling",
      "GSAP": "Styling",
      "Redux Toolkit": "State Management",
      "RTK Query": "State Management",
      "Context API": "State Management",
      "Custom Hooks": "State Management",
      "Node.js": "Backend / Database",
      "NestJS": "Backend / Database",
      "PostgreSQL": "Backend / Database",
      "Express.js": "Backend / Database",
      "FastAPI (Python)": "Backend / Database",
      "MongoDB": "Backend / Database",
      "REST API Design": "Backend / Database",
      "Python": "Applied AI & Speech",
      "Ollama": "Applied AI & Speech",
      "OWASP": "Security & Auth",
      "Flutter": "Desktop & Mobile",
      "Docker": "Developer Tools",
      "Git": "Developer Tools",
      "GitHub": "Developer Tools",
      "Postman": "Developer Tools",
      "Swagger": "Developer Tools",
      "VS Code": "Developer Tools",
      "Chrome DevTools": "Developer Tools",
      "Atomic Design": "Core Concepts",
      "Responsive Design": "Core Concepts",
      "Performance Optimization": "Core Concepts",
      "JWT Auth": "Core Concepts",
      "WCAG 2.2": "Core Concepts",
      "Agile/Scrum": "Core Concepts"
    };

    // As they fly, calculate exact offset considering the parent's current transformed state
    tlSkills.to(iconsInner, {
      x: (_, target) => {
        const parentOuter = target.closest(".gsap-skill-icon-outer") as HTMLElement;
        const techName = parentOuter.getAttribute("data-tech") || "";
        const category = SKILL_CATEGORIES[techName];
        if (!category) return 0;
        
        const box = document.querySelector(`[data-skill-box="${category}"]`);
        if (!box) return 0;
        
        const allCategoryIcons = Array.from(document.querySelectorAll('.gsap-skill-icon-outer'))
          .filter(icon => SKILL_CATEGORIES[icon.getAttribute("data-tech") || ""] === category);
        const iconIndex = allCategoryIcons.indexOf(parentOuter);
        
        const TRUE_PSCALE = 320 / 560; // Exact hardcoded scale based on visual UI dims
        const OUTER_SCALE = 1.4; // The scale applied to iconsOuter in tlAbout
        const EFFECTIVE_SCALE = TRUE_PSCALE * OUTER_SCALE;
        
        const aboutRect = aboutTarget.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        
        // Pure un-animated math independent of GSAP refresh states
        const x_native = parseFloat(parentOuter.getAttribute("data-x-native") || "0");
        const parentAboutCenterX = aboutRect.left + aboutRect.width / 2;
        
        // This is precisely where the icon sits on screen when it is orbiting the About portrait
        const iconAboutCenterX = parentAboutCenterX + (x_native * TRUE_PSCALE);
        
        // Place on the top border of the box, arrayed from the right side
        const targetCenterX = boxRect.left + boxRect.width - 40 - (iconIndex * 40);
        const distanceX = targetCenterX - iconAboutCenterX;
        
        return distanceX / EFFECTIVE_SCALE;
      },
      y: (_, target) => {
        const parentOuter = target.closest(".gsap-skill-icon-outer") as HTMLElement;
        const techName = parentOuter.getAttribute("data-tech") || "";
        const category = SKILL_CATEGORIES[techName];
        if (!category) return 0;
        
        const box = document.querySelector(`[data-skill-box="${category}"]`);
        if (!box) return 0;
        
        const TRUE_PSCALE = 320 / 560; // Exact hardcoded scale
        const OUTER_SCALE = 1.4;
        const EFFECTIVE_SCALE = TRUE_PSCALE * OUTER_SCALE;
        
        const aboutRect = aboutTarget.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        
        // Pure un-animated math
        const y_native = parseFloat(parentOuter.getAttribute("data-y-native") || "0");
        const parentAboutCenterY = aboutRect.top + aboutRect.height / 2;
        
        const iconAboutCenterY = parentAboutCenterY + (y_native * TRUE_PSCALE);
        
        // Place precisely on the top border line
        const targetCenterY = boxRect.top;
        
        const distanceY = targetCenterY - iconAboutCenterY;
        return distanceY / EFFECTIVE_SCALE;
      },
      scale: 1.5, // Scale them back up relative to their outer container so they don't look too small next to text
      ease: "power2.inOut",
      duration: 1
    }, 0);

  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    <ClickSpark
      sparkColor="#F3A623"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="min-h-screen relative" style={{ background: "var(--color-background)", color: "var(--color-foreground)" }}>
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{
            scaleX,
            transformOrigin: "0%",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, #F5A623, #CF9EFF, #FF79C6)",
            zIndex: 100,
          }}
        />

        <Navbar />
        
        <main id="main-content" tabIndex={-1}>
          <Hero />
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Stats />
          </motion.div>

          <About />

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Skills />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Experience />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Projects />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <OpenSource />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Certifications />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Education />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <Contact />
          </motion.div>
        </main>

        <Footer />
      </div>
    </ClickSpark>
    </MotionConfig>
  );
}

export default App;


import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { useTheme } from "./hooks/useTheme";

// Lazy-load below-the-fold sections for smaller initial JS critical path
const Experience = lazy(() =>
  import("./components/sections/Experience").then((m) => ({ default: m.Experience }))
);
const FeaturedProjects = lazy(() =>
  import("./components/sections/FeaturedProjects").then((m) => ({ default: m.FeaturedProjects }))
);
const CaseStudies = lazy(() =>
  import("./components/sections/CaseStudies").then((m) => ({ default: m.CaseStudies }))
);
const OpenSource = lazy(() =>
  import("./components/sections/OpenSource").then((m) => ({ default: m.OpenSource }))
);
const Skills = lazy(() =>
  import("./components/sections/Skills").then((m) => ({ default: m.Skills }))
);
const AdditionalProjects = lazy(() =>
  import("./components/sections/AdditionalProjects").then((m) => ({ default: m.AdditionalProjects }))
);
const Education = lazy(() =>
  import("./components/sections/Education").then((m) => ({ default: m.Education }))
);
const Contact = lazy(() =>
  import("./components/sections/Contact").then((m) => ({ default: m.Contact }))
);

function SectionFallback() {
  return <div style={{ minHeight: "220px" }} aria-hidden="true" />;
}

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        style={{
          minHeight: "100vh",
          background: "var(--color-background)",
          color: "var(--color-foreground)",
        }}
      >
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" tabIndex={-1}>
          {/* 1. Hero */}
          <Hero />

          {/* 2. Professional Experience */}
          <Suspense fallback={<SectionFallback />}>
            <Experience />
          </Suspense>

          {/* 3. Featured Projects */}
          <Suspense fallback={<SectionFallback />}>
            <FeaturedProjects />
          </Suspense>

          {/* 4. Enterprise Case Studies */}
          <Suspense fallback={<SectionFallback />}>
            <CaseStudies />
          </Suspense>

          {/* 5. Open-Source Contributions */}
          <Suspense fallback={<SectionFallback />}>
            <OpenSource />
          </Suspense>

          {/* 6. Technical Skills */}
          <Suspense fallback={<SectionFallback />}>
            <Skills />
          </Suspense>

          {/* 7. Additional Projects */}
          <Suspense fallback={<SectionFallback />}>
            <AdditionalProjects />
          </Suspense>

          {/* 8. Education & Certifications */}
          <Suspense fallback={<SectionFallback />}>
            <Education />
          </Suspense>

          {/* 9. Contact */}
          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Manages the subtle continuous rotation on the hero skill orbit rings.
 * Respects prefers-reduced-motion, handles React Strict Mode double-mounts
 * cleanly via gsap.context(), pauses off-screen, and cleans up on resize.
 */
export function useOrbitScrollAnimation(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallScreenQuery = window.matchMedia("(max-width: 768px)");
    if (motionQuery.matches || smallScreenQuery.matches) return;

    const ctx = gsap.context(() => {
      const innerTween = gsap.to(".gsap-orbit-rotate-inner", {
        rotationZ: 360,
        duration: 42,
        repeat: -1,
        ease: "none",
        force3D: true,
      });

      const outerTween = gsap.to(".gsap-orbit-rotate-outer", {
        rotationZ: -360,
        duration: 60,
        repeat: -1,
        ease: "none",
        force3D: true,
      });

      // Pause orbit animation once hero scrolls out of view to save main-thread work
      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => {
          innerTween.pause();
          outerTween.pause();
        },
        onEnterBack: () => {
          innerTween.resume();
          outerTween.resume();
        },
      });
    }, root);

    const handleResize = () => ScrollTrigger.refresh();
    const handleMotionChange = () => {
      if (motionQuery.matches) ctx.revert();
    };

    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
      ctx.revert();
    };
  }, [containerRef]);
}

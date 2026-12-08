"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        stopInertiaOnNavigate: true,
        prevent: (element) => element.matches("textarea, select, [data-lenis-prevent]"),
      });
      const tick = (seconds: number) => scroll.raf(seconds * 1000);
      const unsubscribe = scroll.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        unsubscribe();
        scroll.destroy();
      };
    });

    return () => motion.revert();
  }, []);

  return null;
}

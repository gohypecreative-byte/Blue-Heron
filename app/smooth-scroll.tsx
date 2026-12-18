"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

let activeLenis: Lenis | null = null;

/** The running Lenis instance (null under reduced motion or before mount). */
export function getLenis() {
  return activeLenis;
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        anchors: true,
        stopInertiaOnNavigate: true,
        prevent: (element) => element.matches("textarea, select"),
      });
      activeLenis = scroll;
      const tick = (seconds: number) => scroll.raf(seconds * 1000);
      const unsubscribe = scroll.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick, false, true);
      gsap.ticker.lagSmoothing(0);

      const root = document.documentElement;
      let width = root.clientWidth;
      let refreshFrame = 0;
      const viewport = new ResizeObserver(() => {
        const currentWidth = root.clientWidth;
        if (width === currentWidth) return;
        width = currentWidth;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      viewport.observe(root);

      return () => {
        viewport.disconnect();
        cancelAnimationFrame(refreshFrame);
        gsap.ticker.remove(tick);
        unsubscribe();
        scroll.destroy();
        if (activeLenis === scroll) activeLenis = null;
      };
    });

    return () => motion.revert();
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

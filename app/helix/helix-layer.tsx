"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import type { HelixBackground as HelixInstance } from "./helix-background.js";

/**
 * One fixed, full-viewport WebGL glass helix that threads through the page.
 *
 * The library keeps global state, so only one instance can run. It sits fixed
 * behind everything; each section decides how much of it shows through (crisp,
 * frosted, tinted ghost, see globals.css "Helix thread"), and as each section
 * arrives the helix glides into that section's pose below.
 *
 * Reduced-motion users and browsers without WebGL see a still gradient.
 */

type Pose = { x: number; y: number; scale: number; rotate: number };

/** Section → helix pose. x/y in % of the viewport, rotate in degrees. */
const choreography: [selector: string, pose: Pose][] = [
  [".home-brand-hero", { x: 0, y: 0, scale: 1, rotate: 0 }],
  [".home-story-overlap", { x: 20, y: 0, scale: 1.55, rotate: -8 }],
  [".helix-reveal", { x: -4, y: 0, scale: 1.12, rotate: 0 }],
  [".what-we-do", { x: 22, y: -4, scale: 1.6, rotate: 12 }],
  [".home-projects", { x: -20, y: 0, scale: 1.55, rotate: -14 }],
  [".home-tour-track", { x: 0, y: 0, scale: 2.1, rotate: 90 }],
  [".home-interiors", { x: 16, y: 6, scale: 1.45, rotate: 6 }],
  [".home-faq", { x: -12, y: 0, scale: 1.35, rotate: -5 }],
  [".home-reviews", { x: 0, y: 0, scale: 1.18, rotate: 0 }],
  [".home-journal", { x: 18, y: 0, scale: 1.5, rotate: 9 }],
];

export function HelixBackground() {
  const container = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  // Glide the helix into each section's pose as that section scrolls in.
  useEffect(() => {
    const target = layer.current;
    if (!target) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const toVars = ({ x, y, scale, rotate }: Pose) => ({ xPercent: x, yPercent: y, scale, rotation: rotate });
      gsap.set(target, toVars(choreography[0][1]));

      // Wait a frame so the sections' own pins exist before positions are measured.
      const frame = requestAnimationFrame(() => {
        let previous = choreography[0][1];
        for (const [selector, pose] of choreography.slice(1)) {
          const section = document.querySelector(selector);
          if (!section) continue;
          gsap.fromTo(target, toVars(previous), {
            ...toVars(pose),
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: section, start: "top bottom", end: "top 25%", scrub: 1.2, refreshPriority: -1, invalidateOnRefresh: true },
          });
          previous = pose;
        }
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(frame);
    });

    return () => motion.revert();
  }, []);

  useEffect(() => {
    const element = container.current;
    const mount = layer.current;
    if (!element || !mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let instance: HelixInstance | null = null;

    import("./helix-background.js").then(({ mountHelixBackground }) => {
      if (cancelled) return;
      try {
        instance = mountHelixBackground({
          container: mount,
          onReady: () => element.setAttribute("data-ready", ""),
        });
      } catch {
        // No WebGL: keep the gradient fallback.
      }
    });

    return () => {
      cancelled = true;
      instance?.destroy();
      instance = null;
    };
  }, []);

  return <div ref={container} className="helix-stage" aria-hidden="true">
    <div ref={layer} className="helix-stage-layer" />
  </div>;
}

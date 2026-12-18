"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getLenis } from "./smooth-scroll";

/** Plays once per page load; client-side navigation back home skips it. */
let played = false;

/**
 * Loading intro for the home hero, in the spirit of AIR's:
 *   1. "letters": nav, hero video and mark hidden; the BLUE HERON
 *      letters slide in packed from the left edge and spread to their places.
 *   2. "done": hero video, 3D mark and header fade in.
 *
 * The hidden states live in globals.css ("Home intro") keyed off this
 * marker's data-phase, so they apply from the very first paint.
 */
export function HomeIntro() {
  const marker = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = marker.current;
    if (!element) return;
    const setPhase = (phase: "done" | "skip") => element.setAttribute("data-phase", phase);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (played || reduce || window.scrollY > 40) {
      setPhase("skip");
      return;
    }
    played = true;

    const letters = gsap.utils.toArray<HTMLElement>(".home-brand-word > span");
    if (!letters.length) {
      setPhase("done");
      return;
    }

    // Pack the letters tightly, partly off the left edge, like AIR's opening frame.
    const step = letters[0].offsetHeight * 0.62;
    const packLeft = -step * 2.4;
    const offsets = letters.map((letter, i) => packLeft + i * step - letter.getBoundingClientRect().left);

    const lenis = getLenis();
    lenis?.stop();
    const timeline = gsap.timeline({
      onComplete: () => {
        if (!lenis) return;
        lenis.start();
        // The returning scrollbar changes the space available to pinned sections.
        ScrollTrigger.refresh();
      },
    });
    timeline
      .fromTo(letters, { x: (i) => offsets[i], opacity: 0 }, {
        x: 0,
        opacity: 1,
        duration: 2,
        ease: "expo.out",
        stagger: { each: 0.045, from: "end" },
        clearProps: "transform",
      }, 0.25)
      .add(() => setPhase("done"), 1.55)
      .to({}, { duration: 0.6 });

    return () => {
      // Interrupted (e.g. React Strict Mode's dev re-run): let the next mount replay it.
      if (timeline.progress() < 1) played = false;
      timeline.kill();
      lenis?.start();
    };
  });

  return <div ref={marker} className="home-intro" data-phase="letters" aria-hidden="true" />;
}

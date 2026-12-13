"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export function HeroReveal({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = track.current;
    if (!element) return;
    const section = element.querySelector<HTMLElement>(".home-story");
    const photo = section?.querySelector<HTMLElement>(".photo");
    const copy = section?.querySelector<HTMLElement>(".home-story-copy");
    if (!section || !photo || !copy) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const lines = Array.from(copy.children);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const measureTrack = () => {
        element.style.setProperty("--story-sticky-top", `min(0px, calc(100dvh - ${element.offsetHeight}px))`);
      };

      const observer = new ResizeObserver(measureTrack);
      observer.observe(element);
      measureTrack();
      return () => {
        observer.disconnect();
        element.style.removeProperty("--story-sticky-top");
      };
    });

    motion.add("(min-width: 961px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(photo, { xPercent: -50 }, {
        xPercent: 0,
        ease: "sine.inOut",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top top",
          scrub: 0.6,
        },
      });

      gsap.set(photo, { clipPath: "inset(0 50% 0 0)" });
      gsap.set(lines, { opacity: 0, y: 24 });

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * 1.5,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      reveal
        .to(photo, { clipPath: "inset(0 0% 0 0)", duration: 0.32, ease: "sine.inOut" }, 0)
        .to(lines, { opacity: 1, y: 0, duration: 0.24, stagger: 0.055, ease: "power2.out" }, 0.09)
        .to({}, { duration: 0.24 }, 0.44);
    });

    motion.add("(max-width: 960px) and (prefers-reduced-motion: no-preference), (max-height: 699px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(photo, {
        xPercent: -100,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 95%", once: true },
      });
      gsap.from(lines, {
        x: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: { trigger: copy, start: "top 92%", once: true },
      });
    });

    return () => motion.revert();
  }, { scope: track });

  return <div ref={track} className="hero-reveal">{children}</div>;
}

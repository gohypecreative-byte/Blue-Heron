"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function SydneyBanner({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const banner = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(banner.current, { scale: 0.65 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: track.current,
          start: "top bottom",
          end: "top 15%",
          scrub: 0.65,
        },
      });
    });

    return () => motion.revert();
  }, { scope: track });

  return <div ref={track}>
    <section ref={banner} className="sydney-banner" aria-labelledby="sydney-banner-title">
      {children}
      <h2 id="sydney-banner-title">Sydney isn’t just where we live, it’s who we are!</h2>
    </section>
  </div>;
}

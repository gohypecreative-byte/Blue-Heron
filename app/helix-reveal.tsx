"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "./site";

/**
 * Full-bleed image that settles into view, then scrolls away to reveal the
 * fixed helix (see helix/helix-layer.tsx) standing still behind it.
 */
export function HelixReveal() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      // Image rises as a framed card, opens out to full-bleed and zooms out to rest.
      const enter = { trigger: ".helix-reveal-image", start: "top bottom", end: "top top", scrub: 0.6 };
      gsap.fromTo(".helix-reveal-image", { clipPath: "inset(0% 14% 22% 14% round 18px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.out", scrollTrigger: enter,
      });
      gsap.fromTo(".helix-reveal-image img", { scale: 1.45, yPercent: 8 }, {
        scale: 1, yPercent: 0, ease: "power2.out", scrollTrigger: enter,
      });
      // Copy rises in once the helix is uncovered, and eases out before the section ends.
      gsap.timeline({
        scrollTrigger: { trigger: ".helix-reveal-stage", start: "top 55%", end: "bottom bottom", scrub: 0.6 },
      })
        .fromTo(".helix-reveal-copy > *", { opacity: 0, y: 48 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.5, ease: "power2.out" })
        .to({}, { duration: 0.6 })
        .to(".helix-reveal-copy > *", { opacity: 0, y: -32, stagger: 0.06, duration: 0.35, ease: "power1.in" });
    });

    return () => motion.revert();
  }, { scope: root });

  return <div ref={root} className="helix-reveal">
    <div className="helix-reveal-image">
      <Photo name="what-we-do-glass-partnerships" alt="Curved blue glass residential and commercial towers" sizes="100vw" />
    </div>
    <section className="helix-reveal-stage" aria-label="Residential and commercial">
      <div className="helix-reveal-sticky">
        <div className="helix-reveal-copy">
          <p className="eyebrow">Residential · Commercial</p>
          <p>Terraces, townhouses and workplaces shaped by their street, their light and the people who use them. Every project is planned to add lasting value to the suburb around it.</p>
        </div>
      </div>
    </section>
  </div>;
}

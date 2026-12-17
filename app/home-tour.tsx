"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button, Photo } from "./site";
import { register } from "./content";

/**
 * Property tour: details on the left, full-bleed image on the right.
 * Mirrors the home story reveal (hero-reveal.tsx): the image slides in and
 * wipes open from the right while the section pins and the copy rises in.
 */
export function HomeTour() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = track.current;
    const section = element?.querySelector<HTMLElement>(".home-tour");
    const photo = section?.querySelector<HTMLElement>(".home-tour-photo");
    const copy = section?.querySelector<HTMLElement>(".home-tour-copy");
    if (!section || !photo || !copy) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const lines = Array.from(copy.children);

    motion.add("(min-width: 961px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(photo, { xPercent: 50 }, {
        xPercent: 0,
        ease: "sine.inOut",
        scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: 0.6 },
      });

      gsap.set(photo, { clipPath: "inset(0 0 0 50%)" });
      gsap.set(lines, { opacity: 0, y: 24 });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * 1.2,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(photo, { clipPath: "inset(0 0 0 0%)", duration: 0.32, ease: "sine.inOut" }, 0)
        .to(lines, { opacity: 1, y: 0, duration: 0.24, stagger: 0.055, ease: "power2.out" }, 0.09)
        .to({}, { duration: 0.24 }, 0.44);
    });

    motion.add("(max-width: 960px) and (prefers-reduced-motion: no-preference), (max-height: 699px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(photo, {
        xPercent: 100,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: photo, start: "top 95%", once: true },
      });
      gsap.from(lines, {
        x: -24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: { trigger: copy, start: "top 92%", once: true },
      });
    });

    return () => motion.revert();
  }, { scope: track });

  return (
    <div ref={track} className="home-tour-track">
      <section className="home-tour blue" aria-labelledby="home-tour-title">
        <div className="home-tour-copy">
          <h2 id="home-tour-title">Request a property tour</h2>
          <p>Explore a Blue Heron home with our team. Choose how you’d like to visit when you send your request.</p>
          <dl className="home-tour-options">
            <div><dt>Online tour</dt><dd>Join a live video call to review floor plans and finishes and ask questions.</dd></div>
            <div><dt>In-person visit</dt><dd>Meet our team for a private tour of the site or display home.</dd></div>
          </dl>
          <Button href={register} style="light">Request a tour</Button>
        </div>
        <Photo
          name="living"
          alt="Illustrative living room with timber finishes and glass doors opening onto a garden"
          className="home-tour-photo"
          sizes="(max-width: 820px) 100vw, 52vw"
        />
      </section>
    </div>
  );
}

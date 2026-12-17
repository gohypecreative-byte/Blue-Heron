"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button, Photo } from "./site";
import { getLenis } from "./smooth-scroll";

const interiors = [
  {
    title: "Kitchens",
    image: "anavrin-gallery-kitchen",
    alt: "Stone kitchen island with timber cabinetry and garden views",
    description: "Explore benchtops, cabinetry and layouts that make everyday cooking and entertaining easier.",
  },
  {
    title: "Bathrooms",
    image: "service-interiors",
    alt: "Stone bathroom vanity, oak cabinetry and brushed metal tapware",
    description: "Choose tiles, vanities and tapware together for a cohesive finish.",
  },
  {
    title: "Joinery",
    image: "living",
    alt: "Built-in timber shelving and storage in a sunlit living room",
    description: "Plan built-in storage and shelving around how you use each room.",
  },
  {
    title: "Lighting",
    image: "banner-home-interiors",
    alt: "A dining table lit by a pendant, wall sconces and natural daylight",
    description: "Combine task lighting with softer ambient fixtures for different times of day.",
  },
];

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Interiors, as a pinned "archive":
 *   1. three image strips wipe down into view as the section scrolls in;
 *   2. once it pins, the strips slide right on their own (a timed animation,
 *      not scrubbed) until only the first image remains as the right-hand
 *      column, uncovering the panel and its heading;
 *   3. from there, each scroll step wipes the next image in and swaps the copy.
 * Image and copy swaps are CSS transitions keyed off the active index, so
 * they finish cleanly even when the scroll stops between steps.
 */
export function HomeInteriors() {
  const section = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const element = section.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const steps = interiors.length;
    const stepAt = (progress: number) => Math.min(steps - 1, Math.max(0, Math.floor(progress * steps)));

    // Desktop: strips intro + pinned archive.
    motion.add("(min-width: 901px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)", () => {
      element.dataset.motion = "strips";
      const strips = gsap.utils.toArray<HTMLElement>(".interiors-strip");
      const intro = gsap.utils.toArray<HTMLElement>(".interiors-heading > *, .interiors-detail, .interiors-index, .interiors-panel > .button");

      // 1. Strips wipe down with the scroll as the section arrives.
      gsap.fromTo(strips, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", stagger: 0.18,
        scrollTrigger: { trigger: element, start: "top 75%", end: "top top", scrub: 0.6 },
      });
      gsap.set(intro, { opacity: 0, y: 60 });

      // 2. Auto slide-aside, played (not scrubbed) when the section pins; reversed if you scroll back above it.
      const slideAside = gsap.timeline({ paused: true })
        .set(".interiors-strips", { autoAlpha: 1 })
        .to(".interiors-strips", { xPercent: 200 / 3, duration: 1.2, ease: "power3.inOut" }, 0)
        .to(intro, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.6)
        .set(".interiors-strips", { autoAlpha: 0 }, 1.2);

      // 3. Pinned: the scroll only drives the item steps.
      const pin = ScrollTrigger.create({
        trigger: element,
        start: "top top",
        end: () => "+=" + window.innerHeight * 3.2,
        pin: ".interiors-stage",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => slideAside.play(),
        onLeaveBack: () => slideAside.reverse(),
        onUpdate: (self) => setActive(stepAt(self.progress)),
      });
      // Landed below the start (e.g. reload mid-page): show the settled state straight away.
      if (pin.progress > 0) slideAside.progress(1);
      trigger.current = pin;

      return () => {
        delete element.dataset.motion;
        trigger.current = null;
      };
    });

    // Phones / short screens: pinned image swaps, no strips.
    motion.add("(max-width: 900px) and (prefers-reduced-motion: no-preference), (max-height: 619px) and (prefers-reduced-motion: no-preference)", () => {
      element.dataset.motion = "pin";
      const pin = ScrollTrigger.create({
        trigger: element,
        start: "top top",
        end: () => "+=" + window.innerHeight * 2.6,
        pin: ".interiors-stage",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => setActive(stepAt(self.progress)),
      });
      trigger.current = pin;
      return () => {
        delete element.dataset.motion;
        trigger.current = null;
      };
    });

    return () => motion.revert();
  }, { scope: section });

  /** Jump to an item: scroll to its step when pinned, otherwise just switch. */
  function show(index: number) {
    const pin = trigger.current;
    if (!pin) {
      setActive(index);
      return;
    }
    const y = pin.start + (pin.end - pin.start) * ((index + 0.5) / interiors.length);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  return <section ref={section} className="home-interiors" aria-labelledby="home-interiors-title">
    <div className="interiors-stage">
      <div className="interiors-panel">
        <div className="interiors-heading">
          <p className="eyebrow">Interiors</p>
          <h2 id="home-interiors-title" className="interiors-title">
            <span>Finished with the same care</span> <span className="accent">as the structure.</span>
          </h2>
        </div>

        <div className="interiors-detail">
          <div className="interiors-items" aria-live="polite">
            {interiors.map(({ title, description }, index) => (
              <article className="interiors-item" key={title} data-active={index === active || undefined} aria-hidden={index !== active || undefined}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>

        <ul className="interiors-index" aria-label="Interior categories">
          {interiors.map(({ title }, index) => (
            <li key={title}>
              <button type="button" aria-current={index === active || undefined} onClick={() => show(index)}>
                <span className="interiors-index-no">{pad(index + 1)}</span>{title}
              </button>
            </li>
          ))}
        </ul>

        <Button href="/interiors">Explore interiors</Button>
      </div>

      <div className="interiors-media">
        {interiors.map(({ title, image, alt }, index) => (
          <div className="interiors-layer" key={title} data-shown={index <= active || undefined} aria-hidden={index !== active || undefined}>
            <Photo name={image} alt={alt} sizes="(max-width: 900px) 100vw, 34vw" />
          </div>
        ))}
      </div>

      <div className="interiors-strips" aria-hidden="true">
        {interiors.slice(0, 3).map(({ title, image }) => (
          <div className="interiors-strip" key={title}><Photo name={image} sizes="34vw" /></div>
        ))}
      </div>
    </div>
  </section>;
}

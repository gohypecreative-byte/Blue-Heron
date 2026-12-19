"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homeServices, promiseLines } from "./content";
import { Photo } from "./site";

const slotNames = ["center", "right", "hidden", "left"] as const;
/** Auto-advance interval for the card carousel: brisk on desktop, calmer on phones. */
const AUTOPLAY_MS = 1250 / 1.5;
const AUTOPLAY_MOBILE_MS = 2800;

export function ServiceCards() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(1);
  const paused = useRef(false);

  // Auto-advance while the section is on screen; pause on hover/focus, hidden tab or reduced motion.
  useEffect(() => {
    const element = section.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.35 });
    observer.observe(element);

    const interval = window.matchMedia("(max-width: 820px)").matches ? AUTOPLAY_MOBILE_MS : AUTOPLAY_MS;
    const timer = window.setInterval(() => {
      if (!visible || paused.current || document.hidden) return;
      setActive((current) => (current + 1) % homeServices.length);
    }, interval);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  function moveWithPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;

    const section = event.currentTarget;
    const { left, width } = section.getBoundingClientRect();
    const offset = ((event.clientX - left) / width - 0.5) * 24;
    section.style.setProperty("--service-pointer-x", `${offset}px`);
  }

  useGSAP(() => {
    if (!section.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".service-cards-title span span", {
        yPercent: 105, duration: 0.95, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".service-cards-title", start: "top 88%", once: true },
      });
    });

    return () => motion.revert();
  }, { scope: section });

  return <section
    ref={section}
    className="section service-cards"
    aria-labelledby="home-services-heading"
    onPointerMove={moveWithPointer}
    onPointerOver={(event) => {
      if (event.pointerType === "mouse") paused.current = !!(event.target as Element).closest(".service-card");
    }}
    onPointerLeave={(event) => {
      paused.current = false;
      event.currentTarget.style.removeProperty("--service-pointer-x");
    }}
    onFocus={() => { paused.current = true; }}
    onBlur={() => { paused.current = false; }}
  >
    <h2 id="home-services-heading" className="service-cards-title">
      {promiseLines.map((line) => <span key={line}><span>{line}{" "}</span></span>)}
    </h2>
    <p className="service-cards-lead">
      Every home and commercial place is shaped around the people who use it — from site selection and architecture through to interiors and handover.
    </p>
    <div id="home-services-gallery" className="service-cards-track" role="region" aria-label="Service gallery">
      {homeServices.map(([title, image, alt, description], index) => {
        const slot = slotNames[(index - active + homeServices.length) % homeServices.length];
        return <article className="service-card" key={title} data-slot={slot} aria-hidden={slot === "hidden" || undefined}>
          <div className="service-card-face">
            <Photo name={image} alt={alt} sizes="(max-width: 600px) 57vw, 42vw" />
            <div className="service-card-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            {slot !== "hidden" && (
              <button
                className="service-card-select"
                type="button"
                tabIndex={slot === "center" ? -1 : undefined}
                aria-label={slot === "center" ? `${title} is centered` : `Center ${title}`}
                onClick={() => setActive(index)}
              >
                {slot !== "center" && <span className="service-card-arrow" aria-hidden="true">{slot === "left" ? "←" : "→"}</span>}
              </button>
            )}
          </div>
        </article>;
      })}
    </div>
    <p className="service-cards-description">
      We develop homes and commercial spaces.<br />
      We also design interiors and partner with landowners.
    </p>
    <span className="service-cards-status" role="status">{homeServices[active][0]} is centered</span>
  </section>;
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { serviceAnchor, services, servicesIntroduction } from "./content";
import { Button, Photo } from "./site";

const panels = [
  { service: services[0], image: "what-we-do-glass-residential", alt: "Illustration of an apartment building with sky-blue glass balconies and pale stone framing" },
  { service: services[1], image: "what-we-do-office-at-dusk", alt: "Low-angle illustration of a blue-glass office building with illuminated interiors at dusk" },
  { service: services[2], image: "what-we-do-plaza-overhead", alt: "Overhead illustration of a stone plaza framed by blue-glass buildings and diagonal shadows", href: "/sell-your-site" },
  { service: services[5], image: "what-we-do-timber-atrium", alt: "Illustration of a sunlit atrium with a timber ceiling, stone staircase and curved glass wall", href: "/interiors" },
];

export function WhatWeDo() {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const element = section.current;
    if (!element) return;
    const stage = element.querySelector<HTMLElement>(".what-we-do-stage");
    const view = element.querySelector<HTMLElement>(".what-we-do-view");
    const track = element.querySelector<HTMLElement>(".what-we-do-track");
    if (!stage || !view || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      element.dataset.motion = "";
      const links = Array.from(track.querySelectorAll<HTMLAnchorElement>(".what-we-do-caption .button"));
      let activeIndex = -1;
      const updateActiveLink = () => {
        const index = Math.round(-Number(gsap.getProperty(track, "x")) / view.clientWidth);
        if (index === activeIndex) return;
        activeIndex = index;
        links.forEach((link, linkIndex) => { link.tabIndex = linkIndex === index ? 0 : -1; });
      };
      updateActiveLink();

      const offset = () => Math.min(200, window.innerWidth * 0.14);
      gsap.from(".what-we-do-intro h2", {
        x: () => -offset(), opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".what-we-do-intro", start: "top 82%", toggleActions: "play none none reverse" },
      });
      gsap.from(".what-we-do-intro p", {
        x: offset, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".what-we-do-intro", start: "top 80%", toggleActions: "play none none reverse" },
      });

      gsap.fromTo(view, { "--entry-inset": "38%" }, {
        "--entry-inset": "17%", ease: "none",
        scrollTrigger: { trigger: stage, start: "top 72%", end: "top top", scrub: 0.65 },
      });

      const slideshow = gsap.timeline({
        onUpdate: updateActiveLink,
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + window.innerHeight * 2.25,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(view, { "--open-inset": "17%", duration: 0.55, ease: "sine.out" })
        .to({}, { duration: 0.32 });

      panels.slice(1).forEach((_, index) => {
        const progress = (index + 1) / (panels.length - 1);
        slideshow
          .to(track, { x: () => (view.clientWidth - track.scrollWidth) * progress, duration: 0.54, ease: "none" })
          .to({}, { duration: progress === 1 ? 0.55 : 0.24 });
      });

      return () => {
        delete element.dataset.motion;
        links.forEach((link) => link.removeAttribute("tabindex"));
      };
    });

    return () => media.revert();
  }, { scope: section });

  return <section ref={section} className="what-we-do" aria-labelledby="what-we-do-title">
    <div className="wrap what-we-do-intro">
      <h2 id="what-we-do-title">What we do</h2>
      <p className="lead">{servicesIntroduction}</p>
    </div>
    <div className="what-we-do-stage">
      <div className="wrap what-we-do-view">
        <div className="what-we-do-track">
          {panels.map(({ service: [title, description], image, alt, href }) => <article className="what-we-do-panel" key={title}>
            <Photo name={image} alt={alt} loading="eager" sizes="(prefers-reduced-motion: reduce) and (min-width: 701px) 44vw, 100vw" />
            <div className="what-we-do-caption">
              <h3>{title}</h3>
              <p>{description}</p>
              <Button href={href ?? "/services#" + serviceAnchor(title)} ariaLabel={"Explore " + title.toLowerCase()}>Explore</Button>
            </div>
          </article>)}
        </div>
      </div>
    </div>
  </section>;
}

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
    const firstCaption = track?.querySelector<HTMLElement>(".what-we-do-caption");
    if (!stage || !view || !track || !firstCaption) return;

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
      gsap.set(track, { force3D: true });
      updateActiveLink();

      const offset = () => Math.min(200, window.innerWidth * 0.14);
      // The heading itself gets the shared word reveal (heading-reveal.tsx).
      gsap.from(".what-we-do-intro p", {
        x: offset, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".what-we-do-intro", start: "top 80%", toggleActions: "play none none reverse" },
      });

      gsap.fromTo(view, { "--entry-inset": "38%" }, {
        "--entry-inset": "17%", ease: "none",
        scrollTrigger: { trigger: stage, start: "top 72%", end: "top top", scrub: 0.65 },
      });

      gsap.timeline({
        onUpdate: updateActiveLink,
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + window.innerHeight * 3.2,
          pin: true,
          // Free, continuous glide: the track follows the scroll 1:1 (Lenis smooths the input,
          // scrub adds a soft catch-up) with no per-panel stops.
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(view, { "--open-inset": "17%", duration: 0.4, ease: "sine.out" })
        .fromTo(firstCaption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28 }, 0.12)
        .to(track, { x: () => view.clientWidth - track.scrollWidth, duration: panels.length - 1, ease: "none" }, 0.4)
        .to({}, { duration: 0.2 });

      return () => {
        delete element.dataset.motion;
        links.forEach((link) => link.removeAttribute("tabindex"));
      };
    });

    return () => media.revert();
  }, { scope: section });

  return <section ref={section} className="what-we-do" aria-labelledby="what-we-do-title">
    <div className="wrap what-we-do-intro">
      <svg className="what-we-do-mark" viewBox="0 0 232 512" aria-hidden="true">
        <path fill="#28566d" d="M0 0 211 122 172 170 0 72Z" />
        <path fill="#81a5b6" d="M172 170 221 142Q232 150 232 165V206L172 241Z" />
        <path fill="#81a5b6" d="M0 142 62 178V206L10 236Q0 228 0 216Z" />
        <path fill="#28566d" d="M10 236 62 206 211 292 172 341 25 256Q14 250 10 236Z" />
        <path fill="#81a5b6" d="M172 341 221 313Q232 321 232 336V377L172 411Z" />
        <path fill="#28566d" d="M0 311 62 347V475L0 512Z" />
      </svg>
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

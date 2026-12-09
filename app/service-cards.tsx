"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homeServices, promiseLines } from "./content";
import { Photo } from "./site";

export function ServiceCards() {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const element = section.current;
    if (!element) return;
    const cards = element.querySelectorAll(".service-card");
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(min-width: 961px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(".service-cards-title span", {
        yPercent: 115,
        rotate: 2,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: element, start: "top 80%", once: true },
      });

      gsap.set(cards, { y: () => window.innerHeight * 0.65, scale: 0.88, autoAlpha: 0, transformOrigin: "50% 100%" });
      gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: () => "+=" + window.innerHeight * 1.5,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }).to(cards, { y: 0, scale: 1, autoAlpha: 1, duration: 1.1, stagger: 0.14, ease: "power2.out" })
        .to({}, { duration: 0.4 });
    });

    motion.add("(max-width: 960px) and (prefers-reduced-motion: no-preference), (max-height: 699px) and (prefers-reduced-motion: no-preference)", () => {
      cards.forEach((card) => gsap.from(card, {
        y: 48,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 92%", once: true },
      }));
    });

    return () => motion.revert();
  }, { scope: section });

  return <section ref={section} className="section muted service-cards" aria-labelledby="home-services-heading">
    <div className="wrap">
      <h2 id="home-services-heading" className="service-cards-title"><span>{promiseLines[0]}<br />{" "}{promiseLines[1]}</span></h2>
      <div className="service-cards-grid">
        {homeServices.map(([title, description, image, alt]) => <article className="service-card" key={title}>
          <Photo name={image} alt={alt} sizes="(max-width: 520px) 89vw, (max-width: 960px) 44vw, (max-width: 1652px) 23vw, 380px" />
          <div className="service-card-copy"><h3>{title}</h3><p>{description}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

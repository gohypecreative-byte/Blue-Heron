"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homeServices, promiseLines } from "./content";
import { Photo } from "./site";

export function ServiceCards() {
  const section = useRef<HTMLElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = gallery.current;
    if (!track) return;

    const updateEdges = () => {
      const start = track.scrollLeft <= 1;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    };
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function moveGallery(direction: -1 | 1) {
    const track = gallery.current;
    if (!track) return;
    const [first, second] = track.querySelectorAll<HTMLElement>(".service-card");
    if (!first || !second) return;
    track.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    if (event.pointerType !== "mouse" || event.button !== 0 || track.scrollWidth <= track.clientWidth) return;
    if (!(event.target instanceof Element) || !event.target.closest(".service-card")) return;

    drag.current = { pointerId: event.pointerId, x: event.clientX, scrollLeft: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
    track.setAttribute("data-dragging", "");
  }

  function dragGallery(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = start.scrollLeft + start.x - event.clientX;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    event.currentTarget.removeAttribute("data-dragging");
  }

  useGSAP(() => {
    const element = section.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".service-cards-title span span", {
        yPercent: 105, duration: 0.95, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".service-cards-title", start: "top 88%", once: true },
      });
      gsap.from(".service-cards-gallery", {
        y: 45, opacity: 0, duration: 0.9, ease: "power2.out",
        scrollTrigger: { trigger: ".service-cards-gallery", start: "top 93%", once: true },
      });
    });

    motion.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".service-card .photo img", { scale: 1.14, yPercent: -5 }, {
        yPercent: 5, ease: "none",
        scrollTrigger: {
          trigger: ".service-cards-gallery", start: "top bottom", end: "bottom top", scrub: 0.7,
        },
      });
    });

    return () => motion.revert();
  }, { scope: section });

  return <section ref={section} className="section service-cards" aria-labelledby="home-services-heading">
    <div className="service-cards-heading">
      <h2 id="home-services-heading" className="service-cards-title">
        {promiseLines.map((line) => <span key={line}><span>{line}{" "}</span></span>)}
      </h2>
      <div className="service-cards-controls">
        <button type="button" aria-label="Previous service" aria-controls="home-services-gallery" onClick={() => moveGallery(-1)} disabled={edges.start}>←</button>
        <button type="button" aria-label="Next service" aria-controls="home-services-gallery" onClick={() => moveGallery(1)} disabled={edges.end}>→</button>
      </div>
    </div>
    <div className="service-cards-gallery">
      <div
        ref={gallery}
        id="home-services-gallery"
        className="service-cards-track"
        role="region"
        aria-label="Service gallery"
        tabIndex={0}
        onPointerDown={startDrag}
        onPointerMove={dragGallery}
        onLostPointerCapture={endDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        {homeServices.map(([title, image, alt]) => <article className="service-card" key={title}>
          <Photo name={image} alt={alt} sizes="(max-width: 600px) 79vw, (max-width: 960px) 42vw, (max-width: 1769px) 26vw, 460px" />
          <h3 className="service-card-copy">{title}</h3>
        </article>)}
      </div>
    </div>
  </section>;
}

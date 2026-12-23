"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./team-banner.module.css";

type TeamSlide = {
  src: string;
  alt: string;
};

const slideDuration = 6000;

export function TeamBanner({ slides }: { slides: TeamSlide[] }) {
  const banner = useRef<HTMLElement>(null);
  const pointerInside = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const element = banner.current;
    if (!element || !playing) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.35 });
    observer.observe(element);

    const timer = window.setInterval(() => {
      if (!visible || pointerInside.current || document.hidden || reducedMotion.matches) return;
      setActive((index) => (index + 1) % slides.length);
    }, slideDuration);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [playing, slides.length]);

  return (
    <section
      ref={banner}
      className={styles.banner}
      aria-label="Illustrative team imagery"
      aria-roledescription="carousel"
      onPointerEnter={(event) => { pointerInside.current = event.pointerType === "mouse"; }}
      onPointerLeave={() => { pointerInside.current = false; }}
    >
      <div className={styles.slides} aria-live={playing ? "off" : "polite"}>
        {slides.map(({ src, alt }, index) => (
          <div key={src} className={styles.slide} data-active={index === active} aria-hidden={index !== active}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
            />
            <Image src={src} alt="" fill sizes="100vw" loading="eager" className={styles.ambient} />
          </div>
        ))}
      </div>
      <button type="button" className={styles.playback} onClick={() => setPlaying((current) => !current)}>
        {playing ? "Pause slideshow" : "Play slideshow"}
      </button>
    </section>
  );
}

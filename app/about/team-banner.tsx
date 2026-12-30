"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./team-banner.module.css";

type TeamSlide = {
  src: string;
  alt: string;
};

const slideDuration = 6000;

export function TeamBanner({ slides, fullBleed = false, label = "Illustrative team imagery" }: { slides: TeamSlide[]; fullBleed?: boolean; label?: string }) {
  const banner = useRef<HTMLElement>(null);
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
      if (!visible || document.hidden || reducedMotion.matches) return;
      setActive((index) => (index + 1) % slides.length);
    }, fullBleed ? 7000 : slideDuration);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [fullBleed, playing, slides.length]);

  return (
    <section
      ref={banner}
      className={styles.banner}
      data-full-bleed-hero={fullBleed || undefined}
      aria-label={label}
      aria-roledescription="carousel"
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
            {!fullBleed && <Image src={src} alt="" fill sizes="100vw" loading="eager" className={styles.ambient} />}
          </div>
        ))}
      </div>
      <button type="button" className={styles.playback} onClick={() => setPlaying((current) => !current)}>
        {playing ? "Pause slideshow" : "Play slideshow"}
      </button>
    </section>
  );
}

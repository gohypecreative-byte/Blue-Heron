"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const poster = "/video/blue-heron-hero-poster.webp";
const frameDuration = 1 / 24;

export function HeroVideo() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const section = hero.current;
    const player = video.current;
    if (!section || !player) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(motionQuery, () => {
      const position = { progress: 0 };
      const seek = () => {
        if (!Number.isFinite(player.duration) || player.seeking) return;

        const lastFrame = Math.round(player.duration / frameDuration) - 1;
        const frame = Math.round(position.progress * lastFrame);
        const time = frame * frameDuration;
        if (Math.abs(player.currentTime - time) >= frameDuration / 2) {
          player.currentTime = time;
        }
      };

      player.addEventListener("loadedmetadata", seek);
      player.addEventListener("seeked", seek);
      player.preload = "auto";
      player.src = window.matchMedia("(max-width: 700px)").matches
        ? "/video/blue-heron-hero-mobile.mp4"
        : "/video/blue-heron-hero.mp4";

      gsap.to(position, {
        progress: 1,
        ease: "none",
        onUpdate: seek,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + section.offsetHeight * 1.5,
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
          refreshPriority: 1,
        },
      });

      return () => {
        player.removeEventListener("loadedmetadata", seek);
        player.removeEventListener("seeked", seek);
        player.removeAttribute("src");
        player.preload = "none";
        player.load();
      };
    });

    return () => motion.revert();
  }, { scope: hero });

  return <section ref={hero} className="hero-video" aria-label="Blue Heron development film">
    <link rel="preload" as="image" href={poster} fetchPriority="high" />
    <video
      ref={video}
      poster={poster}
      preload="none"
      muted
      playsInline
      aria-hidden="true"
    />
  </section>;
}

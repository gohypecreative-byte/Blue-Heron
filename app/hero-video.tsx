"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const poster = "/video/blue-heron-hero-poster.webp";
const frameDuration = 1 / 24;
const minimumIntroTime = 1050;
const maximumIntroTime = 2800;

export function HeroVideo() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = hero.current;
    const player = video.current;
    const overlay = intro.current;
    if (!section || !player || !overlay) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(motionQuery, () => {
      const introStarted = performance.now();
      const reveal = () => overlay.setAttribute("data-complete", "");
      const fallback = window.setTimeout(reveal, maximumIntroTime);
      let revealTimer: number | undefined;
      const onMediaReady = () => {
        window.clearTimeout(revealTimer);
        revealTimer = window.setTimeout(reveal, Math.max(0, minimumIntroTime - (performance.now() - introStarted)));
      };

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
      player.addEventListener("loadeddata", onMediaReady, { once: true });
      player.addEventListener("error", onMediaReady, { once: true });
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
        window.clearTimeout(fallback);
        window.clearTimeout(revealTimer);
        reveal();
        player.removeEventListener("loadeddata", onMediaReady);
        player.removeEventListener("error", onMediaReady);
        player.removeEventListener("loadedmetadata", seek);
        player.removeEventListener("seeked", seek);
        player.removeAttribute("src");
        player.preload = "none";
        player.load();
      };
    });

    return () => motion.revert();
  }, { scope: hero });

  return <>
    <link rel="preload" as="image" href={poster} fetchPriority="high" />
    <section ref={hero} className="hero-video" aria-label="Blue Heron development film">
      <video
        ref={video}
        poster={poster}
        preload="none"
        muted
        playsInline
        aria-hidden="true"
      />
    </section>
    <div ref={intro} className="hero-intro" role="status" aria-label="Loading Blue Heron">
      <noscript><style>{".hero-intro{display:none}"}</style></noscript>
      <div className="hero-intro-brand" aria-hidden="true">
        <Image src="/blue-heron-logo.svg" width={590} height={128} alt="" unoptimized preload />
        <span className="hero-intro-line" />
      </div>
    </div>
  </>;
}

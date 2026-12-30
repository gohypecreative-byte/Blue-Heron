"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { frameSequenceEnd } from "./home-frame-sequence";

/**
 * Scrolling through the hero flies the BH mark and the BLUE HERON wordmark up into the header's
 * logo slot (mark onto the logo's symbol, wordmark onto its name), then the real logo swaps in. From
 * there the logo is the normal nav logo (links home, hides/shows with the header).
 *
 * Both pieces move within the sticky final frame. Reduced-motion users keep the static
 * hero and the header logo throughout.
 */
export function HomeBrandDock() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-brand-hero");
    const track = hero?.closest<HTMLElement>(".home-frame-sequence");
    const screen = hero?.parentElement;
    const scene = hero?.querySelector<HTMLElement>(".home-brand-scene");
    const wordmark = hero?.querySelector<HTMLElement>(".home-brand-wordmark");
    const header = document.querySelector<HTMLElement>(".header");
    const logo = header?.querySelector<HTMLElement>(".brand img");
    if (!hero || !track || !screen || !scene || !wordmark || !header || !logo) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      hero.setAttribute("data-dock", "");
      const centre = { xPercent: -50, yPercent: -50 };
      gsap.set([scene, wordmark], centre);

      // The logo image (428×416) has the symbol in its upper part and the name near the bottom.
      const slot = () => {
        const r = logo.getBoundingClientRect();
        const top = r.top - header.getBoundingClientRect().top; // ignore the header's hide offset
        return { left: r.left, top, width: r.width, height: r.height };
      };
      // The overlay is viewport-sized while sticky, so its offsets match the header coordinates.
      const toward = (el: HTMLElement, cx: number, cy: number) => ({ x: cx - el.offsetLeft, y: cy - el.offsetTop });

      const sceneTo = () => {
        const s = slot();
        return { ...toward(scene, s.left + s.width * 0.5, s.top + s.height * 0.4), scale: (s.height * 0.5) / (scene.offsetHeight || 1) };
      };
      const wordTo = () => {
        const s = slot();
        return { ...toward(wordmark, s.left + s.width * 0.5, s.top + s.height * 0.82), scale: (s.width * 0.82) / (wordmark.offsetWidth || 1) };
      };
      // Resolved width of the wordmark's middle (gap) column, in px.
      const gap = () => getComputedStyle(wordmark).gridTemplateColumns.split(" ")[1] ?? "0px";

      const timeline = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: track,
          start: () => `top+=${(track.offsetHeight - screen.offsetHeight) * (frameSequenceEnd + 0.02)} top`,
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            hero.toggleAttribute("data-docked", self.progress > 0.995);
          },
        },
      });
      timeline
        .fromTo(hero, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0)
        .fromTo(scene, { x: 0, y: 0, scale: 1 }, { x: () => sceneTo().x, y: () => sceneTo().y, scale: () => sceneTo().scale, duration: 0.65 }, 0.35)
        .fromTo(wordmark, { x: 0, y: 0, scale: 1, "--dock-gap": () => gap() }, { x: () => wordTo().x, y: () => wordTo().y, scale: () => wordTo().scale, "--dock-gap": "0px", duration: 0.65 }, 0.35);

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      return () => {
        window.removeEventListener("load", refresh);
        timeline.scrollTrigger?.kill();
        timeline.kill();
        gsap.set([scene, wordmark], { clearProps: "all" });
        hero.removeAttribute("data-docked");
        hero.removeAttribute("data-dock");
      };
    });

    return () => media.revert();
  }, []);

  return null;
}

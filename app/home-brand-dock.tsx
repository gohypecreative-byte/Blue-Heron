"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

/**
 * Scrolling through the hero flies the big BH mark and the BLUE HERON wordmark up into the
 * header's logo slot: the mark lands where the logo's symbol sits, the wordmark closes its gap
 * and lands where the logo's name sits, then the real header logo swaps in on landing. From
 * there the logo is the normal nav logo (links home, hides/shows with the header).
 *
 * Both pieces are made `position: fixed` (via [data-dock] on the hero) so they can leave the
 * hero. Reduced-motion users keep the static hero and the header logo throughout.
 */
export function HomeBrandDock() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-brand-hero");
    const scene = hero?.querySelector<HTMLElement>(".home-brand-scene");
    const wordmark = hero?.querySelector<HTMLElement>(".home-brand-wordmark");
    const header = document.querySelector<HTMLElement>(".header");
    const logo = header?.querySelector<HTMLElement>(".brand img");
    if (!hero || !scene || !wordmark || !header || !logo) return;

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
      // Fixed elements centred on (offsetLeft, offsetTop) by the -50% offsets above.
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
          trigger: hero,
          start: "top top",
          end: () => `+=${hero.offsetHeight * 0.8}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => hero.toggleAttribute("data-docked", self.progress > 0.995),
        },
      });
      timeline
        .fromTo(scene, { x: 0, y: 0, scale: 1 }, { x: () => sceneTo().x, y: () => sceneTo().y, scale: () => sceneTo().scale, duration: 1 }, 0)
        .fromTo(wordmark, { x: 0, y: 0, scale: 1, "--dock-gap": () => gap() }, { x: () => wordTo().x, y: () => wordTo().y, scale: () => wordTo().scale, "--dock-gap": "0px", duration: 1 }, 0);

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

"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

/**
 * Word-by-word masked reveal for home section headings: each word rises from
 * behind its own mask with a slight tilt, staggered, when the heading scrolls
 * into view. Headings that already animate as part of a pinned section
 * (story, tour, interiors, service cards) are deliberately left out.
 */
const HEADINGS = [
  ".what-we-do-intro h2",
  ".home-projects h2",
  ".sydney-banner h2",
  ".home-faq h2",
  ".home-reviews h2",
  ".home-journal h2",
].join(", ");

/** Wrap every word in the element's text nodes (nested spans keep their styling). */
function splitWords(heading: HTMLElement) {
  const words: HTMLElement[] = [];
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  for (const node of textNodes) {
    const parts = (node.textContent ?? "").split(/(\s+)/);
    const fragment = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        continue;
      }
      const mask = document.createElement("span");
      mask.className = "hr-mask";
      const word = document.createElement("span");
      word.className = "hr-word";
      word.textContent = part;
      mask.append(word);
      fragment.append(mask);
      words.push(word);
    }
    node.replaceWith(fragment);
  }
  return words;
}

export function HeadingReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const originals = new Map<HTMLElement, string>();
    const tweens: gsap.core.Tween[] = [];

    for (const heading of document.querySelectorAll<HTMLElement>(HEADINGS)) {
      originals.set(heading, heading.innerHTML);
      const words = splitWords(heading);
      tweens.push(gsap.from(words, {
        yPercent: 115,
        rotate: 5,
        opacity: 0,
        transformOrigin: "0% 100%",
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: heading, start: "top 86%", once: true },
      }));
    }

    return () => {
      tweens.forEach((tween) => tween.scrollTrigger?.kill());
      tweens.forEach((tween) => tween.kill());
      originals.forEach((html, heading) => { heading.innerHTML = html; });
    };
  }, []);

  return null;
}

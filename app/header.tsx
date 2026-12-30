"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { navigation, register } from "./content";
import { getLenis } from "./smooth-scroll";

const primaryHrefs = ["/", "/about", "/services", "/interiors", "/projects"];
const primaryLinks = navigation.filter(([, href]) => primaryHrefs.includes(href));
const secondaryLinks = [...navigation.filter(([, href]) => !primaryHrefs.includes(href)), ["Register interest", register]];
const tertiaryLinks = [["Sell your site", "/sell-your-site"], ["Privacy policy", "/privacy-policy"], ["Terms of use", "/terms-of-use"]];

/** A word whose letters roll up to a fresh copy on hover (each letter slightly after the last). */
function RollingWord({ text }: { text: string }) {
  return <span className="roll">
    {[...text].map((char, index) => (
      <span className="roll-char" key={index} aria-hidden="true" style={{ "--l": index } as CSSProperties}>
        <span>{char === " " ? "\u00a0" : char}</span>
        <span>{char === " " ? "\u00a0" : char}</span>
      </span>
    ))}
  </span>;
}

export function Header() {
  const pathname = usePathname();
  return <SiteHeader key={pathname} pathname={pathname} />;
}

function SiteHeader({ pathname }: { pathname: string }) {
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const home = pathname === "/";
  const overlayHero = home || pathname === "/about";

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    const hero = home ? document.querySelector(".air-hero, .home-brand-hero") : null;
    const sequence = home ? document.querySelector(".home-frame-sequence") : null;
    let lastPosition = Math.max(0, window.scrollY);
    let frame = 0;

    function update() {
      frame = 0;
      if (!element) return;

      const position = Math.max(0, window.scrollY);
      const distance = position - lastPosition;
      // On the home page keep the header in view while the hero is on screen, so the hero's
      // logo can be seen docking into it (home-brand-dock.tsx).
      const inHero = (hero?.getBoundingClientRect().bottom ?? 0) > 0 || (sequence?.getBoundingClientRect().bottom ?? 0) > 0;
      if (inHero) {
        element.removeAttribute("data-hidden");
        lastPosition = position;
      } else if (Math.abs(distance) >= 6 || (position === 0 && distance < 0)) {
        element.toggleAttribute("data-hidden", distance > 0);
        lastPosition = position;
      }

      if (hero) {
        element.toggleAttribute("data-past-hero", hero.getBoundingClientRect().bottom < element.offsetHeight);
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);

  // While the full-screen menu is open: Escape closes it and the page behind can't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      getLenis()?.start();
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => href === "/" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
  const close = () => setOpen(false);

  return <header ref={header} className="header" data-home={home || undefined} data-overlay-hero={overlayHero || undefined} data-menu-open={open || undefined}><div className="wrap header-inner">
    <Link href="/" className="brand" aria-label="Blue Heron Developments home" onClick={() => setOpen(false)}><Image src="/blue-heron-logo-stacked-black.svg" width={428} height={416} alt="Blue Heron Developments" unoptimized preload /></Link>
    <div className="header-actions">
      <Link href={register} className="button desktop-register" onClick={close}>Register interest</Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span className="menu-toggle-label">{open ? "Close" : "Menu"}</span>
        <span className="menu-toggle-icon" aria-hidden="true"><span /><span /></span>
      </button>
    </div>
    <div id="main-nav" className="menu-overlay" data-open={open || undefined} aria-hidden={!open} inert={!open} data-lenis-prevent>
      <div className="wrap menu-overlay-body">
        <nav className="menu-primary" aria-label="Main">
          {primaryLinks.map(([label, href], index) => (
            <Link href={href} key={href} className="menu-primary-link" aria-label={label} aria-current={isActive(href) ? "page" : undefined} onClick={close} style={{ "--i": index } as CSSProperties}>
              <RollingWord text={label} />
            </Link>
          ))}
        </nav>
        <div className="menu-secondary" style={{ "--i": primaryLinks.length } as CSSProperties}>
          <p className="menu-eyebrow">Explore</p>
          <nav aria-label="More pages">
            {secondaryLinks.map(([label, href]) => (
              <Link href={href} key={href} className="menu-secondary-link" aria-current={isActive(href) ? "page" : undefined} onClick={close}>{label}</Link>
            ))}
          </nav>
          <div className="menu-tertiary">
            {tertiaryLinks.map(([label, href]) => <Link href={href} key={href} onClick={close}>{label}</Link>)}
          </div>
        </div>
        <div className="menu-footer">
          <span>Patient by nature. Precise by design.</span>
        </div>
      </div>
    </div>
  </div></header>;
}

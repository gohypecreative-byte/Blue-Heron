"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, register } from "./content";

export function Header() {
  const pathname = usePathname();
  return <SiteHeader key={pathname} pathname={pathname} />;
}

function SiteHeader({ pathname }: { pathname: string }) {
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const home = pathname === "/";

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    const hero = home ? document.querySelector(".air-hero, .home-brand-hero") : null;
    let lastPosition = Math.max(0, window.scrollY);
    let frame = 0;

    function update() {
      frame = 0;
      if (!element) return;

      const position = Math.max(0, window.scrollY);
      const distance = position - lastPosition;
      // On the home page keep the header in view while the hero is on screen, so the hero's
      // logo can be seen docking into it (home-brand-dock.tsx).
      const inHero = !!hero && hero.getBoundingClientRect().bottom > 0;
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

  return <header ref={header} className="header" data-home={home || undefined} data-menu-open={open || undefined}><div className="wrap header-inner">
    <Link href="/" className="brand" aria-label="Blue Heron Developments home" onClick={() => setOpen(false)}><Image src="/blue-heron-logo-stacked-black.svg" width={428} height={416} alt="Blue Heron Developments" unoptimized preload /></Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /><span /></button>
    <nav id="main-nav" aria-label="Main" className={open ? "nav open" : "nav"} data-lenis-prevent>
      {navigation.map(([label, href]) => {
        const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
        return <Link href={href} key={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
      })}
      <Link href={register} className="button mobile-register" onClick={() => setOpen(false)}>Register interest</Link>
    </nav>
    <Link href={register} className="button desktop-register">Register interest</Link>
  </div></header>;
}

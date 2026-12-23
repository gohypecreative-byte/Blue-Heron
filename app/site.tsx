import Image from "next/image";
import type { ImageProps } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { register } from "./content";

export { Header } from "./header";

export function Section({ children, tone = "", className = "", id }: { children: ReactNode; tone?: string; className?: string; id?: string }) {
  return <section id={id} className={["section", tone, className].join(" ")}><div className="wrap">{children}</div></section>;
}

export function Photo({ name, alt = "", className = "", eager = false, loading, sizes = "(max-width: 700px) 90vw, (max-width: 1200px) 50vw, 640px", quality }: { name?: string; alt?: string; className?: string; eager?: boolean; loading?: ImageProps["loading"]; sizes?: string; quality?: number }) {
  return <div className={"photo " + className}>{name && <Image src={"/images/" + name + ".webp"} alt={alt} fill sizes={sizes} quality={quality} preload={eager} loading={eager ? undefined : loading} />}</div>;
}

export function Button({ href, children, style = "", ariaLabel }: { href: string; children: ReactNode; style?: string; ariaLabel?: string }) {
  return <Link className={"button " + style} href={href} aria-label={ariaLabel}>{children}</Link>;
}

export function Arrow({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="arrow">{children} →</Link>;
}

export function PageHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <hgroup className="page-heading"><h1>{title}</h1><p>{subtitle}</p></hgroup>;
}

export function Intro({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return <Section className="intro"><PageHeading title={title} subtitle={subtitle} />{children}</Section>;
}

export function TextCards({ items, count = 4 }: { items: string[][]; count?: number }) {
  return <div className={"grid cols-" + count}>{items.map(([title, copy]) => <article className="line-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>;
}

export function Footer() {
  const columns = [
    ["Explore", ["About us", "/about"], ["Services", "/services"], ["Interiors", "/interiors"], ["Blog", "/blog"]],
    ["Projects", ["Current", "/projects?status=current"], ["Upcoming", "/projects?status=upcoming"], ["Completed", "/projects?status=completed"], ["Book a walkthrough", register]],
    ["Company", ["Sell your site", "/sell-your-site"], ["Careers", "/careers"], ["Contact us", "/contact"], ["Sitemap", "/sitemap"]],
  ] as const;
  return <footer className="site-footer"><div className="footer-panel">
    <div className="footer-top">
      <Link href="/" className="footer-brand" aria-label="Blue Heron Developments home">
        <Image src="/blue-heron-logo-stacked-black.svg" width={428} height={416} alt="Blue Heron Developments" unoptimized />
      </Link>
      <a className="footer-back-to-top" href="#top" aria-label="Back to top">↑</a>
    </div>
    <div className="grid cols-4 footer-grid">
      {columns.map(([label, ...links]) => <div key={label}><h3 className="eyebrow">{label}</h3>{links.map(([text, href]) => <Link href={href} key={text}>{text}</Link>)}</div>)}
      <div><h3 className="eyebrow">Contact</h3><span>[Office address], NSW</span><span>[Phone]</span><span>[Email]@blueheron.com.au</span></div>
    </div>
    <div className="footer-base"><span>© 2026 Blue Heron Developments Pty Ltd · ABN [ABN]</span><span>Websites by <strong>Go Hype Media</strong></span><div><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-of-use">Terms of use</Link></div></div>
  </div></footer>;
}

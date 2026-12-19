import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer, Header } from "./site";
import { SmoothScroll } from "./smooth-scroll";
import TowerBackground from "../public/blueheron-tower/blueheron-tower/TowerBackground";
import "lenis/dist/lenis.css";
import "./globals.css";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const onest = localFont({
  src: [
    { path: "./fonts/Onest-Regular.ttf", weight: "400" },
    { path: "./fonts/Onest-Medium.ttf", weight: "500" },
  ],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = { title: { default: "Blue Heron Developments", template: "%s | Blue Heron Developments" }, description: "Blue Heron Developments creates homes and commercial places across Sydney and regional NSW.", icons: { icon: "/blue-heron-icon.png" } };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const adobeFontsProject = process.env.ADOBE_FONTS_PROJECT_ID;

  return <html lang="en-AU" className={`${inter.variable} ${onest.variable}`}>
    <body>
      {adobeFontsProject && /^[a-z0-9]+$/i.test(adobeFontsProject) && (
        <link rel="stylesheet" href={`https://use.typekit.net/${adobeFontsProject}.css`} precedence="default" />
      )}
      <SmoothScroll />
      <TowerBackground
        className="tower-background-layer"
        offsetX={-6.4}
        scrollDriven={false}
        spinSpeed={0.4}
        colors={{ slab: "#cbd5e1", column: "#475569", glass: "#94a3b8", grid: "#cbd5e1" }}
      />
      <Header />
      {children}
      <Footer />
    </body>
  </html>;
}

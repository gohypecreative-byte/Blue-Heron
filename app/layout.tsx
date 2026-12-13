import type { Metadata } from "next";
import { Footer, Header } from "./site";
import { SmoothScroll } from "./smooth-scroll";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = { title: { default: "Blue Heron Developments", template: "%s | Blue Heron Developments" }, description: "Blue Heron Developments creates homes and commercial places across Sydney and regional NSW.", icons: { icon: "/blue-heron-icon.png" } };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const adobeFontsProject = process.env.ADOBE_FONTS_PROJECT_ID;

  return <html lang="en-AU">
    <body>
      {adobeFontsProject && /^[a-z0-9]+$/i.test(adobeFontsProject) && (
        <link rel="stylesheet" href={`https://use.typekit.net/${adobeFontsProject}.css`} precedence="default" />
      )}
      <SmoothScroll />
      <Header />
      {children}
      <Footer />
    </body>
  </html>;
}

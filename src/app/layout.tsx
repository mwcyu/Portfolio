import type { Metadata } from "next";
import { Archivo, Fraunces, Google_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "@/styles/tokens.css";
import "./globals.css";
import { GrainFilter } from "@/components/art/GrainFilter";
import { Dock } from "@/components/chrome/Dock";
import { SkipLink } from "@/components/chrome/SkipLink";
import { TopBar } from "@/components/chrome/TopBar";
import { site, siteUrl } from "@/content/site";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { ThemeObserver } from "@/motion/ThemeObserver";

const sans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
});
const serif = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif" });
// a variable Google font loads one style at a time
const serifItalic = Fraunces({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-serif-italic",
});
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, ${site.role}`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${serifItalic.variable} ${wide.variable}`}>
      <body>
        <GrainFilter />
        <div id="frame">
          {/* inside the frame, so it goes inert with the page while the projects overlay is open */}
          <SkipLink />
          <TopBar />
          {children}
        </div>
        <Dock />
        <SmoothScroll />
        <ThemeObserver />
      </body>
    </html>
  );
}

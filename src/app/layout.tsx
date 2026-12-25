import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { SoundProvider } from "@/components/providers/sound";
import { InkFilters } from "@/components/doodle/ink-filters";
import { Dock } from "@/components/chrome/dock";
import { Cursor } from "@/components/chrome/cursor";
import { EasterEgg } from "@/components/chrome/easter-egg";
import { site } from "@/content/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s · ${site.name}` },
  description: site.tagline,
  other: {
    "darkreader-lock": "true",
  },
};

export const viewport: Viewport = { themeColor: "#F6F4EF" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${hand.variable}`}>
      <body className="min-h-dvh text-ink">
        <SoundProvider>
          <SmoothScroll>
            <InkFilters />
            {children}
            <Dock />
            <Cursor />
            <EasterEgg />
            <div className="grain" aria-hidden />
          </SmoothScroll>
        </SoundProvider>
      </body>
    </html>
  );
}

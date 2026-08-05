import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SiteBackground } from "@/components/layout/site-background";
import { site } from "@/lib/guild-data";

import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: "%s — RAISE Guild",
  },
  description: site.description,
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${orbitron.variable} ${rajdhani.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <noscript>
          {/* Reveal/Stagger serialize their hidden initial state into SSR HTML;
              without JS the animations never run, so force content visible. */}
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <SiteBackground />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

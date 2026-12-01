import type { Metadata } from "next";
import localFont from "next/font/local";
import { ReactLenis } from "lenis/react";
import { site } from "@/lib/site";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import "./globals.css";

const sans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument-sans",
  weight: "400 500",
});

const serif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", style: "normal", weight: "400" },
    { path: "./fonts/instrument-serif-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-instrument-serif",
});

const mono = localFont({
  src: "./fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  weight: "400",
});


export const metadata: Metadata = {
  title: `${site.name}, Software Developer`,
  description: `${site.name} is a ${site.role} in ${site.city}, Namibia, and the founder of Asiliforge.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <ReactLenis root options={{ anchors: true }} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

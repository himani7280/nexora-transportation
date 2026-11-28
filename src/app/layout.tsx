import type { Metadata } from "next";
import "./globals.css";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  activeTemplate,
  getSiteChrome,
  nexoraFonts,
  type SiteChromeVariantKey,
} from "@/data/nexoraData";

const topbarVariant = activeTemplate.shared.Topbar as SiteChromeVariantKey;
const navbarVariant = activeTemplate.shared.Navbar as SiteChromeVariantKey;
const footerVariant = activeTemplate.shared.Footer as SiteChromeVariantKey;
const chrome = getSiteChrome(navbarVariant);

export const metadata: Metadata = {
  title: chrome.metadata.title,
  description: chrome.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth snap-y snap-proximity scroll-pt-14 sm:scroll-pt-16 lg:scroll-pt-[68px]"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={nexoraFonts.stylesheet} rel="stylesheet" />
      </head>
      <body
        className={`bg-white ${nexoraFonts.classes.body} text-neutral-950 antialiased selection:bg-red-600 selection:text-white`}
      >
        <Topbar variant={topbarVariant} />
        <Navbar variant={navbarVariant} />
        <main>{children}</main>
        <Footer variant={footerVariant} />
      </body>
    </html>
  );
}

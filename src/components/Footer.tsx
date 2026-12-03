"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ChevronsUp } from "lucide-react";
import {
  getImageUrl,
  getSiteChrome,
  nexoraFonts,
  type SiteChromeVariantKey,
} from "@/data/nexoraData";
import { scrollToSection } from "@/utils/scrollToSection";

const RING_RADIUS = 17;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface FooterProps {
  variant?: SiteChromeVariantKey;
}

export default function Footer({ variant = "NexoraSiteChrome1" }: FooterProps) {
  const { brand, footer, header, scrollToTop: scrollMeta } =
    getSiteChrome(variant);
  const footerLogoSrc = getImageUrl(footer.logo);

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <footer className="border-t border-white/10 bg-black text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 pb-3.5 pt-8 sm:px-6 sm:pb-4 sm:pt-10 lg:pb-4 lg:pt-11">
        {/* Footer columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-2 sm:gap-9 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          {/* Brand logo */}
          <div className="col-span-2 flex shrink-0 flex-col items-start justify-start sm:col-span-1">
            <Link
              href={header.homeHref}
              onClick={(e) => scrollToSection(e, header.homeHref)}
              className="inline-flex shrink-0 items-center transition-transform duration-500 hover:-rotate-2"
            >
              <img
                src={footerLogoSrc}
                alt={footer.logoAlt}
                className="h-16 w-auto object-contain sm:h-20 md:h-24 lg:h-28"
              />
            </Link>
          </div>

          {/* Quick links */}
          <div className="min-w-0 shrink-0">
            <h3
              className={`${nexoraFonts.classes.heading} text-sm font-extrabold tracking-[0.16em] text-red-500 uppercase`}
            >
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-bold tracking-wide text-neutral-300 uppercase">
              {footer.quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="transition-colors hover:text-red-500"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore links */}
          <div className="min-w-0 shrink-0">
            <h3
              className={`${nexoraFonts.classes.heading} text-sm font-extrabold tracking-[0.16em] text-red-500 uppercase`}
            >
              {footer.exploreTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-bold tracking-wide text-neutral-300 uppercase">
              {footer.exploreLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="transition-colors hover:text-red-500"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="col-span-2 sm:col-span-1 lg:max-w-[270px]">
            <h3
              className={`${nexoraFonts.classes.heading} text-sm font-extrabold tracking-[0.16em] text-red-500 uppercase`}
            >
              {footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-3 text-sm font-semibold text-neutral-300">
              <a
                href={brand.phoneHref}
                className="group flex items-center gap-2.5 transition-colors hover:text-red-500"
              >
                <Phone className="h-4 w-4 shrink-0 text-red-500 transition-transform duration-300 group-hover:rotate-12" />
                <span>{brand.phone}</span>
              </a>
              <a
                href={brand.emailHref}
                className="group flex items-center gap-2.5 transition-colors hover:text-red-500"
              >
                <Mail className="h-4 w-4 shrink-0 text-red-500 transition-transform duration-300 group-hover:-rotate-12" />
                <span>{brand.email}</span>
              </a>
              <p className="group flex items-start gap-2.5 leading-relaxed text-neutral-400">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-red-500 transition-transform duration-300 group-hover:rotate-12" />
                <span>{brand.fullAddress}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-3 text-center text-sm text-neutral-400 sm:mt-7 sm:flex-row sm:text-left">
          <p>
            Copyright &copy; {new Date().getFullYear()} {footer.copyrightCompany}{" "}
            &bull; {footer.designedByPrefix}{" "}
            <a
              href={footer.designedByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-red-500 transition-colors hover:text-red-400 hover:underline"
            >
              {footer.designedByName}
            </a>
          </p>

          {/* Scroll to top dial */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={scrollMeta.ariaLabel}
            className="group relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-950 transition-transform duration-300 hover:scale-110"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-red-600/35 animate-[spin_16s_linear_infinite]"
            />

            <svg
              viewBox="0 0 40 40"
              className="h-10 w-10 -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2.2"
              />
              <circle
                cx="20"
                cy="20"
                r={RING_RADIUS}
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-150 ease-out"
              />
            </svg>

            <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-red-500 shadow-inner transition-all duration-300 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-600/40">
              <ChevronsUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

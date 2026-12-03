"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  getImageUrl,
  getSiteChrome,
  type SiteChromeVariantKey,
} from "@/data/nexoraData";
import { scrollToSection } from "@/utils/scrollToSection";

interface NavbarProps {
  variant?: SiteChromeVariantKey;
}

export default function Navbar({ variant = "NexoraSiteChrome1" }: NavbarProps) {
  const { brand, header } = getSiteChrome(variant);
  const logoSrc = getImageUrl(header.logo);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    header.navLinks[0]?.href ?? "#home"
  );

  // Track navbar shadow and active section on scroll
  useEffect(() => {
    const trackedHrefs = [
      ...header.navLinks.map((item) => item.href),
      header.cta.href,
    ];

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 40) {
        setActiveHref(header.navLinks[0]?.href ?? "#home");
        return;
      }

      const headerHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 69;
      const triggerY = y + headerHeight + 24;
      let current = header.navLinks[0]?.href ?? "#home";

      for (const href of trackedHrefs) {
        if (!href.startsWith("#")) continue;
        const el = document.getElementById(href.slice(1));
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + y;
        if (sectionTop <= triggerY) {
          current = href;
        }
      }

      setActiveHref(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [header.navLinks, header.cta.href]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <nav
          aria-label={header.navAriaLabel}
          className={`transition-all duration-300 ${
            scrolled
              ? "border-b border-neutral-200 bg-white/95 shadow-lg shadow-black/5 backdrop-blur-md"
              : "border-b border-neutral-200 bg-white"
          }`}
        >
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 overflow-hidden px-4 sm:h-16 sm:px-6 lg:h-[68px]">
            {/* Brand logo */}
            <Link
              href={header.homeHref}
              onClick={(e) => {
                setActiveHref(header.homeHref);
                scrollToSection(e, header.homeHref);
              }}
              className="flex shrink-0 items-center focus:outline-none"
            >
              <img
                src={logoSrc}
                alt={header.logoAlt}
                className="h-[58px] w-auto max-w-none object-contain sm:h-[70px] lg:h-[52px] xl:h-[78px]"
              />
            </Link>

            {/* Desktop navigation (xl+) */}
            <ul className="hidden items-center gap-1 xl:flex">
              {header.navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        setActiveHref(item.href);
                        scrollToSection(e, item.href);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-red-50 text-red-600"
                          : "text-neutral-900 hover:bg-red-50 hover:text-red-600"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-red-600"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Compact desktop navigation (lg) */}
            <ul className="hidden items-center gap-0.5 lg:flex xl:hidden">
              {header.navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        setActiveHref(item.href);
                        scrollToSection(e, item.href);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative whitespace-nowrap rounded-md px-1.5 py-1.5 text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-red-50 text-red-600"
                          : "text-neutral-900 hover:bg-red-50 hover:text-red-600"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1.5 bottom-0.5 h-0.5 rounded-full bg-red-600"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* CTA and menu toggle */}
            <div className="flex shrink-0 items-center gap-2.5">
              <a
                href={header.cta.href}
                onClick={(e) => {
                  setActiveHref(header.cta.href);
                  scrollToSection(e, header.cta.href);
                }}
                className={`group hidden shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-extrabold tracking-wide text-white uppercase shadow-md transition-all sm:inline-flex xl:px-5 xl:py-3 ${
                  activeHref === header.cta.href
                    ? "bg-black shadow-black/20 ring-2 ring-red-600"
                    : "bg-red-600 shadow-red-600/20 hover:bg-black"
                }`}
              >
                <span>{header.cta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45 xl:h-4 xl:w-4" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={header.toggleMenuAriaLabel}
                aria-expanded={mobileOpen}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-black transition-all duration-300 hover:border-red-600 hover:text-red-600 lg:hidden ${
                  mobileOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile drawer backdrop */}
      <div
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label={header.mobileNavAriaLabel}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[272px] max-w-[82vw] flex-col justify-between border-r border-neutral-200 bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex h-14 items-center justify-between overflow-hidden border-b border-neutral-200 px-4">
          <Link
            href={header.homeHref}
            onClick={(e) => {
              setActiveHref(header.homeHref);
              setMobileOpen(false);
              scrollToSection(e, header.homeHref);
            }}
            className="flex shrink-0 items-center"
          >
            <img
              src={logoSrc}
              alt={brand.name}
              className="h-[54px] w-auto max-w-none object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label={header.closeMenuAriaLabel}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-black transition-all duration-300 hover:rotate-90 hover:border-red-600 hover:text-red-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col space-y-1">
            {header.navLinks.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      setActiveHref(item.href);
                      setMobileOpen(false);
                      scrollToSection(e, item.href);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg border-l-2 px-3 py-2.5 text-sm font-bold transition-all ${
                      isActive
                        ? "border-red-600 bg-red-50 text-red-600"
                        : "border-transparent text-neutral-900 hover:border-red-600 hover:bg-red-50 hover:text-red-600"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 ${
                        isActive ? "text-red-600" : "text-neutral-400"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Drawer footer */}
        <div className="flex flex-col gap-2.5 border-t border-neutral-200 bg-neutral-50 px-4 py-4">
          <a
            href={header.cta.href}
            onClick={(e) => {
              setActiveHref(header.cta.href);
              setMobileOpen(false);
              scrollToSection(e, header.cta.href);
            }}
            className="group flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-3 text-sm font-extrabold tracking-wide text-white uppercase shadow-md shadow-red-600/20 transition-all hover:bg-black"
          >
            <span>{header.cta.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
          <p className="text-center text-sm font-semibold text-neutral-600">
            {header.dispatchPrefix} {brand.phone}
          </p>
        </div>
      </aside>
    </>
  );
}

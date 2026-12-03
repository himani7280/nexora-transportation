"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/CountUp";
import {
  getAboutVariant,
  getImageUrl,
  nexoraFonts,
  type AboutVariantKey,
} from "@/data/nexoraData";
import { scrollToSection } from "@/utils/scrollToSection";

interface AboutSectionProps {
  variant?: AboutVariantKey;
}

export default function AboutSection({
  variant = "NexoraAbout1",
}: AboutSectionProps) {
  const data = getAboutVariant(variant);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  // Reveal on scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={data.sectionId}
      ref={sectionRef}
      className="relative scroll-mt-[57px] overflow-x-clip bg-white pb-8 pt-6 text-black sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      {/* Subtle decorative concentric rings on the left edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute -left-24 top-1/2 hidden h-[440px] w-[440px] -translate-y-1/2 text-neutral-200/60 lg:block"
      >
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left overlapping dual-image collage — stacks on top up to 1023px, stretches with right content on lg+ */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto h-[320px] w-full max-w-[460px] sm:h-[380px] sm:max-w-[540px] md:h-[420px] md:max-w-[600px] lg:ml-0 lg:mr-auto lg:h-full lg:min-h-[360px] lg:max-w-[640px]">
              {/* Subtle red architectural accent frames matching asymmetric corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3.5 -top-3.5 hidden h-28 w-28 rounded-tl-[76px] rounded-tr-none rounded-bl-none rounded-br-none border-l-2 border-t-2 border-red-600/45 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3.5 -right-3.5 hidden h-24 w-24 rounded-br-[76px] rounded-tl-none rounded-tr-none rounded-bl-none bg-red-50 sm:block"
              />

              {/* Back / top-left image */}
              <div
                className={`group absolute left-0 top-0 z-10 h-[66%] w-[65%] overflow-hidden rounded-tl-[72px] rounded-br-[32px] rounded-tr-none rounded-bl-none border border-neutral-200/80 bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.16)] transition-all duration-1000 ease-out hover:shadow-[0_26px_60px_rgba(0,0,0,0.22)] sm:w-[63%] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-1 bg-red-600"
                />
                <img
                  src={getImageUrl(data.secondaryImage)}
                  alt={data.secondaryImageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                />
              </div>

              {/* Front / bottom-right overlapping image */}
              <div
                className={`group absolute bottom-0 right-0 z-20 h-[66%] w-[65%] overflow-hidden rounded-tl-[32px] rounded-br-[72px] rounded-tr-none rounded-bl-none border-[5px] border-white bg-neutral-100 shadow-[0_26px_65px_rgba(0,0,0,0.24)] ring-1 ring-neutral-200/80 transition-all duration-1000 delay-200 ease-out hover:shadow-[0_32px_75px_rgba(0,0,0,0.28)] sm:w-[63%] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
              >
                <img
                  src={getImageUrl(data.image)}
                  alt={data.imageAlt}
                  className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Right editorial content */}
          <div
            className={`flex flex-col justify-center py-2 transition-all duration-1000 delay-150 ease-out lg:col-span-5 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-xs font-extrabold tracking-[0.2em] text-neutral-700 uppercase sm:text-sm">
              {data.eyebrow}
            </p>

            <h2
              className={`mt-1 sm:mt-2 lg:mt-3 ${nexoraFonts.classes.heading} text-3xl font-extrabold leading-[1.12] tracking-tight text-black uppercase sm:text-4xl lg:text-[44px]`}
            >
              {data.titlePlain}{" "}
              <span className="text-red-600">{data.titleAccent}</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:mt-3 sm:text-base sm:leading-7 lg:mt-5">
              {data.narrativeBefore}{" "}
              <span className="font-bold text-black">
                <CountUp end={data.portsCount} suffix={data.portsSuffix} />{" "}
                {data.portsConnector} <CountUp end={data.countriesCount} />{" "}
                {data.countriesLabel}
              </span>
            </p>

            <div className="mt-7 sm:mt-8">
              <a
                href={data.cta.href}
                onClick={(e) => scrollToSection(e, data.cta.href)}
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg shadow-red-600/20 transition-all duration-300 hover:bg-black hover:shadow-black/20 sm:px-9 sm:py-3.5 sm:text-sm"
              >
                {data.cta.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

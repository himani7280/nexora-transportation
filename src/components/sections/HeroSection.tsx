"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  getHeroVariant,
  getImageUrl,
  nexoraFonts,
  type HeroVariantKey,
} from "@/data/nexoraData";

interface HeroSectionProps {
  variant?: HeroVariantKey;
}

export default function HeroSection({
  variant = "NexoraHomeHero1",
}: HeroSectionProps) {
  const data = getHeroVariant(variant);
  const slides = data.slides;

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, data.autoPlayMs);
    return () => window.clearInterval(timer);
  }, [slides.length, data.autoPlayMs]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[activeIndex];

  return (
    <section
      id={data.sectionId}
      aria-label={data.ariaLabel}
      className="relative snap-start scroll-mt-14 h-[44vh] min-h-[300px] max-h-[380px] w-full overflow-hidden bg-black sm:scroll-mt-16 sm:h-[56vh] sm:min-h-[370px] sm:max-h-[480px] md:h-[62vh] md:min-h-[430px] md:max-h-[560px] lg:scroll-mt-[68px] lg:h-[calc(100dvh+14px)] lg:min-h-[600px] lg:max-h-[800px]"
    >
      {/* Carousel slides */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isCurrent ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <img
              src={getImageUrl(slide.image)}
              alt={slide.alt}
              className={`h-full w-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                isCurrent
                  ? "scale-105 rotate-[0.6deg]"
                  : "scale-100 rotate-0"
              }`}
            />
          </div>
        );
      })}

      {/* Readability scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-black/75 via-black/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-black/75 to-transparent"
      />

      {/* Hero content */}
      <div className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-8 md:pb-26 lg:pb-36 lg:pt-12">
        <div className="my-auto border-l-4 border-red-600 pl-4 sm:pl-6">
          <h1
            className={`${nexoraFonts.classes.heading} text-2xl font-extrabold tracking-tight text-white uppercase drop-shadow-md sm:text-4xl lg:whitespace-nowrap lg:text-5xl`}
          >
            {activeSlide.textBefore}
            <span className="text-red-500">{activeSlide.textAccent}</span>
          </h1>
        </div>

        {/* Slide controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-extrabold tracking-wider uppercase backdrop-blur-md transition-all ${
                    isCurrent
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-white/25 bg-black/50 text-neutral-200 hover:border-white hover:text-white"
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span className="hidden sm:inline">{slide.mode}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={data.prevAriaLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 hover:-rotate-12 hover:border-red-600 hover:bg-red-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={data.nextAriaLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 hover:rotate-12 hover:border-red-600 hover:bg-red-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom wave curve */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 z-30 block h-10 w-full sm:h-16 md:h-20 lg:h-28"
      >
        <path
          d="M0,0 Q720,210 1440,0 L1440,120 L0,120 Z"
          className="fill-white"
        />
        <path
          d="M0,0 Q720,210 1440,0"
          fill="none"
          className="stroke-red-600"
          strokeWidth="4"
        />
      </svg>
    </section>
  );
}

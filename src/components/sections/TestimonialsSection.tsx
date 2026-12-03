"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  getImageUrl,
  getTestimonialsVariant,
  nexoraFonts,
  type TestimonialsVariantKey,
} from "@/data/nexoraData";

interface TestimonialsSectionProps {
  variant?: TestimonialsVariantKey;
}

export default function TestimonialsSection({
  variant = "NexoraTestimonials1",
}: TestimonialsSectionProps) {
  const data = getTestimonialsVariant(variant);
  const items = data.items;

  // Cloned slides for infinite loop
  const extendedSlides = [
    {
      item: items[items.length - 1],
      slideKey: "clone-last",
    },
    ...items.map((item) => ({
      item,
      slideKey: item.id,
    })),
    {
      item: items[0],
      slideKey: "clone-first",
    },
  ];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [trackIndex, setTrackIndex] = useState(1);
  const [isAnimated, setIsAnimated] = useState(true);
  const [paused, setPaused] = useState(false);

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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNext = () => {
    setTrackIndex((prev) => {
      if (prev >= items.length + 1) {
        setIsAnimated(false);
        return 1;
      }
      setIsAnimated(true);
      return prev + 1;
    });
  };

  const handlePrev = () => {
    setTrackIndex((prev) => {
      if (prev <= 0) {
        setIsAnimated(false);
        return items.length;
      }
      setIsAnimated(true);
      return prev - 1;
    });
  };

  const handleTransitionEnd = () => {
    if (trackIndex === items.length + 1) {
      setIsAnimated(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setIsAnimated(false);
      setTrackIndex(items.length);
    }
  };

  // Auto-advance slides
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      handleNext();
    }, data.autoPlayMs);
    return () => window.clearInterval(timer);
  }, [paused, data.autoPlayMs, items.length]);

  return (
    <section
      id={data.sectionId}
      ref={sectionRef}
      className="scroll-mt-[57px] bg-black pb-8 pt-6 text-white sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        {/* Section heading */}
        <div
          className="transition-all duration-1000 ease-out"
          style={{
            clipPath: visible
              ? "inset(0% 0% 0% 0%)"
              : "inset(50% 0% 50% 0%)",
            transform: visible ? "scaleY(1)" : "scaleY(0.85)",
            opacity: visible ? 1 : 0,
          }}
        >
          <p className="text-sm font-extrabold tracking-[0.2em] text-red-500 uppercase">
            {data.eyebrow}
          </p>
          <h2
            className={`mt-1 sm:mt-2 lg:mt-3 ${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl`}
          >
            {data.titlePlain}{" "}
            <span className="text-red-600">{data.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-400 sm:mt-2.5 sm:text-base lg:mt-4">
            {data.description}
          </p>
        </div>

        {/* Arched carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`mt-6 w-full max-w-[300px] transition-all duration-1000 ease-out sm:mt-7 sm:max-w-[360px] md:max-w-[400px] lg:mt-10 lg:max-w-[440px] ${
            visible
              ? "scale-100 rotate-0 opacity-100"
              : "scale-90 -rotate-3 opacity-0"
          }`}
        >
          <div className="relative overflow-hidden rounded-t-[140px] rounded-b-none border border-red-600/40 bg-neutral-900 shadow-2xl shadow-red-950/30 sm:rounded-t-[180px] lg:rounded-t-[220px]">
            {/* Slide track */}
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex w-full ${
                isAnimated
                  ? "transition-transform duration-700 ease-in-out"
                  : "transition-none"
              }`}
              style={{
                transform: `translateX(-${trackIndex * 100}%)`,
              }}
            >
              {extendedSlides.map(({ item, slideKey }) => (
                <div
                  key={slideKey}
                  className="flex min-h-[295px] min-w-full shrink-0 basis-full flex-col items-center justify-between px-5 pb-16 pt-8 sm:min-h-[345px] sm:px-8 sm:pb-18 sm:pt-10 md:min-h-[380px] lg:min-h-[520px] lg:px-11 lg:pb-24 lg:pt-16"
                >
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-red-600 bg-neutral-800 p-1 shadow-xl shadow-black/50 transition-transform duration-500 hover:scale-105 hover:rotate-6 sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                      <img
                        src={getImageUrl(item.avatar)}
                        alt={`${item.name} — ${item.company}`}
                        className="h-full w-full rounded-full object-cover object-top"
                      />
                    </div>
                    <span className="mt-3 text-sm font-extrabold tracking-[0.14em] text-red-400 uppercase sm:mt-3.5">
                      {item.industry}
                    </span>
                  </div>

                  <blockquote className="my-3 text-sm font-medium leading-relaxed text-white sm:my-4 sm:text-base lg:text-lg lg:leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <div className="flex flex-col items-center">
                    <p className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                      &mdash; {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-neutral-400 sm:text-xs">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel controls */}
            <div className="absolute inset-x-0 bottom-3.5 z-30 flex items-center justify-center gap-3.5 sm:bottom-4 sm:gap-4 lg:bottom-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={data.controls.prevLabel}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition-all duration-300 hover:-rotate-12 hover:border-red-600 hover:bg-red-600 sm:h-10 sm:w-10 lg:h-11 lg:w-11"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={data.controls.nextLabel}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition-all duration-300 hover:rotate-12 hover:border-red-600 hover:bg-red-600 sm:h-10 sm:w-10 lg:h-11 lg:w-11"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

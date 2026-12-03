"use client";

import { useEffect, useRef, useState } from "react";
import {
  Ship,
  Plane,
  Truck,
  TrainFront,
  CarFront,
  Bus,
  type LucideIcon,
} from "lucide-react";
import {
  getImageUrl,
  getServicesVariant,
  nexoraFonts,
  type ServicesVariantKey,
} from "@/data/nexoraData";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  ship: Ship,
  plane: Plane,
  truck: Truck,
  train: TrainFront,
  van: CarFront,
  bus: Bus,
};

interface ServicesSectionProps {
  variant?: ServicesVariantKey;
}

export default function ServicesSection({
  variant = "NexoraServices1",
}: ServicesSectionProps) {
  const data = getServicesVariant(variant);
  const items = data.items;
  const rows = [items.slice(0, 3), items.slice(3, 6)];

  const headerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [rowProgress, setRowProgress] = useState<[number, number]>([0, 0]);
  const [isDesktop, setIsDesktop] = useState(false);

  // Header reveal
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll fan-out progress
  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    updateViewport();

    let rafId = 0;

    const computeScrollProgress = () => {
      const vh = window.innerHeight || 900;
      const next: [number, number] = [0, 0];

      rowRefs.current.forEach((rowEl, idx) => {
        if (!rowEl) return;
        const rect = rowEl.getBoundingClientRect();
        const start = vh * 0.96;
        const end = vh * 0.42;
        const raw = (start - rect.top) / (start - end);
        const clamped = Math.max(0, Math.min(1, raw));
        next[idx as 0 | 1] = 1 - Math.pow(1 - clamped, 3);
      });

      setRowProgress((prev) =>
        Math.abs(prev[0] - next[0]) < 0.002 &&
        Math.abs(prev[1] - next[1]) < 0.002
          ? prev
          : next
      );
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(computeScrollProgress);
    };

    computeScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateViewport);
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id={data.sectionId}
      className="scroll-mt-[57px] overflow-x-clip border-y border-neutral-200 bg-neutral-50 pb-8 pt-6 sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section heading */}
        <div ref={headerRef} className="overflow-hidden pb-2">
          <p
            className={`text-sm font-extrabold tracking-[0.2em] text-red-600 uppercase transition-all duration-700 ease-out ${
              headerVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            {data.eyebrow}
          </p>
          <h2
            className={`mt-1 sm:mt-2 lg:mt-3 ${nexoraFonts.classes.heading} text-3xl font-extrabold leading-[1.15] tracking-tight text-black sm:text-4xl lg:text-5xl transition-all duration-1000 ease-out ${
              headerVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            {data.titlePlain}{" "}
            <span className="text-red-600">{data.titleAccent}</span>
          </h2>
          <p
            className={`mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-600 transition-all duration-1000 delay-150 ease-out sm:mt-2 sm:text-base lg:mt-3 ${
              headerVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            {data.description}
          </p>
        </div>

        {/* Mobile and tablet grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:hidden">
          {items.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] ?? Truck;
            return (
              <article
                key={service.id}
                className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-black shadow-xl shadow-black/15 transition-all duration-300 hover:border-red-600 hover:shadow-2xl"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-1 w-full bg-red-600"
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950 sm:aspect-[16/11]">
                  <img
                    src={getImageUrl(service.image)}
                    alt={service.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                </div>

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3.5 p-4 sm:gap-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-600/30 transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-white group-hover:text-black sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3
                    className={`${nexoraFonts.classes.heading} text-base font-extrabold tracking-tight text-white uppercase drop-shadow-sm sm:text-lg`}
                  >
                    {service.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop fan-out rows */}
        <div className="mt-10 hidden space-y-6 lg:block">
          {rows.map((rowCards, rowIdx) => {
            const progress = rowProgress[rowIdx];

            return (
              <div
                key={rowIdx}
                ref={(el) => {
                  rowRefs.current[rowIdx] = el;
                }}
                className="grid gap-6 lg:grid-cols-3"
              >
                {rowCards.map((service, colIdx) => {
                  const Icon = SERVICE_ICONS[service.icon] ?? Truck;
                  const offsetPercent = isDesktop
                    ? -(colIdx * 104) * (1 - progress)
                    : 0;
                  const scaleVal = isDesktop
                    ? 1 - colIdx * 0.03 * (1 - progress)
                    : 1;
                  const rotateDeg = isDesktop
                    ? colIdx * 3.5 * (1 - progress)
                    : 0;
                  const zIndexClass =
                    colIdx === 0 ? "z-30" : colIdx === 1 ? "z-20" : "z-10";

                  return (
                    <article
                      key={service.id}
                      style={
                        isDesktop
                          ? {
                              transform: `translate3d(${offsetPercent}%, 0, 0) scale(${scaleVal}) rotate(${rotateDeg}deg)`,
                              willChange: "transform",
                            }
                          : undefined
                      }
                      className={`group relative overflow-hidden rounded-3xl border border-neutral-200 bg-black shadow-xl shadow-black/15 transition-all duration-300 hover:border-red-600 hover:shadow-2xl ${zIndexClass}`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 z-20 h-1 w-full bg-red-600"
                      />

                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-950">
                        <img
                          src={getImageUrl(service.image)}
                          alt={service.alt}
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 p-6">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-600/30 transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-white group-hover:text-black">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3
                          className={`${nexoraFonts.classes.heading} text-lg font-extrabold tracking-tight text-white uppercase drop-shadow-sm sm:text-xl`}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </article>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  getAboutVariant,
  getImageUrl,
  nexoraFonts,
  type AboutVariantKey,
} from "@/data/nexoraData";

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
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={data.sectionId}
      ref={sectionRef}
      className="snap-start scroll-mt-14 bg-white pb-8 pt-10 text-black sm:scroll-mt-16 sm:pb-10 sm:pt-12 md:pb-10 md:pt-12 lg:scroll-mt-[68px] lg:pb-14 lg:pt-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6">
        {/* Heading */}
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
          <p className="text-sm font-extrabold tracking-[0.2em] text-red-600 uppercase">
            {data.eyebrow}
          </p>
          <h2
            className={`mt-3 ${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl`}
          >
            {data.titlePlain}{" "}
            <span className="text-red-600">{data.titleAccent}</span>
          </h2>
        </div>

        {/* Brand story */}
        <div
          className="mt-8 w-full max-w-6xl transition-all duration-1000 delay-150 ease-out"
          style={{
            clipPath: visible
              ? "inset(0% 0% 0% 0%)"
              : "inset(50% 0% 50% 0%)",
            transform: visible ? "scaleY(1)" : "scaleY(0.9)",
            opacity: visible ? 1 : 0,
          }}
        >
          <p className="text-lg font-medium leading-relaxed text-neutral-700 sm:text-xl lg:text-2xl lg:leading-relaxed">
            {data.narrativeBefore}{" "}
            <span className="font-extrabold text-black">
              <CountUp end={data.portsCount} suffix={data.portsSuffix} />{" "}
              {data.portsConnector} <CountUp end={data.countriesCount} />{" "}
              {data.countriesLabel}
            </span>
          </p>
        </div>

        {/* Portrait visual */}
        <div className="mt-7 w-full max-w-[260px] sm:mt-8 sm:max-w-[300px] md:max-w-[320px] lg:mt-10 lg:max-w-[380px]">
          <div
            className="group relative overflow-hidden rounded-none border border-neutral-200 bg-black shadow-2xl shadow-black/15 transition-all duration-[1300ms] delay-300 ease-out"
            style={{
              clipPath: visible
                ? "circle(90% at 50% 50%)"
                : "circle(0% at 50% 50%)",
              transform: visible ? "rotate(0deg)" : "rotate(-4deg)",
              opacity: visible ? 1 : 0,
            }}
          >
            <img
              src={getImageUrl(data.image)}
              alt={data.imageAlt}
              className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Credential badge */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 px-3.5 py-3.5 text-left text-white sm:px-4 sm:py-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-red-600 text-white transition-transform duration-700 group-hover:rotate-[360deg]">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-extrabold tracking-wide uppercase">
                  <CountUp
                    end={data.credential.yearsValue}
                    suffix={data.credential.yearsSuffix}
                  />{" "}
                  {data.credential.yearsLabel}
                </p>
                <p className="text-sm text-neutral-300">
                  {data.credential.certLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

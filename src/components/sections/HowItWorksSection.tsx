"use client";

import { useEffect, useRef, useState } from "react";
import {
  ClipboardList,
  PackageCheck,
  Globe2,
  FileCheck2,
  type LucideIcon,
} from "lucide-react";
import {
  getHowItWorksVariant,
  nexoraFonts,
  type HowItWorksVariantKey,
} from "@/data/nexoraData";

const STEP_ICONS: Record<string, LucideIcon> = {
  clipboard: ClipboardList,
  package: PackageCheck,
  globe: Globe2,
  filecheck: FileCheck2,
};

interface StepStyle {
  cardBg: string;
  iconColor: string;
  subColor: string;
  titleColor: string;
  bodyColor: string;
}

const STEP_STYLES: StepStyle[] = [
  {
    cardBg: "bg-red-600 text-white",
    iconColor: "text-white",
    subColor: "text-red-100",
    titleColor: "text-white",
    bodyColor: "text-red-50/90",
  },
  {
    cardBg: "bg-white text-black border border-neutral-200",
    iconColor: "text-red-600",
    subColor: "text-neutral-500",
    titleColor: "text-black",
    bodyColor: "text-neutral-600",
  },
  {
    cardBg: "bg-neutral-800 text-white",
    iconColor: "text-red-500",
    subColor: "text-neutral-300",
    titleColor: "text-white",
    bodyColor: "text-neutral-300",
  },
  {
    cardBg: "bg-black text-white",
    iconColor: "text-red-500",
    subColor: "text-neutral-400",
    titleColor: "text-white",
    bodyColor: "text-neutral-300",
  },
];

interface HowItWorksSectionProps {
  variant?: HowItWorksVariantKey;
}

export default function HowItWorksSection({
  variant = "NexoraHowItWorks1",
}: HowItWorksSectionProps) {
  const data = getHowItWorksVariant(variant);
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
      className="snap-start scroll-mt-14 overflow-x-clip bg-neutral-50 pb-8 pt-5 sm:scroll-mt-16 sm:pb-10 sm:pt-6 md:pb-12 md:pt-7 lg:scroll-mt-[68px] lg:pb-16 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <div
            className="transition-all duration-1000 ease-in-out"
            style={{
              clipPath: visible
                ? "inset(0% 0% 0% 0%)"
                : "inset(0% 100% 0% 0%)",
              transitionDelay: "100ms",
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

          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 transition-all duration-1000 ease-in-out sm:text-base"
            style={{
              clipPath: visible
                ? "inset(0% 0% 0% 0%)"
                : "inset(0% 100% 0% 0%)",
              transitionDelay: "300ms",
            }}
          >
            {data.text}
          </p>
        </div>

        {/* Process steps */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((item, idx) => {
            const style = STEP_STYLES[idx % STEP_STYLES.length];
            const Icon = STEP_ICONS[item.icon] ?? ClipboardList;

            return (
              <article
                key={item.id}
                style={{
                  clipPath: visible
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(100% 0% 0% 0%)",
                  transitionProperty: "clip-path, transform",
                  transitionDuration: "1000ms",
                  transitionTimingFunction:
                    "cubic-bezier(0.645, 0.045, 0.355, 1)",
                  transitionDelay: `${idx * 200}ms`,
                }}
                className={`group flex min-h-[240px] min-w-0 flex-col items-center rounded-none px-5 pb-6 pt-7 text-center sm:min-h-[270px] sm:px-6 sm:pb-7 sm:pt-8 md:min-h-[280px] lg:min-h-[400px] lg:px-6 lg:pb-10 lg:pt-12 ${style.cardBg}`}
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center transition-transform duration-700 group-hover:-translate-y-1 group-hover:rotate-[360deg] ${style.iconColor}`}
                >
                  <Icon
                    className={`h-11 w-11 stroke-[1.6] ${
                      item.icon === "globe"
                        ? "animate-[spin_18s_linear_infinite]"
                        : ""
                    }`}
                  />
                </div>

                <p
                  className={`mt-7 text-sm font-semibold italic tracking-wider ${style.subColor}`}
                >
                  {data.stepPrefix} {item.step} &mdash; {item.duration}
                </p>

                <h3
                  className={`mt-3 ${nexoraFonts.classes.heading} text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl ${style.titleColor}`}
                >
                  {item.shortTitle}
                </h3>

                <p
                  className={`mt-5 max-w-[270px] text-sm leading-relaxed ${style.bodyColor}`}
                >
                  {item.summary}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

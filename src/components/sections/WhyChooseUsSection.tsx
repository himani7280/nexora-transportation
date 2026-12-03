"use client";

import {
  Award,
  Target,
  Users,
  Clock,
  type LucideIcon,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  getImageUrl,
  getWhyChooseUsVariant,
  nexoraFonts,
  type WhyChooseUsVariantKey,
} from "@/data/nexoraData";

const WHY_ICONS: Record<string, LucideIcon> = {
  award: Award,
  target: Target,
  users: Users,
  clock: Clock,
};

interface WhyChooseUsSectionProps {
  variant?: WhyChooseUsVariantKey;
}

export default function WhyChooseUsSection({
  variant = "NexoraWhyChooseUs1",
}: WhyChooseUsSectionProps) {
  const data = getWhyChooseUsVariant(variant);
  const [statTop, statBottom] = data.stats;
  const TopStatIcon = WHY_ICONS[statTop.icon] ?? Award;
  const BottomStatIcon = WHY_ICONS[statBottom.icon] ?? Target;

  return (
    <section
      id={data.sectionId}
      className="scroll-mt-[57px] bg-white pb-8 pt-6 sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left collage */}
          <div className="grid grid-cols-2 items-center gap-3.5 sm:gap-6 lg:col-span-6">
            {/* Top photo */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-lg shadow-black/10">
              <img
                src={getImageUrl(data.topImage)}
                alt={data.topImageAlt}
                className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105 hover:rotate-1"
              />
            </div>

            {/* Experience stat */}
            <div className="group flex flex-col items-start gap-2.5 rounded-2xl bg-neutral-50/90 p-3 sm:flex-row sm:gap-3.5 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/20 transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-black sm:h-11 sm:w-11">
                <TopStatIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-tight tracking-tight text-black sm:text-base lg:text-lg">
                  <span className="block whitespace-nowrap">
                    <CountUp end={statTop.value} suffix={statTop.suffix} />{" "}
                    {statTop.line1Label}
                  </span>
                  <span className="block">{statTop.line2Label}</span>
                </p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-neutral-500">
                  <span className="block">{statTop.descLine1}</span>
                  <span className="block">{statTop.descLine2}</span>
                </p>
              </div>
            </div>

            {/* Shipments stat */}
            <div className="group flex flex-col items-start gap-2.5 rounded-2xl bg-neutral-50/90 p-3 sm:flex-row sm:gap-3.5 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/20 transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-black sm:h-11 sm:w-11">
                <BottomStatIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-tight tracking-tight text-black sm:text-base lg:text-lg">
                  <span className="block whitespace-nowrap">
                    <CountUp
                      end={statBottom.value}
                      suffix={statBottom.suffix}
                    />{" "}
                    {statBottom.line1Label}
                  </span>
                  <span className="block">{statBottom.line2Label}</span>
                </p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-neutral-500">
                  <span className="block">{statBottom.descLine1}</span>
                  <span className="block">{statBottom.descLine2}</span>
                </p>
              </div>
            </div>

            {/* Bottom photo */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-lg shadow-black/10">
              <img
                src={getImageUrl(data.bottomImage)}
                alt={data.bottomImageAlt}
                className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105 hover:-rotate-1"
              />
            </div>
          </div>

          {/* Right highlights */}
          <div className="lg:col-span-6">
            <h2
              className={`${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl`}
            >
              {data.titlePlain}{" "}
              <span className="text-red-600">{data.titleAccent}</span>
            </h2>

            <p className="mt-2 max-w-lg text-base leading-relaxed text-neutral-600 sm:mt-3 lg:mt-5">
              {data.text}
            </p>

            <div className="mt-7 space-y-5 sm:mt-9 sm:space-y-6">
              {data.features.map((feat) => {
                const FeatIcon = WHY_ICONS[feat.icon] ?? Users;
                const badgeStyle =
                  feat.tone === "red"
                    ? "bg-red-50 text-red-600"
                    : "bg-neutral-100 text-black";
                return (
                  <div
                    key={feat.id}
                    className="group flex items-center gap-3.5 sm:gap-5"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-700 group-hover:rotate-[360deg] group-hover:bg-red-600 group-hover:text-white sm:h-16 sm:w-16 ${badgeStyle}`}
                    >
                      <FeatIcon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`whitespace-nowrap ${nexoraFonts.classes.heading} text-base font-extrabold text-black sm:text-lg lg:text-xl`}
                      >
                        {feat.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-neutral-500">
                        {feat.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

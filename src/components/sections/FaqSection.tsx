"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  getFaqVariant,
  getImageUrl,
  nexoraFonts,
  type FaqVariantKey,
} from "@/data/nexoraData";

interface FaqSectionProps {
  variant?: FaqVariantKey;
}

export default function FaqSection({ variant = "NexoraFaq1" }: FaqSectionProps) {
  const data = getFaqVariant(variant);
  const [openId, setOpenId] = useState<string>(data.items[0]?.id ?? "");

  return (
    <section
      id={data.sectionId}
      className="snap-start scroll-mt-14 border-t border-white/10 bg-neutral-950 py-10 text-white sm:scroll-mt-16 sm:py-11 md:py-12 lg:scroll-mt-[68px] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-14">
          {/* Left photo */}
          <div className="lg:col-span-5">
            <div className="h-[240px] w-full overflow-hidden rounded-none bg-black sm:h-[300px] md:h-[340px] lg:h-full lg:min-h-[540px]">
              <img
                src={getImageUrl(data.image)}
                alt={data.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105 hover:rotate-1"
              />
            </div>
          </div>

          {/* Accordion list */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h2
              className={`${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl`}
            >
              {data.title}
              <span className="text-red-600">{data.titleAccent}</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm italic leading-relaxed text-neutral-400">
              {data.subtitle}
            </p>

            <div className="mt-6 sm:mt-8 lg:mt-10">
              {data.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-white/15 py-3.5 text-left transition-colors hover:text-red-500 sm:py-4 lg:py-5"
                    >
                      <span
                        className={`text-sm font-bold sm:text-base ${
                          isOpen ? "text-white" : "text-neutral-200"
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-red-500"
                            : "text-neutral-400"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="py-4 pr-4 text-sm leading-7 text-neutral-400 sm:py-5 lg:py-7">
                        {item.answer}
                      </div>
                    )}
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

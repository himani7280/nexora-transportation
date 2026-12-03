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
      className="scroll-mt-[57px] bg-white pb-8 pt-6 text-black sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-14">
          {/* Left photo — fixed height so toggling FAQ never shifts or resizes it */}
          <div className="lg:col-span-5">
            <div className="h-[240px] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-lg shadow-black/10 sm:h-[300px] md:h-[340px] lg:h-[520px]">
              <img
                src={getImageUrl(data.image)}
                alt={data.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105 hover:rotate-1"
              />
            </div>
          </div>

          {/* Accordion list */}
          <div className="flex flex-col lg:col-span-7">
            <h2
              className={`${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl`}
            >
              {data.title}
              <span className="text-red-600">{data.titleAccent}</span>
            </h2>

            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-neutral-600 sm:mt-2 sm:text-base lg:mt-3">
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
                      className="flex w-full cursor-pointer items-center justify-between gap-4 border-b border-neutral-200 py-3.5 text-left transition-colors hover:text-red-600 sm:py-4 lg:py-5"
                    >
                      <span
                        className={`text-sm font-bold sm:text-base ${
                          isOpen ? "text-red-600" : "text-black"
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-red-600"
                            : "text-neutral-500"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="py-4 pr-4 text-sm leading-7 text-neutral-600 sm:py-5 lg:py-7">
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

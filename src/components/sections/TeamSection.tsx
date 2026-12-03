"use client";

import { useEffect, useRef, useState } from "react";
import {
  getImageUrl,
  getTeamVariant,
  nexoraFonts,
  type TeamVariantKey,
} from "@/data/nexoraData";

// Stepped card offsets
const STAIRCASE_OFFSETS = [
  "md:mt-0",
  "md:mt-6 lg:mt-14",
  "md:mt-12 lg:mt-28",
];

interface TeamSectionProps {
  variant?: TeamVariantKey;
}

export default function TeamSection({
  variant = "NexoraTeam1",
}: TeamSectionProps) {
  const data = getTeamVariant(variant);
  const members = data.members;

  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(() =>
    members.map(() => false)
  );

  // Per-card flip reveal
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
            obs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [members.length]);

  return (
    <section
      id={data.sectionId}
      className="scroll-mt-[57px] bg-neutral-100 pb-8 pt-6 sm:scroll-mt-[65px] sm:pb-10 sm:pt-8 md:pb-12 md:pt-9 lg:scroll-mt-[69px] lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section heading */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <p className="text-sm font-extrabold tracking-[0.2em] text-red-600 uppercase">
            {data.eyebrow}
          </p>
          <h2
            className={`mt-1 sm:mt-1.5 lg:mt-2 ${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl`}
          >
            {data.titlePlain}{" "}
            <span className="text-red-600">{data.titleAccent}</span>
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:mt-2 sm:text-base lg:mt-3">
            {data.description}
          </p>
        </div>

        {/* Team cards */}
        <div className="grid items-start gap-6 md:grid-cols-3 lg:gap-8">
          {members.map((member, idx) => {
            const isVisible = visibleCards[idx];
            return (
              <div
                key={member.id}
                className={STAIRCASE_OFFSETS[idx % STAIRCASE_OFFSETS.length]}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    transform: isVisible
                      ? "perspective(1200px) rotateY(0deg) rotateZ(0deg)"
                      : "perspective(1200px) rotateY(-45deg) rotateZ(-3deg)",
                    opacity: isVisible ? 1 : 0,
                    transitionProperty:
                      "transform, opacity, box-shadow, border-color",
                    transitionDuration: "1200ms",
                    transitionTimingFunction:
                      "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  className="group flex flex-col rounded-md border border-transparent bg-white p-4 shadow-sm hover:border-red-600 hover:shadow-xl hover:shadow-black/10 sm:p-5"
                >
                  <div className="overflow-hidden rounded bg-neutral-200">
                    <img
                      src={getImageUrl(member.image)}
                      alt={`${member.name} — ${member.role}`}
                      className="aspect-[10/9] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
                    />
                  </div>

                  <div className="mt-5 pb-2">
                    <h3
                      className={`${nexoraFonts.classes.heading} text-xl font-extrabold tracking-tight text-black`}
                    >
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-red-600 sm:mt-1 lg:mt-1.5">
                      {member.role}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

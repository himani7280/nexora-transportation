"use client";

import { Phone, Mail, Globe2 } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  getSiteChrome,
  type SiteChromeVariantKey,
} from "@/data/nexoraData";

interface TopbarProps {
  variant?: SiteChromeVariantKey;
}

export default function Topbar({ variant = "NexoraSiteChrome1" }: TopbarProps) {
  const { brand, topbar } = getSiteChrome(variant);

  return (
    <div className="hidden border-b border-white/10 bg-black text-sm text-neutral-300 md:block">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 sm:gap-x-6 sm:px-6">
        {/* Left: live badge and ports */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-red-600 px-2.5 py-0.5 text-sm font-extrabold tracking-[0.06em] text-white uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            {topbar.liveBadge}
          </span>

          <span className="inline-flex items-center gap-1.5 font-semibold text-white">
            <Globe2 className="h-3.5 w-3.5 animate-[spin_14s_linear_infinite] text-red-500" />
            <span>
              <CountUp
                end={topbar.portsCount}
                suffix={topbar.portsSuffix}
                triggerOnMount
              />{" "}
              {topbar.portsLabel}
            </span>
          </span>
        </div>

        {/* Right: contact links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <a
            href={brand.phoneHref}
            className="group inline-flex items-center gap-1.5 font-semibold text-neutral-200 transition-colors hover:text-red-500"
          >
            <Phone className="h-3.5 w-3.5 text-red-500 transition-transform duration-300 group-hover:rotate-12" />
            <span>{brand.phone}</span>
          </a>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-white/15 sm:inline-block"
          />

          <a
            href={brand.emailHref}
            className="group hidden items-center gap-1.5 font-semibold text-neutral-200 transition-colors hover:text-red-500 sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-red-500 transition-transform duration-300 group-hover:-rotate-12" />
            <span>{brand.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

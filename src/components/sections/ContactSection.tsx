"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { CheckCircle2, MapPin, ArrowUpRight } from "lucide-react";
import {
  getContactVariant,
  getImageUrl,
  getSiteChrome,
  nexoraFonts,
  type ContactVariantKey,
} from "@/data/nexoraData";

interface ContactSectionProps {
  variant?: ContactVariantKey;
}

export default function ContactSection({
  variant = "NexoraContact1",
}: ContactSectionProps) {
  const data = getContactVariant(variant);
  const { brand } = getSiteChrome();

  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;
    setSubmitted(true);
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id={data.sectionId}
      ref={sectionRef}
      className="relative snap-start scroll-mt-14 overflow-hidden border-t border-white/10 bg-black py-10 text-white sm:scroll-mt-16 sm:py-11 md:py-12 lg:scroll-mt-[68px] lg:py-20"
    >
      {/* Background visual */}
      <img
        src={getImageUrl(data.bgImage)}
        alt={data.bgImageAlt}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1800ms] ease-out ${
          visible ? "scale-100" : "scale-110"
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/85"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        {/* Heading */}
        <p className="text-center text-sm font-extrabold tracking-[0.2em] text-red-500 uppercase">
          {data.eyebrow}
        </p>

        <h2
          className={`mx-auto mt-4 text-center ${nexoraFonts.classes.heading} text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl`}
        >
          {data.titlePlain}{" "}
          <span className="text-red-500">{data.titleAccent}</span>
        </h2>

        {/* Direct info */}
        <div className="mt-7 flex flex-col justify-between gap-4 text-sm text-neutral-200 sm:flex-row sm:items-end">
          <div className="space-y-1 text-left">
            <p>
              {data.telLabel}{" "}
              <a
                href={brand.phoneHref}
                className="font-semibold text-white transition-colors hover:text-red-500"
              >
                {brand.phone}
              </a>
            </p>
            <p>
              {data.emailLabel}{" "}
              <a
                href={brand.emailHref}
                className="font-semibold text-white transition-colors hover:text-red-500"
              >
                {brand.email}
              </a>
            </p>
          </div>

          <div className="space-y-1 text-left sm:text-right">
            <p className="font-semibold text-white">{brand.addressLine1}</p>
            <p>{brand.addressLine2}</p>
          </div>
        </div>

        {/* Form and map card */}
        <div
          className="mt-7 overflow-hidden bg-white text-black shadow-2xl shadow-black/60 transition-all duration-[1200ms] ease-out"
          style={{
            clipPath: visible
              ? "inset(0% 0% 0% 0%)"
              : "inset(100% 0% 0% 0%)",
            transform: visible
              ? "translateY(0px) rotate(0deg)"
              : "translateY(48px) rotate(-1.5deg)",
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Contact form */}
            <div className="p-4 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center sm:min-h-[340px]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3
                    className={`mt-5 ${nexoraFonts.classes.heading} text-2xl font-extrabold text-black`}
                  >
                    {data.form.successTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-neutral-600">
                    {data.form.successText}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer rounded-lg bg-black px-6 py-3 text-sm font-extrabold tracking-wider text-white uppercase transition-colors hover:bg-red-600"
                  >
                    {data.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
                  <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-sm font-bold tracking-wide text-neutral-700"
                      >
                        {data.form.firstNameLabel}{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="mt-1 w-full rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-black focus:border-red-600 focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="block text-sm font-bold tracking-wide text-neutral-700"
                      >
                        {data.form.lastNameLabel}{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        required
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="mt-1 w-full rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-black focus:border-red-600 focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-bold tracking-wide text-neutral-700"
                    >
                      {data.form.emailLabel}{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-black focus:border-red-600 focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-bold tracking-wide text-neutral-700"
                    >
                      {data.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={data.form.messagePlaceholder}
                      className="mt-1 w-full resize-none rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-black placeholder:text-neutral-400 focus:border-red-600 focus:outline-none sm:mt-1.5 sm:h-28 sm:px-3.5 sm:py-2.5"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-extrabold tracking-wide text-white uppercase shadow-md shadow-red-600/20 transition-all hover:bg-black sm:py-3"
                  >
                    <span>{data.form.submitLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  </button>
                </form>
              )}
            </div>

            {/* Transport photo and map */}
            <div className="group relative min-h-[210px] w-full overflow-hidden bg-neutral-950 sm:min-h-[260px] md:min-h-[280px] lg:min-h-0">
              <img
                src={getImageUrl(data.rightImage)}
                alt={data.rightImageAlt}
                className="absolute inset-0 h-full w-full object-cover object-[center_72%] transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20"
              />

              {/* Mini map card */}
              <div className="absolute left-3 top-3 z-10 w-52 overflow-hidden border-2 border-neutral-900 bg-black shadow-2xl shadow-black/50 sm:w-56">
                <div className="relative h-20 w-full overflow-hidden bg-[#edeae2] sm:h-24 lg:h-[104px]">
                  <iframe
                    title={data.map.iframeTitle}
                    src={data.map.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[calc(100%+68px)] w-full border-0"
                  />
                </div>

                <a
                  href={data.map.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/addr flex items-center justify-between gap-1.5 border-t border-white/10 bg-black px-2.5 py-1.5 text-left transition-colors hover:bg-neutral-900"
                >
                  <div className="flex min-w-0 items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500 transition-transform duration-300 group-hover/addr:rotate-12" />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-sm font-bold text-white">
                        {data.map.addressShort}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-neutral-400">
                        {data.map.cityLine}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-red-500 transition-transform duration-300 group-hover/addr:rotate-45" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

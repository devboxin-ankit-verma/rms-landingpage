"use client";

import { motion } from "framer-motion";
import { TRUSTED_LOGOS, INTEGRATIONS } from "@/constants/data";

const CHIPS = INTEGRATIONS.slice(0, 7);

export function TrustedBy() {
  const logos = [...TRUSTED_LOGOS, ...TRUSTED_LOGOS];

  return (
    <section className="relative py-16 md:py-20 border-y border-navy/[0.04] bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10">
        <p className="text-center text-sm font-medium text-navy/40 uppercase tracking-widest">
          Trusted by 5,000+ restaurants & leading platforms
        </p>
      </div>

      <div className="relative flex overflow-hidden mb-12">
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="flex animate-marquee gap-14 md:gap-20 items-center">
          {logos.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="flex-shrink-0 font-display text-lg md:text-xl font-bold text-navy/15 hover:text-coral-500/80 grayscale hover:grayscale-0 transition-all duration-500 whitespace-nowrap cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-navy/35 uppercase tracking-widest mb-4">
          Native Integrations
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {CHIPS.map((chip, i) => (
            <motion.span
              key={chip.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/[0.06] bg-beige-50/80 px-3 py-1.5 text-xs font-semibold text-navy/55 hover:border-coral-500/25 hover:text-coral-600 hover:shadow-glow-sm transition-all duration-300"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-coral-500 shadow-sm">
                {chip.name.charAt(0)}
              </span>
              {chip.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

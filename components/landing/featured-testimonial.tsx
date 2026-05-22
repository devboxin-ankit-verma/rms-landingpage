"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { FEATURED_TESTIMONIAL } from "@/constants/data";

export function FeaturedTestimonial() {
  const t = FEATURED_TESTIMONIAL;
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-peach-100/80 via-white to-beige-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-white border border-navy/[0.06] shadow-premium-lg p-8 md:p-12 lg:p-16 overflow-hidden"
        >
          <Quote className="absolute top-8 right-8 h-16 w-16 text-coral-500/10" />

          <div className="grid lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-10 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-coral-400 to-coral-600 text-2xl font-bold text-white shadow-glow-sm">
                {t.avatar}
              </div>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-3 font-display font-bold text-navy">{t.name}</p>
              <p className="text-sm text-navy/45">{t.role}</p>
              <p className="text-xs text-navy/35">{t.location}</p>
            </div>

            <blockquote className="text-base md:text-lg text-navy/70 leading-relaxed">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            <div className="hidden lg:flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-coral-500/10 to-transparent border border-coral-500/10 p-8 min-w-[140px]">
              <p className="text-4xl font-display font-bold text-coral-600">{t.stat.value}</p>
              <p className="text-xs text-navy/40 mt-1 text-center">{t.stat.label}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, Play } from "lucide-react";
import { TESTIMONIALS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <SectionWrapper id="testimonials" className="bg-gradient-to-b from-white to-beige-50/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-navy">
            Real Stories from Real Owners
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-navy/[0.06] bg-white p-6 md:p-8 shadow-premium-lg"
            >
              <Quote className="absolute top-8 right-8 h-10 w-10 text-coral-500/15" />

              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="relative shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-coral-400 to-coral-600 text-xl font-bold text-white shadow-glow-sm">
                    {t.avatar}
                  </div>
                  <button
                    type="button"
                    className="cursor-pointer absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white shadow-lg hover:scale-105 transition-transform"
                    aria-label="Play video testimonial"
                  >
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </button>
                </div>

                <div className="flex-1">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-navy/65 leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-6">
                    <p className="font-display font-bold text-navy">{t.name}</p>
                    <p className="text-sm text-navy/45">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-400",
                  active === i ? "w-8 bg-coral-500" : "w-2 bg-navy/15 hover:bg-navy/25"
                )}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-14 flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0 snap-x">
          {TESTIMONIALS.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ y: -3 }}
              className={cn(
                "hover-card flex-shrink-0 snap-center w-64 rounded-2xl border p-4 text-left transition-all duration-300",
                active === i
                  ? "border-coral-500/30 bg-coral-50/50 shadow-glow-sm"
                  : "border-navy/5 bg-white/80 hover:border-coral-500/15"
              )}
            >
              <p className="text-sm text-navy/60 line-clamp-2">&ldquo;{item.text}&rdquo;</p>
              <p className="mt-3 text-xs font-bold text-navy">{item.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

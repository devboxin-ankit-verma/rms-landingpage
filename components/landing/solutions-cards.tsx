"use client";

import { motion } from "framer-motion";
import { SOLUTION_CARDS } from "@/constants/data";
import { ShadowCard } from "@/components/shared/shadow-card";
import { cn } from "@/lib/utils";

function SolutionPreview({ id }: { id: string }) {
  if (id === "ordering") {
    return (
      <div className="p-4 space-y-2">
        {["New Order · Table 5", "Swiggy #2847", "QR · Self Order"].map((o, i) => (
          <div
            key={o}
            className={cn(
              "flex justify-between items-center p-2.5 rounded-lg text-[10px] font-medium",
              i === 0 ? "bg-coral-50 text-coral-700 border border-coral-100" : "bg-white border border-navy/5 text-navy/60"
            )}
          >
            <span>{o}</span>
            <span className="font-bold">{i === 0 ? "₹840" : "Active"}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="p-4 grid grid-cols-2 gap-2">
      {["T-3 · 2m", "T-8 · 6m", "T-1 · 1m", "T-12 · 9m"].map((t, i) => (
        <div
          key={t}
          className={cn(
            "p-2 rounded-lg text-[10px] font-bold border-2",
            i < 2 ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-amber-300 bg-amber-50 text-amber-700"
          )}
        >
          {t}
        </div>
      ))}
    </div>
  );
}

export function SolutionsCards() {
  return (
    <section className="py-20 md:py-28 bg-peach-50/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Daily Operations
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-navy tracking-tight">
            Solutions to Level-Up Your Service
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SOLUTION_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <ShadowCard size="lg" className={cn("overflow-hidden", card.bg)}>
                <div className={cn("h-48 md:h-56 relative", card.accent)}>
                  <div className="absolute inset-4 top-auto">
                    <div className="rounded-xl bg-white/90 backdrop-blur border border-white shadow-float">
                      <SolutionPreview id={card.id} />
                    </div>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-xl md:text-2xl font-bold text-navy">{card.title}</h3>
                  <p className="mt-2 text-sm text-navy/55 leading-relaxed">{card.description}</p>
                </div>
              </ShadowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

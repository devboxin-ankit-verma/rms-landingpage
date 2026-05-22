"use client";

import { motion } from "framer-motion";
import { OUTLET_TYPES } from "@/constants/data";
export function OutletTypes() {
  return (
    <section className="py-16 md:py-20 bg-peach-50/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">
            Built for Every Restaurant Type
          </h2>
          <p className="mt-2 text-navy/45 text-sm md:text-base">
            From fine dining to quick service — RestoPOS adapts to your model
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {OUTLET_TYPES.map((outlet, i) => {
            const Icon = outlet.icon;
            return (
              <motion.div
                key={outlet.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="hover-card rounded-2xl bg-white border border-navy/[0.06] p-6 text-center shadow-premium hover:shadow-premium-hover transition-all duration-400"
              >
                <div className="icon-on-tint mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-coral-500/15 to-coral-500/5 mb-4">
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-navy">{outlet.title}</h3>
                <p className="mt-2 text-xs text-navy/45 leading-relaxed">{outlet.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

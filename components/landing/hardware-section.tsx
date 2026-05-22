"use client";

import { motion } from "framer-motion";
import { HARDWARE_ITEMS } from "@/constants/data";
import { GradientButton } from "@/components/shared/gradient-button";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";
export function HardwareSection() {
  return (
    <section className="py-20 md:py-28 bg-sky-soft/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
              Hardware Ready
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">
              Works With Your Existing Setup
            </h2>
            <p className="mt-4 text-navy/55 leading-relaxed">
              Tablets, printers, kitchen displays, scanners — RestoPOS connects to
              industry-standard hardware out of the box. No vendor lock-in.
            </p>
            <GradientButton className="mt-8" href="#demo">
              View Hardware Guide
            </GradientButton>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {HARDWARE_ITEMS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="hover-card rounded-2xl bg-white border border-navy/[0.06] p-6 shadow-premium hover:shadow-premium-hover transition-all"
                >
                  <IconGradientBox
                    icon={item.icon}
                    gradient={item.gradient}
                    size="md"
                    className="mb-4"
                  />
                  <h3 className="font-display font-bold text-navy text-sm">{item.title}</h3>
                  <p className="mt-1 text-xs text-navy/45">{item.desc}</p>
                </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

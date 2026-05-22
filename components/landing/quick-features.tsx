"use client";

import { motion } from "framer-motion";
import { QUICK_FEATURES } from "@/constants/data";
import { FeatureIcon } from "@/components/icons/rms-icons";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function QuickFeatures() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-navy/[0.04]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold text-navy/40 uppercase tracking-widest">
            Everything you need to run your restaurant
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {QUICK_FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i % 4}
              whileHover={{ y: -4 }}
              className="hover-card group flex flex-col items-center text-center p-5 rounded-2xl hover:bg-beige-50/80 transition-colors duration-300"
            >
              <div
                className={cn(
                  "icon-on-gradient flex h-14 w-14 items-center justify-center rounded-xl shadow-premium mb-3 group-hover:shadow-premium-hover transition-shadow",
                  f.gradient
                )}
              >
                <FeatureIcon name={f.iconKey} className="h-7 w-7" />
              </div>
              <p className="font-display text-sm font-bold text-navy group-hover:text-coral-600 transition-colors leading-tight">
                {f.title}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

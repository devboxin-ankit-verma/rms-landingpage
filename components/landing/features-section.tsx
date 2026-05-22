"use client";

import { motion } from "framer-motion";
import { BENTO_FEATURES } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { ShadowCard } from "@/components/shared/shadow-card";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";
import { FeatureShowcase } from "@/components/landing/feature-showcase";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

const spanClasses: Record<string, string> = {
  sm: "col-span-1 row-span-1",
  md: "col-span-1 md:col-span-1 row-span-1 md:row-span-2",
  lg: "col-span-1 md:col-span-2 row-span-1",
};

export function FeaturesSection() {
  return (
    <SectionWrapper id="features" className="bg-gradient-to-b from-beige-50 via-white to-beige-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-coral-500/15 bg-coral-50/80 px-4 py-1.5 text-sm font-semibold text-coral-600">
            Platform Features
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-navy">
            Built for Every Part of{" "}
            <span className="bg-gradient-to-r from-coral-500 to-coral-600 bg-clip-text text-transparent">
              Your Restaurant
            </span>
          </h2>
          <p className="mt-4 text-lg text-navy/50 max-w-xl mx-auto">
            From billing to kitchen ops — explore how RestoPOS powers modern
            restaurant workflows with premium, intuitive tools.
          </p>
        </motion.div>

        <FeatureShowcase />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-28 text-center mb-12"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-navy">
            Complete Module Suite
          </h3>
          <p className="mt-2 text-navy/45">
            Every tool you need — in one beautifully connected platform
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 auto-rows-[minmax(170px,auto)]"
        >
          {BENTO_FEATURES.map((feature, i) => (
              <motion.div
                key={feature.id}
                variants={fadeUp}
                custom={i % 4}
                className={cn(spanClasses[feature.span || "sm"])}
              >
                <ShadowCard
                  size={feature.span === "lg" ? "lg" : "md"}
                  glow={feature.span === "lg"}
                  className="h-full p-6 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <IconGradientBox
                      icon={feature.icon}
                      gradient={feature.gradient}
                      size="md"
                      className="mb-4"
                    />
                  </motion.div>

                  <h4 className="font-display text-lg font-bold text-navy group-hover:text-coral-600 transition-colors duration-300">
                    {feature.title}
                  </h4>
                  <p className="mt-2 text-sm text-navy/50 leading-relaxed line-clamp-2">
                    {feature.description}
                  </p>

                  {feature.span === "lg" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="mt-4 h-20 rounded-xl bg-gradient-to-br from-beige-50 to-peach-50 border border-navy/[0.04] p-3 overflow-hidden"
                    >
                      <div className="flex gap-1.5 h-full items-end">
                        {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50].map((h, j) => (
                          <motion.div
                            key={j}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: j * 0.05, duration: 0.5 }}
                            className="flex-1 rounded-sm bg-gradient-to-t from-coral-500/70 to-coral-400/20 min-h-[4px]"
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-coral-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </ShadowCard>
              </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

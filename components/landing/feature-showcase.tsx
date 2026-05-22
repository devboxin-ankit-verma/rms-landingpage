"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { FEATURE_SHOWCASE } from "@/constants/data";
import { FeatureMockup } from "@/components/landing/feature-mockup";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";
import { revealFromSide } from "@/lib/motion";
import { cn } from "@/lib/utils";

const bgMap = {
  peach: "bg-peach-100/60",
  mint: "bg-mint-100/60",
  sky: "bg-sky-soft/80",
  white: "bg-white",
};

export function FeatureShowcase() {
  return (
    <div className="space-y-6 md:space-y-8">
      {FEATURE_SHOWCASE.map((feature) => {
        const isReversed = feature.align === "right";

        return (
          <motion.div
            key={feature.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className={cn(
              "relative rounded-3xl p-6 md:p-10 lg:p-12 overflow-hidden",
              bgMap[feature.bgTint]
            )}
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-coral-500/5 blur-3xl"
              aria-hidden
            />

            <div
              className={cn(
                "grid lg:grid-cols-2 gap-10 lg:gap-16 items-center",
                isReversed && "lg:flex lg:flex-row-reverse lg:gap-16"
              )}
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={revealFromSide(isReversed ? "right" : "left")}
                className={cn("relative", isReversed && "lg:flex-1")}
              >
                <div className="absolute -inset-6 rounded-3xl bg-white/40 shadow-premium-lg blur-sm" />
                <div className="relative p-2">
                  <FeatureMockup variant={feature.id} />
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={revealFromSide(isReversed ? "left" : "right")}
                className={cn("max-w-lg", isReversed && "lg:flex-1")}
              >
                <IconGradientBox
                  icon={feature.icon}
                  gradient={feature.gradient}
                  size="md"
                  className="mb-5"
                />

                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-navy">
                  {feature.title}
                </h3>
                <p className="mt-4 text-navy/55 leading-relaxed">
                  {feature.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {feature.bullets.map((bullet, i) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      className="flex items-start gap-3"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 mt-0.5">
                        <Check className="h-3 w-3 text-emerald-600" />
                      </span>
                      <span className="text-sm text-navy/70">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href="#demo"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-coral-600 hover:text-coral-500 transition-colors group"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

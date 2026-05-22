"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Headphones } from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { GradientButton } from "@/components/shared/gradient-button";
import { AuroraBackground } from "@/components/shared/aurora-background";

const FLOAT_SHAPES = [
  { className: "top-10 left-[10%] h-32 w-32 bg-coral-500/20", delay: 0 },
  { className: "bottom-20 right-[15%] h-24 w-24 bg-accent-pink/15", delay: 0.5 },
  { className: "top-1/3 right-[8%] h-16 w-16 bg-white/5", delay: 1 },
];

export function FinalCTA() {
  return (
    <SectionWrapper id="demo" className="!py-0">
      <div className="relative overflow-hidden bg-navy py-24 md:py-32">
        <AuroraBackground />
        {FLOAT_SHAPES.map((shape) => (
          <motion.div
            key={shape.className}
            className={`absolute rounded-full blur-3xl ${shape.className}`}
            animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity, delay: shape.delay, ease: "easeInOut" }}
            aria-hidden
          />
        ))}

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              >
                Simplify Operations.{" "}
                <span className="bg-gradient-to-r from-coral-400 to-accent-pink bg-clip-text text-transparent">
                  Start Today.
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-base text-white/40 max-w-md leading-relaxed"
              >
                Free demo — billing, KDS & analytics for your restaurant.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-8 inline-flex items-center gap-2 text-white/50 text-sm"
              >
                <Headphones className="h-4 w-4 shrink-0 text-coral-400" aria-hidden />
                <span>24/7 support · No card needed</span>
              </motion.div>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-premium-lg"
            >
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="inline-flex items-center gap-2 mb-6"
              >
                <Calendar className="h-5 w-5 shrink-0 text-coral-400" aria-hidden />
                <span className="font-display font-semibold text-white">Book Demo</span>
              </motion.div>
              <div className="space-y-4">
                {[
                  { type: "text", placeholder: "Restaurant Name" },
                  { type: "text", placeholder: "Your Name" },
                  { type: "email", placeholder: "Email Address" },
                  { type: "tel", placeholder: "Phone Number" },
                  { type: "text", placeholder: "City" },
                ].map((field) => (
                  <input
                    key={field.placeholder}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-coral-500/50 focus:ring-1 focus:ring-coral-500/20 transition-all"
                  />
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.45 }}
                >
                  <GradientButton className="w-full shadow-glow" size="lg">
                    Submit
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </GradientButton>
                </motion.div>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

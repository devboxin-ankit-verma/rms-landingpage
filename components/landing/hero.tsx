"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { GradientButton } from "@/components/shared/gradient-button";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { HeroDecorations } from "@/components/landing/hero-decorations";
import { HeroTiltedShowcase } from "@/components/landing/hero-tilted-showcase";
import RotatingText from "@/components/ui/rotating-text";
import { HERO_STATS, HERO_ROTATING_WORDS } from "@/constants/data";
import { fadeUp, staggerContainer } from "@/animations/motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-beige-50 via-peach-50/30 to-beige-50 pt-28 pb-24"
    >
      <AuroraBackground />
      <HeroDecorations />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(10,15,30,1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,15,30,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-coral-500/20 bg-white/80 px-4 py-1.5 text-sm font-medium text-coral-600 backdrop-blur-md shadow-glass">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-coral-500" />
                </span>
                AI-Powered Restaurant Management
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] tracking-normal text-navy leading-[1.15]"
            >
              <span className="block">Run Your Restaurant</span>
              <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
                <RotatingText
                  texts={HERO_ROTATING_WORDS}
                  mainClassName="inline-flex px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-r from-coral-500 to-coral-600 text-white overflow-hidden rounded-xl shadow-glow-sm"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2500}
                />
                <span className="text-navy">with Next-Gen POS</span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-6 text-lg text-navy/55 leading-relaxed max-w-lg"
            >
              Billing, orders, inventory & reports — one futuristic platform trusted
              by 5,000+ restaurants. Built for speed, scale, and AI-driven growth.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <GradientButton size="lg" href="#demo">
                  Free Demo
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </GradientButton>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <GradientButton variant="outline" size="lg">
                  <Play className="h-4 w-4 fill-current shrink-0" aria-hidden />
                  Watch
                </GradientButton>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={4}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-navy/[0.06] bg-white/70 backdrop-blur-md px-3 py-2.5 shadow-premium hover:shadow-premium-hover transition-shadow"
                >
                  <p className="font-display text-lg font-bold text-navy">{stat.value}</p>
                  <p className="text-[11px] text-navy/40">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} custom={5} className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["RK", "PS", "AM", "SP"].map((initials) => (
                  <div
                    key={initials}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-beige-50 bg-gradient-to-br from-coral-400 to-coral-600 text-xs font-bold text-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-sm font-semibold text-navy">4.9</span>
                </div>
                <p className="text-sm text-navy/45">from 2,400+ reviews</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroTiltedShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

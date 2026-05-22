"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, ArrowUpRight } from "lucide-react";
import { ANALYTICS_STATS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function AnalyticsSection() {
  const { x, y } = useMousePosition();

  return (
    <SectionWrapper dark className="!bg-navy overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,77,109,0.15), transparent 40%)`,
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-coral-400 uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            AI Analytics
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            POS Reports to Improve Restaurant Performance
          </h2>
          <p className="mt-4 text-lg text-white/40">
            Employee management, comprehensive reports & AI insights — all in one
            dark command center.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {ANALYTICS_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-coral-500/30 transition-colors duration-500"
            >
              <p className="text-sm text-white/40">{stat.label}</p>
              <p className="mt-2 font-display text-3xl font-bold text-white">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 md:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-white/40">Revenue Overview</p>
                <p className="text-2xl font-display font-bold text-white mt-1">
                  ₹84.5L <span className="text-emerald-400 text-sm font-medium">+24%</span>
                </p>
              </div>
              <div className="flex items-center gap-1 text-emerald-400 text-sm">
                <TrendingUp className="h-4 w-4" />
                This month
              </div>
            </div>

            <div className="h-48 relative">
              <svg viewBox="0 0 500 150" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="darkGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FF4D6D" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M0,120 C50,100 100,110 150,70 S250,40 350,50 S450,20 500,10 L500,150 L0,150Z"
                  fill="url(#darkGrad)"
                />
                <path
                  d="M0,120 C50,100 100,110 150,70 S250,40 350,50 S450,20 500,10"
                  fill="none"
                  stroke="#FF4D6D"
                  strokeWidth="2.5"
                  filter="url(#glow)"
                />
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-coral-500/20 bg-gradient-to-br from-coral-500/10 to-transparent backdrop-blur-xl p-6 md:p-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-coral-400" />
              <span className="text-sm font-semibold text-coral-400">AI Insight</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Peak demand expected <strong className="text-white">Friday 7-9 PM</strong>.
              Consider adding 2 staff members and promoting Biryani combo.
            </p>
            <div className="mt-6 space-y-3">
              {[
                { label: "Top Seller", value: "Chicken Biryani" },
                { label: "Best Hour", value: "8:00 PM" },
                { label: "Avg. Ticket", value: "₹680" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-sm text-white/40">{item.label}</span>
                  <span className="text-sm font-semibold text-white flex items-center gap-1">
                    {item.value}
                    <ArrowUpRight className="h-3 w-3 text-coral-400" />
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

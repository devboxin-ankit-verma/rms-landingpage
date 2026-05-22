"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SHOWCASE_TABS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { cn } from "@/lib/utils";

export function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % SHOWCASE_TABS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const tab = SHOWCASE_TABS[activeTab];

  return (
    <SectionWrapper className="bg-beige-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Platform
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-navy">
            See RestoPOS in Action
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-white/60 bg-white shadow-glass-lg p-6 md:p-8"
              >
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="ml-2 text-xs text-navy/30 font-mono">
                    restopos.app/{tab.id}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-navy">
                      {tab.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {tab.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-beige-50 p-4 border border-navy/5"
                      >
                        <p className="text-xs text-navy/40">{stat.label}</p>
                        <p className="text-lg font-bold text-navy mt-1">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="h-40 rounded-xl bg-gradient-to-br from-navy/5 to-coral-500/5 relative overflow-hidden">
                    <svg viewBox="0 0 400 120" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="showGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#FF4D6D" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,90 C40,70 80,80 120,50 S200,30 280,40 S360,20 400,10 L400,120 L0,120Z"
                        fill="url(#showGrad)"
                      />
                      <path
                        d="M0,90 C40,70 80,80 120,50 S200,30 280,40 S360,20 400,10"
                        fill="none"
                        stroke="#FF4D6D"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="flex items-center gap-3 p-3 rounded-lg bg-beige-50/80 border border-navy/5"
                      >
                        <div className="h-8 w-8 rounded-lg bg-coral-100 flex items-center justify-center text-xs font-bold text-coral-600">
                          #{n}
                        </div>
                        <div className="flex-1">
                          <div className="h-2 w-24 rounded bg-navy/10" />
                          <div className="h-2 w-16 rounded bg-navy/5 mt-1.5" />
                        </div>
                        <span className="text-sm font-semibold text-coral-500">
                          ₹{n * 340}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex flex-wrap gap-2 mb-8">
              {SHOWCASE_TABS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300",
                    activeTab === i
                      ? "bg-navy text-white shadow-lg"
                      : "bg-white text-navy/50 hover:text-navy border border-navy/5"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-display text-3xl font-bold text-navy">
                  {tab.title}
                </h3>
                <p className="mt-4 text-lg text-navy/50 leading-relaxed">
                  {tab.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex gap-2">
              {SHOWCASE_TABS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    activeTab === i ? "w-8 bg-coral-500" : "w-4 bg-navy/10"
                  )}
                  aria-label={`Go to tab ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

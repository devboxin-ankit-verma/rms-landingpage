"use client";

import { motion } from "framer-motion";
import { WORKFLOW_STEPS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";

export function WorkflowSection() {
  return (
    <SectionWrapper className="bg-gradient-to-b from-beige-50 to-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Operations Flow
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-navy">
            From Order to Insight — Connected
          </h2>
        </div>

        <div className="relative hidden lg:block mb-4">
          <svg className="w-full h-12" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M 40 24 Q 300 8 600 24 T 1160 24"
              fill="none"
              stroke="url(#flowGrad)"
              strokeWidth="2"
              strokeDasharray="8 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#FF4D6D" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FF4D6D" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {WORKFLOW_STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="relative"
              >
                <div className="hover-card rounded-2xl border border-navy/[0.06] bg-white p-5 shadow-premium hover:shadow-premium-hover transition-all duration-400 text-center h-full">
                  <span className="text-[10px] font-bold text-coral-500/80 tracking-widest">
                    {step.step}
                  </span>
                  <div className="mx-auto mt-3 flex justify-center">
                    <IconGradientBox
                      icon={step.icon}
                      gradient="bg-gradient-to-br from-coral-500 to-coral-600"
                      size="md"
                      className="shadow-glow-sm"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-navy">{step.title}</h3>
                  <p className="mt-1 text-[11px] text-navy/40">{step.desc}</p>
                </div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div className="lg:hidden flex justify-center py-2">
                    <div className="h-3 w-px bg-coral-500/25" />
                  </div>
                )}
              </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

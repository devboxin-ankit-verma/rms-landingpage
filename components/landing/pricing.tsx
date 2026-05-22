"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { GradientButton } from "@/components/shared/gradient-button";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <SectionWrapper id="pricing" className="bg-beige-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-navy">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-navy/50">
            Start free. Scale as you grow. No hidden fees.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-navy/10 bg-white p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                !yearly ? "bg-navy text-white shadow-lg" : "text-navy/50"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                yearly ? "bg-navy text-white shadow-lg" : "text-navy/50"
              )}
            >
              Yearly
              <span className="ml-1 text-xs text-coral-400">-17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={cn(
                "hover-card relative rounded-2xl p-8 transition-all duration-500 border-t-4",
                plan.accentColor,
                plan.popular
                  ? "bg-navy text-white shadow-glow-lg border-x-2 border-b-2 border-coral-500/30 scale-[1.02]"
                  : "bg-white border-x border-b border-navy/5 hover:shadow-premium-hover"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-coral-500 to-coral-600 px-4 py-1 text-xs font-bold text-white shadow-glow-sm">
                  Most Popular
                </span>
              )}

              <h3
                className={cn(
                  "font-display text-xl font-bold",
                  plan.popular ? "text-white" : "text-navy"
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  "mt-2 text-sm",
                  plan.popular ? "text-white/50" : "text-navy/40"
                )}
              >
                {plan.description}
              </p>

              <div className="mt-6">
                <span
                  className={cn(
                    "font-display text-4xl font-bold",
                    plan.popular ? "text-white" : "text-navy"
                  )}
                >
                  ₹{(yearly ? plan.yearlyPrice : plan.monthlyPrice).toLocaleString("en-IN")}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    plan.popular ? "text-white/40" : "text-navy/40"
                  )}
                >
                  /month
                </span>
              </div>

              <GradientButton
                className={cn(
                  "w-full mt-6",
                  plan.popular && "!bg-white !text-navy hover:!shadow-lg"
                )}
                variant={plan.popular ? "outline" : "primary"}
              >
                Get Started
              </GradientButton>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={cn(
                        "h-4 w-4 mt-0.5 shrink-0",
                        plan.popular ? "text-coral-400" : "text-coral-500"
                      )}
                    />
                    <span
                      className={cn(
                        "text-sm",
                        plan.popular ? "text-white/70" : "text-navy/60"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

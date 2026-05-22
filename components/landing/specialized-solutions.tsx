"use client";

import { motion } from "framer-motion";
import { SPECIALIZED_SOLUTIONS } from "@/constants/data";
import { ShadowCard } from "@/components/shared/shadow-card";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";

export function SpecializedSolutions() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
            Specialized Solutions
          </h2>
          <p className="mt-2 text-navy/45">Purpose-built for unique restaurant formats</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SPECIALIZED_SOLUTIONS.map((sol, i) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <ShadowCard className="p-8 h-full group">
                  <IconGradientBox
                    icon={sol.icon}
                    gradient={sol.gradient}
                    size="lg"
                    className="mb-5"
                  />
                  <h3 className="font-display text-xl font-bold text-navy group-hover:text-coral-600 transition-colors">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm text-navy/50 leading-relaxed">{sol.description}</p>
                </ShadowCard>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

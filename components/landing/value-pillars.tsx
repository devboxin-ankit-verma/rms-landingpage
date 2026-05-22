"use client";

import { motion } from "framer-motion";
import { VALUE_PILLARS } from "@/constants/data";
import { ShadowCard } from "@/components/shared/shadow-card";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";
import { cn } from "@/lib/utils";

export function ValuePillars() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-beige-50/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">
            Simplify Operations.{" "}
            <span className="text-coral-500">Accelerate Growth.</span>
          </h2>
          <p className="mt-3 text-navy/50">
            One platform connecting every part of your restaurant business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {VALUE_PILLARS.map((pillar, i) => (
              <ShadowCard key={pillar.title} className={cn("p-8 border", pillar.bg, pillar.border)}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <IconGradientBox
                    icon={pillar.icon}
                    gradient={pillar.iconBg}
                    size="lg"
                    className="mb-6"
                  />
                  <h3 className="font-display text-xl font-bold text-navy">{pillar.title}</h3>
                  <p className="mt-3 text-sm text-navy/55 leading-relaxed">{pillar.description}</p>
                </motion.div>
              </ShadowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { OPERATIONS } from "@/constants/data";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { IconGradientBox } from "@/components/shared/icon-gradient-box";
import { cn } from "@/lib/utils";

export function OperationsSection() {
  return (
    <SectionWrapper className="bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
            Operations
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-navy">
            Every Role, One Ecosystem
          </h2>
          <p className="mt-4 text-lg text-navy/50">
            Purpose-built apps for every team member in your restaurant.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
          {OPERATIONS.map((op, i) => (
              <motion.div
                key={op.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="flex-shrink-0 w-72 snap-center"
              >
                <div className="hover-card relative rounded-2xl border border-navy/5 bg-beige-50/50 p-6 h-full group hover:shadow-card-hover transition-all duration-500">
                  <IconGradientBox
                    icon={op.icon}
                    gradient={op.color}
                    size="md"
                    className="mb-5 shadow-lg"
                  />
                  <h3 className="font-display text-xl font-bold text-navy">
                    {op.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/50">{op.description}</p>

                  <div className="mt-6 h-32 rounded-xl bg-white border border-navy/5 p-3 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-beige-50 to-transparent" />
                    <div className="relative space-y-2">
                      <div className="h-2 w-3/4 rounded bg-navy/10" />
                      <div className="h-2 w-1/2 rounded bg-navy/5" />
                      <div className="h-2 w-2/3 rounded bg-navy/10" />
                      <div className="mt-4 flex gap-2">
                        <div className={cn("h-8 flex-1 rounded-lg opacity-20", op.color)} />
                        <div className="h-8 w-8 rounded-lg bg-navy/5" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

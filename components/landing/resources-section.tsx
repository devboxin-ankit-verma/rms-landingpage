"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RESOURCES } from "@/constants/data";
import { ShadowCard } from "@/components/shared/shadow-card";

export function ResourcesSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-sm font-semibold text-coral-500 uppercase tracking-widest">
              Resources
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-navy">
              Grow Your Restaurant
            </h2>
          </div>
          <a
            href="#"
            className="text-sm font-semibold text-coral-600 hover:text-coral-500 flex items-center gap-1 group"
          >
            View all articles
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESOURCES.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ShadowCard className="overflow-hidden h-full group cursor-pointer">
                <div className="relative h-40 overflow-hidden bg-navy/5">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 z-10 text-[10px] font-bold uppercase tracking-wider text-coral-600 bg-white/90 backdrop-blur px-2 py-1 rounded-full">
                    {article.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-navy group-hover:text-coral-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/45 line-clamp-2">{article.excerpt}</p>
                  <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-coral-600">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </ShadowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

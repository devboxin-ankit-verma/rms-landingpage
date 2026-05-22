"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface ShadowCardProps {
  children: ReactNode;
  className?: string;
  size?: "md" | "lg";
  glow?: boolean;
  float?: boolean;
}

export function ShadowCard({
  children,
  className,
  size = "md",
  glow = false,
  float = false,
}: ShadowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      }}
      className={cn(
        "relative rounded-2xl bg-white border border-navy/[0.06] overflow-hidden",
        size === "lg" ? "shadow-premium-lg" : "shadow-premium",
        "hover-card hover:shadow-premium-hover transition-shadow duration-500",
        glow && "ring-1 ring-coral-500/10",
        float && "animate-float",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,77,109,0.03) 0%, transparent 50%, rgba(255,179,198,0.05) 100%)",
        }}
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

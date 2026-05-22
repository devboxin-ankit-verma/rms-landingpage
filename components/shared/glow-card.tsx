"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export function GlowCard({
  children,
  className,
  glow = false,
  hover = true,
}: GlowCardProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-glass",
        glow && "shadow-glow-sm",
        className
      )}
      whileHover={
        hover
          ? { y: -4, boxShadow: "0 12px 48px rgba(255,77,109,0.12)" }
          : undefined
      }
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

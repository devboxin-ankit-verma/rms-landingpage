"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode, useRef } from "react";

interface GradientButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  href?: string;
}

export function GradientButton({
  children,
  className,
  variant = "primary",
  size = "md",
  onClick,
  href,
}: GradientButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0, 0)";
  };

  const sizeClasses = {
    sm: "h-9 px-5 text-xs rounded-lg",
    md: "h-11 px-7 text-sm rounded-xl",
    lg: "h-12 px-6 text-sm rounded-xl",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-coral-500 via-coral-600 to-coral-500 text-white shadow-glow-sm hover:shadow-glow bg-[length:200%_auto] hover:bg-right",
    outline:
      "border border-navy/10 bg-white/60 backdrop-blur-sm text-navy hover:border-coral-500/40 hover:bg-coral-50/30",
    ghost: "text-navy/70 hover:text-coral-600 hover:bg-coral-50/50",
  };

  const classes = cn(
    "relative inline-flex flex-row items-center justify-center gap-2 font-semibold transition-all duration-300 overflow-hidden group whitespace-nowrap",
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  const label = (
    <span className="relative z-10 inline-flex flex-row items-center justify-center gap-2 shrink-0 [&_svg]:shrink-0">
      {children}
    </span>
  );

  const content = (
    <>
      {variant === "primary" && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      )}
      {label}
    </>
  );

  const motionProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 400, damping: 22 },
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={classes}
      onClick={onClick}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}

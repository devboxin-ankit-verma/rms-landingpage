"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export function SectionWrapper({
  children,
  className,
  id,
  dark = false,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "relative py-20 md:py-28 lg:py-32",
        dark ? "bg-navy text-white" : "",
        className
      )}
    >
      {children}
    </section>
  );
}

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const SIZES = {
  sm: { box: "h-10 w-10 rounded-lg", icon: "h-5 w-5" },
  md: { box: "h-11 w-11 rounded-xl", icon: "h-5 w-5" },
  lg: { box: "h-14 w-14 rounded-2xl", icon: "h-7 w-7" },
} as const;

type IconGradientBoxProps = {
  icon: LucideIcon;
  gradient: string;
  size?: keyof typeof SIZES;
  className?: string;
};

export function IconGradientBox({
  icon: Icon,
  gradient,
  size = "md",
  className,
}: IconGradientBoxProps) {
  const s = SIZES[size];
  return (
    <div
      className={cn(
        "icon-on-gradient inline-flex items-center justify-center shrink-0 shadow-premium",
        s.box,
        gradient,
        className
      )}
    >
      <Icon className={s.icon} strokeWidth={2} aria-hidden />
    </div>
  );
}

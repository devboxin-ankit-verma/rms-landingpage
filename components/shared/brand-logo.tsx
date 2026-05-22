import { LogoIcon } from "@/components/icons/rms-icons";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  accentClassName?: string;
};

/** RestoPOS wordmark + RMS logo icon */
export function BrandLogo({
  className,
  iconClassName,
  textClassName = "text-navy",
  accentClassName = "text-coral-500",
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoIcon className={cn("h-9 w-9 shrink-0", iconClassName)} />
      <span
        className={cn("font-display text-lg font-bold tracking-tight", textClassName)}
      >
        Resto<span className={accentClassName}>POS</span>
      </span>
    </span>
  );
}

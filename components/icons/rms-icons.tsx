import { useId } from "react";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

/** RestoPOS RMS mark: cloche (restaurant) + POS analytics bars */
export function LogoIcon({ className }: IconProps) {
  const gradId = `rms-logo-grad-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-8 w-8 shrink-0", className)}
      role="img"
      aria-label="RestoPOS restaurant management logo"
    >
      <rect width="32" height="32" rx="8" fill={`url(#${gradId})`} />
      {/* Cloche dome */}
      <path
        d="M16 8.25c-3.4 0-5.25 1.75-5.25 4.25v1.25h10.5V12.5c0-2.5-1.85-4.25-5.25-4.25z"
        fill="white"
      />
      <ellipse cx="16" cy="7.85" rx="1.35" ry="0.85" fill="white" fillOpacity="0.85" />
      {/* Serving plate base */}
      <rect x="10" y="13.75" width="12" height="2" rx="1" fill="white" fillOpacity="0.95" />
      {/* POS / RMS dashboard bars */}
      <rect
        x="11"
        y="17"
        width="10"
        height="7.5"
        rx="2"
        fill="white"
        fillOpacity="0.18"
      />
      <rect x="12.75" y="19.5" width="2" height="3.75" rx="0.5" fill="white" fillOpacity="0.9" />
      <rect x="15.5" y="18.25" width="2" height="5" rx="0.5" fill="white" />
      <rect x="18.25" y="19" width="2" height="4.25" rx="0.5" fill="white" fillOpacity="0.9" />
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4D6D" />
          <stop offset="1" stopColor="#E63956" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function IconBilling({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h2M10 15h4" />
    </svg>
  );
}

export function IconInventory({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8l-9-4-9 4v8l9 4 9-4V8z" />
      <path d="M3.3 7.7L12 12m0 0l8.7-4.3M12 12v9.5" />
    </svg>
  );
}

export function IconKitchen({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11h16M6 11V7a2 2 0 014 0v4M14 11V7a2 2 0 014 0v4" />
      <path d="M6 18h12M8 18v2h8v-2" />
    </svg>
  );
}

export function IconTable({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="7" height="7" rx="1" />
      <rect x="14" y="4" width="7" height="7" rx="1" />
      <rect x="3" y="13" width="7" height="7" rx="1" />
      <rect x="14" y="13" width="7" height="7" rx="1" />
    </svg>
  );
}

export function IconQR({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h2v2h-2zM18 14h3v3h-3zM14 18h2v3h-2zM18 18v3M21 18v3" />
    </svg>
  );
}

export function IconAnalytics({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" />
    </svg>
  );
}

export function IconCRM({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7" r="3" />
      <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
      <path d="M17 8.5a2.5 2.5 0 010 5M19 20v-2" />
    </svg>
  );
}

export function IconMultiOutlet({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn("h-6 w-6", className)} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      <path d="M9 11h2M13 11h2M9 15h6" />
    </svg>
  );
}

export const FEATURE_ICON_MAP = {
  billing: IconBilling,
  inventory: IconInventory,
  kitchen: IconKitchen,
  table: IconTable,
  qr: IconQR,
  analytics: IconAnalytics,
  crm: IconCRM,
  multi: IconMultiOutlet,
} as const;

export type FeatureIconKey = keyof typeof FEATURE_ICON_MAP;

export function FeatureIcon({ name, className }: { name: FeatureIconKey; className?: string }) {
  const Icon = FEATURE_ICON_MAP[name];
  return <Icon className={className} />;
}

/** Decorative hero SVGs */
export function HeroUtensils({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="24" cy="24" r="22" fill="#FF4D6D" fillOpacity="0.08" />
      <path d="M16 10v12c0 2.2 1.8 4 4 4m0-16v16m8-20v20c0 2.2 1.8 4 4 4" stroke="#FF4D6D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeroChefHat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="24" cy="24" r="22" fill="#FF4D6D" fillOpacity="0.06" />
      <path d="M14 28h20M16 28c0-6 3-10 8-10s8 4 8 10" stroke="#0A0F1E" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M18 20c0-2 2-4 6-4s6 2 6 4" stroke="#FF4D6D" strokeWidth="1.75" />
    </svg>
  );
}

export function HeroReceipt({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <rect x="14" y="8" width="20" height="32" rx="2" fill="white" stroke="#0A0F1E" strokeOpacity="0.1" />
      <path d="M18 16h12M18 22h8M18 28h10" stroke="#FF4D6D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

"use client";

import { TrendingUp } from "lucide-react";
import TiltedCard from "@/components/ui/tilted-card";
import { HeroDashboardIllustration } from "@/components/illustrations/hero-dashboard-illustration";
import { HeroChefHat } from "@/components/icons/rms-icons";

export function HeroTiltedShowcase() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:mx-0 lg:ml-auto">
      <div
        className="absolute -top-2 right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-white/90 shadow-premium pointer-events-none"
        aria-hidden
      >
        <HeroChefHat className="h-7 w-7" />
      </div>
      <div
        className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-coral-500/15 via-transparent to-accent-pink/10 blur-3xl pointer-events-none"
        aria-hidden
      />

      <TiltedCard
        imageContent={<HeroDashboardIllustration />}
        altText="RestoPOS restaurant management dashboard"
        captionText="RestoPOS · Live Dashboard"
        containerHeight="clamp(300px, 42vw, 420px)"
        containerWidth="100%"
        imageHeight="clamp(300px, 42vw, 420px)"
        imageWidth="100%"
        className="w-full max-w-[520px]"
        rotateAmplitude={10}
        scaleOnHover={1.04}
        showMobileWarning={false}
        showTooltip={true}
        displayOverlayContent={true}
        overlayContent={
          <div className="flex h-full w-full flex-col justify-end p-5 pointer-events-none">
            <div className="ml-auto rounded-xl border border-white/60 bg-white/95 px-4 py-3 shadow-premium max-w-[180px]">
              <p className="text-[10px] font-medium text-navy/40 uppercase tracking-wide">
                New order
              </p>
              <p className="font-display text-sm font-bold text-navy mt-0.5">Table 7 · ₹680</p>
              <p className="text-[10px] text-navy/45 mt-1">2× Biryani, 1× Raita</p>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/95 px-3 py-2 w-fit">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-emerald-700">+24% revenue today</span>
            </div>
          </div>
        }
      />
    </div>
  );
}

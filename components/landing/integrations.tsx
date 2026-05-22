"use client";

import { INTEGRATIONS } from "@/constants/data";
import { cn } from "@/lib/utils";

const INTEGRATION_COLORS: Record<string, string> = {
  Zomato: "bg-[#E23744]",
  Swiggy: "bg-[#FC8019]",
  "Uber Eats": "bg-[#06C167]",
  FoodPanda: "bg-[#D70F64]",
  Razorpay: "bg-[#072654]",
  UPI: "bg-[#097939]",
  WhatsApp: "bg-[#25D366]",
  "Google Reviews": "bg-[#4285F4]",
  Paytm: "bg-[#00BAF2]",
  PhonePe: "bg-[#5F259F]",
  Dunzo: "bg-[#000000]",
};

export function Integrations() {
  return (
    <section id="integrations" className="relative py-20 md:py-28 bg-navy overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(255,77,109,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,179,198,0.08) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-coral-400 uppercase tracking-widest">
            Integrations
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Connects With Everything You Use
          </h2>
          <p className="mt-3 text-base text-white/40">
            Delivery, payments & communication — natively synced.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {INTEGRATIONS.map((integration) => (
            <div
              key={integration.name}
              className={cn(
                "hover-card flex flex-col items-center justify-center rounded-2xl border border-white/10",
                "bg-white/5 p-5 h-32 transition-all duration-300",
                "hover:border-coral-500/40 hover:bg-white/10 hover:-translate-y-1"
              )}
            >
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl text-white text-sm font-bold font-display",
                  INTEGRATION_COLORS[integration.name] ?? "bg-coral-500"
                )}
              >
                {integration.name.slice(0, 2).toUpperCase()}
              </div>
              <p className="mt-3 font-display font-semibold text-white text-sm text-center">
                {integration.name}
              </p>
              <p className="text-[10px] text-white/30 mt-0.5">{integration.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

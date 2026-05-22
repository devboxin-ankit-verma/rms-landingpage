"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FeatureMockupProps {
  variant: string;
  className?: string;
}

export function FeatureMockup({ variant, className }: FeatureMockupProps) {
  return (
    <motion.div
      animate={{ y: [-6, 6, -6] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className={cn("relative", className)}
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-coral-500/10 via-transparent to-accent-pink/10 blur-2xl" />

      <div className="relative rounded-2xl border border-white/80 bg-white p-4 shadow-float">
        <MockupChrome />
        <MockupContent variant={variant} />
      </div>

      {variant === "billing" && (
        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -right-4 -bottom-3 rounded-xl border border-white/80 bg-white px-3 py-2 shadow-premium text-xs font-semibold text-coral-600"
        >
          ₹2,450 paid ✓
        </motion.div>
      )}

      {variant === "tables" && (
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute -left-3 top-8 rounded-xl border border-white/80 bg-white px-3 py-2 shadow-premium text-xs"
        >
          <span className="text-emerald-600 font-semibold">Table 12</span>
          <span className="text-navy/40 ml-1">· Reserved</span>
        </motion.div>
      )}

      {variant === "analytics" && (
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-2 top-6 rounded-xl border border-coral-500/20 bg-gradient-to-br from-coral-500/10 to-transparent px-3 py-2 shadow-glow-sm"
        >
          <span className="text-xs font-bold text-coral-600">+24% ↑</span>
        </motion.div>
      )}
    </motion.div>
  );
}

function MockupChrome() {
  return (
    <div className="flex items-center gap-1.5 mb-3 pb-3 border-b border-navy/5">
      <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
      <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
      <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
      <div className="ml-2 h-4 flex-1 rounded-md bg-navy/[0.04]" />
    </div>
  );
}

function MockupContent({ variant }: { variant: string }) {
  switch (variant) {
    case "billing":
      return (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-navy">Order #1847</span>
            <span className="text-xs text-coral-600 font-bold">₹1,240</span>
          </div>
          {["2× Butter Chicken", "1× Naan", "1× Lassi"].map((item) => (
            <div key={item} className="flex justify-between text-[10px] text-navy/50 py-1 border-b border-navy/5">
              <span>{item}</span>
              <span>₹{item.startsWith("2") ? "480" : "120"}</span>
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <div className="flex-1 h-7 rounded-lg bg-coral-500 flex items-center justify-center text-[10px] font-bold text-white">
              Pay Now
            </div>
            <div className="h-7 w-16 rounded-lg bg-navy/5 flex items-center justify-center text-[10px] text-navy/50">
              Split
            </div>
          </div>
        </div>
      );

    case "inventory":
      return (
        <div className="space-y-2">
          {[
            { name: "Chicken", stock: 12, status: "low" },
            { name: "Basmati Rice", stock: 45, status: "ok" },
            { name: "Paneer", stock: 8, status: "low" },
          ].map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="flex-1">
                <p className="text-[10px] font-medium text-navy">{item.name}</p>
                <div className="mt-1 h-1.5 rounded-full bg-navy/5 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      item.status === "low" ? "bg-amber-500 w-1/4" : "bg-emerald-500 w-3/4"
                    )}
                  />
                </div>
              </div>
              <span className={cn("text-[10px] font-bold", item.status === "low" ? "text-amber-600" : "text-emerald-600")}>
                {item.stock}
              </span>
            </div>
          ))}
        </div>
      );

    case "kds":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { table: "T-4", items: "Biryani ×2", time: "4m", color: "border-red-400 bg-red-50" },
            { table: "T-7", items: "Thali ×1", time: "8m", color: "border-amber-400 bg-amber-50" },
            { table: "T-2", items: "Dosa ×3", time: "2m", color: "border-emerald-400 bg-emerald-50" },
            { table: "T-9", items: "Pizza ×1", time: "6m", color: "border-amber-400 bg-amber-50" },
          ].map((ticket) => (
            <div key={ticket.table} className={cn("rounded-lg border-2 p-2", ticket.color)}>
              <p className="text-[10px] font-bold text-navy">{ticket.table}</p>
              <p className="text-[9px] text-navy/50">{ticket.items}</p>
              <p className="text-[9px] font-semibold text-navy/70 mt-1">{ticket.time}</p>
            </div>
          ))}
        </div>
      );

    case "tables":
      return (
        <div className="grid grid-cols-4 gap-1.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "aspect-square rounded-md flex items-center justify-center text-[9px] font-bold",
                i % 3 === 0
                  ? "bg-coral-100 text-coral-600 border border-coral-200"
                  : i % 3 === 1
                    ? "bg-emerald-100 text-emerald-600 border border-emerald-200"
                    : "bg-navy/5 text-navy/30 border border-navy/10"
              )}
            >
              {i + 1}
            </div>
          ))}
        </div>
      );

    case "qr":
      return (
        <div className="flex flex-col items-center gap-3 py-2">
          <div className="h-20 w-20 rounded-xl bg-navy p-2 grid grid-cols-4 gap-0.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className={cn("rounded-[1px]", i % 2 === 0 ? "bg-white" : "bg-navy")} />
            ))}
          </div>
          <p className="text-[10px] font-semibold text-navy">Scan to Order</p>
          <div className="flex gap-1">
            {["🍕", "🍔", "🥗", "🍜"].map((emoji) => (
              <span key={emoji} className="text-sm">{emoji}</span>
            ))}
          </div>
        </div>
      );

    case "analytics":
      return (
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-[10px] text-navy/40">Revenue</span>
            <span className="text-xs font-bold text-navy">₹8.45L</span>
          </div>
          <div className="h-24 flex items-end gap-1">
            {[35, 55, 40, 70, 50, 85, 65, 90, 75, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-coral-500 to-coral-400/40"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-navy/10" />
          <div className="h-2 w-3/4 rounded bg-navy/5" />
          <div className="h-2 w-1/2 rounded bg-navy/5" />
        </div>
      );
  }
}

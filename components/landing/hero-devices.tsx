"use client";

import { motion, type MotionValue } from "framer-motion";
import { Bell, TrendingUp, Smartphone, Tablet } from "lucide-react";

interface HeroDevicesProps {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
}

export function HeroDevices({ rotateX, rotateY }: HeroDevicesProps) {
  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full max-w-lg mx-auto perspective-1200"
    >
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Main dashboard */}
        <div className="relative z-10 rounded-2xl border border-white/60 bg-white/85 backdrop-blur-2xl shadow-premium-lg p-5 md:p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs text-navy/40 font-medium">Live Dashboard</p>
              <p className="text-2xl font-display font-bold text-navy">₹2,45,680</p>
              <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +24% today
              </p>
            </div>
            <div className="h-9 w-9 rounded-lg bg-coral-50 flex items-center justify-center">
              <Bell className="h-4 w-4 text-coral-500" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { l: "Orders", v: "156", c: "bg-blue-50 text-blue-600" },
              { l: "Tables", v: "18/24", c: "bg-emerald-50 text-emerald-600" },
              { l: "Staff", v: "12", c: "bg-violet-50 text-violet-600" },
            ].map((s) => (
              <div key={s.l} className={`rounded-lg p-2.5 ${s.c}`}>
                <p className="text-[10px] opacity-70">{s.l}</p>
                <p className="text-base font-bold">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="h-28 rounded-xl bg-gradient-to-t from-coral-500/10 to-transparent overflow-hidden">
            <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="heroChart" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF4D6D" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FF4D6D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,80 Q50,60 100,50 T200,30 T300,20 L300,100 L0,100Z" fill="url(#heroChart)" />
              <path d="M0,80 Q50,60 100,50 T200,30 T300,20" fill="none" stroke="#FF4D6D" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Tablet mockup */}
        <motion.div
          animate={{ y: [5, -5, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="absolute -left-4 md:-left-12 top-1/4 z-20 w-36 md:w-44"
        >
          <div className="rounded-xl border-4 border-navy/10 bg-navy p-1 shadow-float">
            <div className="rounded-lg bg-white p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <Tablet className="h-3 w-3 text-coral-500" />
                <span className="text-[9px] font-bold text-navy">KDS</span>
              </div>
              <div className="space-y-1.5">
                {["T-4 · 2m", "T-7 · 5m"].map((t) => (
                  <div key={t} className="text-[8px] p-1.5 rounded bg-emerald-50 text-emerald-700 font-medium">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mobile mockup */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute -right-2 md:-right-10 bottom-8 z-20 w-28 md:w-32"
        >
          <div className="rounded-[1.25rem] border-4 border-navy/10 bg-navy p-1 shadow-float">
            <div className="rounded-[0.85rem] bg-white p-2.5">
              <div className="flex items-center gap-1 mb-2">
                <Smartphone className="h-3 w-3 text-coral-500" />
                <span className="text-[8px] font-bold text-navy">Waiter</span>
              </div>
              <p className="text-[8px] text-navy/50">Table 7</p>
              <p className="text-[10px] font-bold text-coral-600 mt-0.5">₹680</p>
              <div className="mt-2 h-5 rounded-md bg-coral-500 flex items-center justify-center text-[7px] font-bold text-white">
                Pay
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating notification */}
        <motion.div
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -right-6 md:-right-14 -top-4 z-30 rounded-xl border border-white/70 bg-white/95 backdrop-blur-xl shadow-premium p-3 w-40"
        >
          <p className="text-[10px] text-navy/40">New Order</p>
          <p className="text-sm font-bold text-navy">Swiggy #2847</p>
          <p className="text-xs font-semibold text-coral-500">₹1,240</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

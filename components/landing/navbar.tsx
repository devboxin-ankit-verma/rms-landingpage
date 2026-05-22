"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/constants/data";
import { BrandLogo } from "@/components/shared/brand-logo";
import { GradientButton } from "@/components/shared/gradient-button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkClass = (scrolled: boolean) =>
    cn(
      "relative px-2.5 lg:px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap group",
      scrolled ? "text-white/65 hover:text-white" : "text-navy/60 hover:text-navy"
    );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "py-2" : "py-3 md:py-4"
        )}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 md:px-6 lg:px-8 transition-all duration-300",
            scrolled
              ? "bg-navy/95 backdrop-blur-xl border border-white/10 shadow-premium-lg"
              : "bg-white/80 backdrop-blur-xl border border-navy/[0.06] shadow-glass"
          )}
        >
          <a href="#home" className="shrink-0 group">
            <BrandLogo
              iconClassName="group-hover:scale-105 transition-transform"
              textClassName={scrolled ? "text-white" : "text-navy"}
              accentClassName="text-coral-500"
            />
          </a>

          <div className="hidden lg:flex items-center justify-center gap-0.5 flex-1 max-w-2xl mx-4">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={linkClass(scrolled)}>
                {link.label}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-coral-500 rounded-full group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href="#demo"
              className={cn(
                "px-3 py-2 text-sm font-semibold transition-colors",
                scrolled ? "text-white/70 hover:text-white" : "text-navy/60 hover:text-navy"
              )}
            >
              Login
            </a>
            <GradientButton size="sm" href="#demo" className="shadow-glow-sm hover:shadow-glow">
              Get Started
            </GradientButton>
          </div>

          <button
            type="button"
            className={cn("lg:hidden p-2 rounded-lg", scrolled ? "text-white" : "text-navy")}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy/98 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="flex flex-col items-center justify-center h-full gap-4 px-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-display font-semibold text-white/85 hover:text-coral-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 w-full max-w-xs mt-8">
                <GradientButton variant="outline" className="!border-white/20 !text-white w-full">
                  Login
                </GradientButton>
                <GradientButton className="w-full">Get Started</GradientButton>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

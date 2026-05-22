"use client";

import { FOOTER_LINKS } from "@/constants/data";
import { BrandLogo } from "@/components/shared/brand-logo";
import { GradientButton } from "@/components/shared/gradient-button";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy-900 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-2">
            <a href="#home">
              <BrandLogo
                textClassName="text-white text-xl"
                accentClassName="text-coral-400"
              />
            </a>
            <p className="mt-4 text-sm text-white/40 leading-relaxed max-w-xs">
              The smartest restaurant management platform. Built in India, for
              restaurants worldwide.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 h-10 rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-coral-500/50"
              />
              <GradientButton size="sm">Subscribe</GradientButton>
            </form>
          </div>

          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-sm font-semibold text-white capitalize mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-coral-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} RestoPOS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-white/30 hover:text-coral-400 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

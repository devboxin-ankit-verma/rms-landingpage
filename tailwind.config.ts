import type { Config } from "tailwindcss";
import { TAILWIND_GRADIENT_CLASSES } from "./constants/gradients";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A0F1E",
          50: "#1a2235",
          100: "#141b2d",
          900: "#050810",
        },
        coral: {
          DEFAULT: "#FF4D6D",
          50: "#FFF0F3",
          100: "#FFE0E6",
          400: "#FF6B85",
          500: "#FF4D6D",
          600: "#E63956",
        },
        beige: {
          DEFAULT: "#F5F0EB",
          50: "#FAF8F5",
          100: "#F5F0EB",
          200: "#EDE6DE",
        },
        accent: {
          pink: "#FFB3C6",
          glow: "#FF2D55",
        },
        peach: {
          DEFAULT: "#FFF5F2",
          50: "#FFFAF8",
          100: "#FFF5F2",
          200: "#FFE8E0",
        },
        mint: {
          DEFAULT: "#F0F9F4",
          100: "#E8F5EE",
        },
        sky: {
          soft: "#F0F7FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "Roboto", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        heading: ["var(--font-lobster)", "Lobster", "cursive"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-mesh":
          "radial-gradient(at 40% 20%, rgba(255,77,109,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(255,179,198,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(10,15,30,0.08) 0px, transparent 50%)",
        "aurora":
          "linear-gradient(135deg, rgba(255,77,109,0.08) 0%, rgba(255,179,198,0.05) 25%, rgba(10,15,30,0.03) 50%, rgba(255,77,109,0.06) 75%, rgba(255,179,198,0.04) 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(255,77,109,0.25)",
        "glow-lg": "0 0 60px rgba(255,77,109,0.35)",
        "glow-sm": "0 0 20px rgba(255,77,109,0.2)",
        glass: "0 8px 32px rgba(10,15,30,0.08)",
        "glass-lg": "0 24px 64px rgba(10,15,30,0.12)",
        card: "0 4px 24px rgba(10,15,30,0.06)",
        "card-hover": "0 12px 48px rgba(255,77,109,0.15)",
        premium:
          "0 2px 8px rgba(10,15,30,0.04), 0 8px 24px rgba(10,15,30,0.06), 0 24px 48px rgba(10,15,30,0.08)",
        "premium-lg":
          "0 4px 12px rgba(10,15,30,0.05), 0 16px 40px rgba(10,15,30,0.08), 0 40px 80px rgba(255,77,109,0.12)",
        "premium-hover":
          "0 8px 24px rgba(10,15,30,0.08), 0 32px 64px rgba(255,77,109,0.18), 0 0 0 1px rgba(255,77,109,0.08)",
        float: "0 20px 50px rgba(10,15,30,0.12), 0 8px 16px rgba(10,15,30,0.06)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
  safelist: [...TAILWIND_GRADIENT_CLASSES],
};

export default config;

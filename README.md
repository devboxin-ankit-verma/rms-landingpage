# RestoPOS — Premium Restaurant POS Landing Page

A premium, high-converting SaaS landing page for a Restaurant POS & Management platform.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **shadcn/ui** (Accordion, Button)
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx          # Root layout with fonts & SEO
  page.tsx            # Landing page assembly
  globals.css         # Global styles & utilities
components/
  landing/            # Section components
  shared/             # Reusable UI (GradientButton, GlowCard, etc.)
  ui/                 # shadcn/ui primitives
constants/
  data.ts             # All content & dummy data
hooks/                # Custom React hooks
lib/
  utils.ts            # cn() helper
  motion.ts           # Framer Motion variants
```

## Sections

1. Premium Navbar (glass, scroll blur, mobile menu)
2. Hero (3D dashboard mockup, aurora backgrounds)
3. Trusted By (infinite marquee)
4. Features Bento Grid (12 modules)
5. Interactive POS Showcase (auto-tabs)
6. Dark Analytics Section (AI insights)
7. Operations (horizontal scroll cards)
8. Integrations Grid
9. Testimonials (drag carousel)
10. Pricing (monthly/yearly toggle)
11. FAQ (accordion)
12. Final CTA (demo form)
13. Premium Footer

## Build

```bash
npm run build
npm start
```

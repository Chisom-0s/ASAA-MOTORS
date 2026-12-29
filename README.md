# ASAA MOTORS — Digital Showroom (Demonstration)

> **"DRIVEN BY TRUST. DEFINED BY EXCELLENCE."**

Frontend-only demonstration website for **ASAA MOTORS**, built with **Astro**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **Swiper.js**, and **Lucide Icons**, structured for static deployment on **Cloudflare Pages**.

## Project Status

**Phase 1 Complete (Awaiting Approval for Phase 2)** — Foundation, brand system, design tokens, typography hierarchy, reusable SVG logo assets, favicon, layout shell, header/footer foundations, and SEO metadata architecture.

## Stack

- [Astro](https://astro.build/) (static output)
- TypeScript (strict config)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- GSAP (for selected animations in upcoming phases)
- Swiper.js (for vehicle galleries in Phase 3)
- Lucide Icons (`@lucide/astro`)
- Google Fonts (`DM Serif Display`, `Manrope`, `JetBrains Mono`)

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Build production static bundle to dist/
npm run preview  # Preview dist/ locally
```

## Replacing Master Brand Assets

All brand SVGs live in `public/icons/` and are consumed through `src/components/BrandLogo.astro`:

- `asaa-logo-dark.svg` — Horizontal logo for dark backgrounds
- `asaa-logo-light.svg` — Horizontal logo for light backgrounds
- `asaa-emblem-dark.svg` — Standalone emblem for dark backgrounds
- `asaa-emblem-light.svg` — Standalone emblem for light backgrounds
- `asaa-lockup-dark.svg` — Stacked lockup with tagline for dark backgrounds
- `favicon.svg` — Square emblem favicon

## Placeholders Requiring Owner Confirmation

All contact details, WhatsApp numbers, showroom address, business hours, and social handles are centralized as explicit placeholders inside `src/data/site.ts`.

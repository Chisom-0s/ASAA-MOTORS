# ASAA MOTORS — Premium Automotive Dealership Website

> **"DRIVEN BY TRUST. DEFINED BY EXCELLENCE."**

Client-facing frontend demonstration of a modern, editorial digital showroom for **ASAA MOTORS**—built with **Astro**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, **Swiper.js**, and **Lucide Icons**, structured for zero-backend static deployment on **Cloudflare Pages**.

---

## Project Structure

```text
ASAA MOTORS/
├── public/
│   ├── _headers                     # Cloudflare Pages security & caching headers
│   ├── fonts/                       # Local font slot (Google Fonts loaded in SeoHead)
│   ├── icons/                       # Reusable SVG logo system & favicon
│   │   ├── asaa-emblem-dark.svg
│   │   ├── asaa-emblem-light.svg
│   │   ├── asaa-lockup-dark.svg
│   │   ├── asaa-logo-dark.svg
│   │   ├── asaa-logo-light.svg
│   │   └── favicon.svg
│   └── images/                      # Optimized local automotive & showroom imagery
├── src/
│   ├── components/
│   │   ├── BrandLogo.astro          # Swappable brand logo wrapper
│   │   ├── BrandStory.astro         # Brand intro & interactive body-style filters
│   │   ├── ContactSection.astro     # Homepage direct enquiry & WhatsApp preview
│   │   ├── DemoTestimonials.astro   # Clearly labeled demonstration quote layout
│   │   ├── FaqSection.astro         # Semantic <details>/<summary> FAQ accordion
│   │   ├── FeaturedVehicles.astro   # Asymmetric editorial flagship showcase
│   │   ├── Footer.astro             # Multi-column responsive footer
│   │   ├── Header.astro             # Sticky Midnight Navy header & mobile drawer
│   │   ├── HeroSection.astro        # Cinematic hero + rotating typewriter sequence
│   │   ├── LatestArrivals.astro     # Dark-surface Swiper.js arrivals filmstrip
│   │   ├── SeoHead.astro            # Meta, canonical, OG, Twitter & JSON-LD head
│   │   ├── SplashScreen.astro       # Once-per-session branded intro curtain
│   │   ├── VehicleCard.astro        # Reusable listing card for inventory & related
│   │   ├── VehicleDiscovery.astro   # Homepage live multi-criteria filter bar
│   │   ├── VehicleGallery.astro     # Swiper.js gallery + thumbnails + lightbox
│   │   └── WhyChooseUs.astro        # Restrained 5-pillar brand-trust section
│   ├── data/
│   │   ├── demo-vehicles.ts         # 10-vehicle local demonstration catalog
│   │   ├── navigation.ts            # Primary header & footer route definitions
│   │   ├── site-content.ts          # Trust pillars, categories, FAQs & demo quotes
│   │   ├── site.ts                  # Centralized brand config & owner placeholders
│   │   └── vehicles.ts              # Strict TypeScript Vehicle data contract
│   ├── layouts/
│   │   └── BaseLayout.astro         # Shared document shell & skip link
│   ├── pages/
│   │   ├── vehicles/
│   │   │   ├── index.astro          # Full searchable/filterable/sortable inventory
│   │   │   └── [slug].astro         # Dynamic vehicle detail pages (10 routes)
│   │   ├── 404.astro                # Branded 404 fallback page
│   │   ├── about.astro              # About ASAA MOTORS + editable profile slots
│   │   ├── contact.astro            # Contact placeholders + WhatsApp builder + FAQ
│   │   ├── index.astro              # Flagship showroom homepage
│   │   ├── robots.txt.ts            # Dynamic static robots.txt endpoint
│   │   └── sitemap.xml.ts           # Dynamic static XML sitemap endpoint
│   ├── styles/
│   │   └── global.css               # Tailwind v4 @theme brand tokens & primitives
│   └── utils/
│       ├── format.ts                # Currency & mileage formatters
│       ├── seo.ts                   # Factual Schema.org JSON-LD builders
│       └── whatsapp.ts              # Prefilled WhatsApp message generator
├── .env.example                     # Optional SITE_URL documentation
├── .node-version                    # Node 22 pin for Cloudflare Pages
├── astro.config.mjs                 # Static Astro + Tailwind Vite config
├── DEPLOYMENT.md                    # Step-by-step Cloudflare Pages guide
├── package.json
└── tsconfig.json
```

---

## Technology Stack

- **Framework**: Astro 7 (`output: "static"`)
- **Language**: TypeScript (strict configuration)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with official brand design tokens
- **Motion**: GSAP (editorial hero reveal) + CSS transitions/keyframes (with `prefers-reduced-motion` support)
- **Galleries & Carousels**: Swiper.js (Latest Arrivals carousel + Vehicle Detail gallery)
- **Icons**: Lucide (`@lucide/astro`)
- **Typography**: Google Fonts — `DM Serif Display` (editorial display), `Manrope` (UI/body), `JetBrains Mono` (specs/accents)
- **Deployment Target**: Cloudflare Pages (`npm run build` → `dist/`)

### Brand Colour Tokens

| Colour | Hex | Application |
|---|---|---|
| Midnight Navy | `#0B1F44` | Primary brand surface, navigation, dark bands |
| Royal Gold | `#D4AF37` | Strategic brand accent, primary CTAs, hairlines |
| Ivory White | `#F8F9FA` | Main light showroom canvas |
| Charcoal Black | `#1A1A1A` | Primary body copy & high-contrast dark surfaces |

---

## Local Development & Build

### Prerequisites
- Node.js 20+ (Node 22 recommended; see `.node-version`)
- npm 10+

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:4321)
npm run dev

# 3. Run Astro & TypeScript diagnostics
npm run check

# 4. Build production static bundle to dist/
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Features Implemented

- **Brand System & Swappable SVG Identity**: Dark/light horizontal logos, standalone emblems, stacked lockup, and favicon inside `public/icons/`.
- **Session-Aware Splash Experience**: ~4.2s Midnight Navy & Royal Gold intro with skip button, `sessionStorage` single-play guard, `<noscript>` fallback, and reduced-motion bypass.
- **Cinematic Hero & Typewriter**: Full-bleed twilight coupe photography, GSAP reveal, and looping character-by-character rotating tagline sequence.
- **Interactive Vehicle Discovery & Full Inventory (`/vehicles`)**: Live search, cascading Make → Model filter, Category/Body Type, Min/Max Price, Year, Condition, Transmission, Fuel Type, multi-criteria sorting, URL query hydration, active filter chips, mobile filter drawer, and empty state.
- **Dynamic Vehicle Detail Pages (`/vehicles/[slug]`)**: Swiper.js gallery with thumbnails and fullscreen keyboard-navigable lightbox, 12-point technical specification grid, feature list, prefilled WhatsApp enquiry workflow, and smart-matched related vehicles.
- **About (`/about`), Contact (`/contact`) & 404 (`/404`)**: Editorial brand pages with interactive client-side WhatsApp enquiry composer, comprehensive FAQs, and honest editable business placeholders.
- **Technical SEO**: Unique titles/descriptions, canonical URLs, Open Graph, Twitter Cards, `/sitemap.xml`, `/robots.txt`, and factual Schema.org JSON-LD (`AutoDealer`, `WebSite`, `CollectionPage`, `Car`, `ContactPage`, `FAQPage`, `BreadcrumbList`).

---

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for complete Cloudflare Pages setup instructions (`npm run build` → `dist`, optional `SITE_URL` variable, custom domain guide, and pre-launch checklist).

---

## Outstanding Placeholders Requiring Owner Confirmation

- **Dealership Contact Details** (`src/data/site.ts`): Official WhatsApp number, telephone, email, showroom address, opening hours, and social media URLs.
- **Live Vehicle Inventory & Currency** (`src/data/demo-vehicles.ts`): Replace the 10 sample vehicles and USD demonstration prices with real stock, photography, and local currency.
- **Dealership Background & Team** (`src/pages/about.astro`): Populate the 4 owner-confirmation profile slots (Company Background, Leadership/Team, Facilities, Confirmed Policies).
- **Verified Customer Testimonials** (`src/data/site-content.ts`): Replace the clearly marked demonstration quote slots with authentic buyer reviews (or remove until available).
- **Production Domain** (`SITE_URL` env var / `astro.config.mjs`): Set the live domain once provisioned.

---

## Known Limitations (Demonstration Phase)

- Frontend-only static architecture: no backend API, database, authentication, admin CMS, image upload service, or payment gateway.
- WhatsApp buttons operate in Copy/Preview placeholder mode until a verified `whatsappNumber` is added to `src/data/site.ts`.
- All vehicle listings represent demonstration content rather than live showroom availability.

---

## Future Production Recommendations

When approved for a full production platform phase, the existing data contracts (`src/data/vehicles.ts`) and modular component boundaries allow straightforward integration of:

1. **Headless CMS or Database-Backed Inventory** (e.g., Sanity, Strapi, or Cloudflare D1/PostgreSQL + R2 media storage) replacing `src/data/demo-vehicles.ts`.
2. **Authenticated Admin Inventory Dashboard** for adding/editing stock, marking vehicles Reserved/Sold, and uploading multi-angle photography.
3. **CRM / Enquiry Tracking** for logging WhatsApp and web leads alongside analytics.
4. **Automated Image Pipeline** (AVIF/WebP responsive `srcset`) backed by object storage CDN transforms.

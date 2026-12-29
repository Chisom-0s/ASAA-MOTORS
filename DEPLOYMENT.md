# Cloudflare Pages Deployment Guide — ASAA MOTORS

This project is preconfigured as a static Astro website optimized for **Cloudflare Pages** with zero server runtime, Workers, D1, or R2 dependencies.

## 1. Repository & Branch

- **GitHub Repository**: `https://github.com/Chisom-0s/ASAA-MOTORS.git`
- **Production Branch**: `main`

## 2. Cloudflare Pages Build Settings

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub and select the **ASAA-MOTORS** repository.
3. Configure the build settings:

| Setting | Value |
|---|---|
| **Framework preset** | `Astro` |
| **Production branch** | `main` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` (default) |

Node.js version `22` is pinned automatically via [`.node-version`](./.node-version).

## 3. Optional Environment Variables

No secrets or API keys are required. To make canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` automatically match your live domain, add one optional variable under **Settings → Environment variables**:

| Variable | Example Value | Purpose |
|---|---|---|
| `SITE_URL` | `https://asaa-motors.pages.dev` or `https://asaamotors.com` | Sets Astro `site` URL at build time |

> Note: After adding or changing `SITE_URL`, trigger a fresh deployment so `sitemap.xml`, `robots.txt`, and canonical `<link>` tags regenerate with the live domain.

## 4. Included Edge Security & Caching Headers

[`public/_headers`](./public/_headers) is deployed automatically by Cloudflare Pages and configures:

- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`) across all routes.
- Immutable 1-year browser/edge caching (`max-age=31536000, immutable`) for hashed bundles in `/_assets/*`.
- 30-day caching for `/images/*` and `/icons/*`.

## 5. Custom Domain Setup (When Ready)

1. In your Cloudflare Pages project, open **Custom domains → Set up a custom domain**.
2. Enter your verified dealership domain (e.g., `www.asaamotors.com` or `asaamotors.com`).
3. Follow Cloudflare DNS prompts (CNAME or Cloudflare-managed DNS zone) — SSL/TLS certificates provision automatically.
4. Update `SITE_URL` in Cloudflare Pages environment variables to match the final custom domain and redeploy.

## 6. Pre-Launch Owner Checklist

Before pointing a live public domain to this showroom, replace placeholder values in:

1. `src/data/site.ts` — Official WhatsApp number (`whatsappNumber`), phone number, email, showroom address, opening hours, social handles, and `isDemonstration: false`.
2. `src/data/demo-vehicles.ts` — Replace demonstration listings and USD sample prices with verified ASAA MOTORS stock.
3. `src/data/site-content.ts` — Replace demonstration testimonials with verified customer feedback (or remove the section until reviews are collected).
4. `src/pages/about.astro` — Populate the 4 owner-confirmation profile slots (Company Background, Team, Showroom Facilities, Policies).
5. `public/icons/` — Optionally swap SVG logo interpretations with final client master vector files using identical filenames.

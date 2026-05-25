# Tagus Relocation

Boutique relocation marketing site spanning two verticals under one brand:

- **`/portugal`** — English, premium US/UK audience, led by Domingos.
- **`/espana`** — Spanish (voseo argentino), Argentine audience, led by Sonia.
- **`/`** — bifurcating splash page that routes visitors to the right vertical.

The marketing thesis is the river *Tagus*: the bridge between Spain and Portugal, and the metaphor for the client's journey.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** — tokens defined in `app/globals.css` via `@theme inline`
- **`next/font`** — Cormorant Garamond (serif) + Inter (sans), self-hosted
- **`@vercel/analytics`** + GA4 + Meta Pixel (consent-gated)
- **Calendly inline embeds** for booking
- **`next/og`** `ImageResponse` for dynamic favicon, apple icon, and OG images

No CMS, no i18n libraries, no animation libraries, no UI kits, no backend.

## Commands

```bash
npm install        # one-time
npm run dev        # local dev at http://localhost:3000
npm run build      # production build (also runs TypeScript + lint indirectly)
npm run start      # serve the production build locally
npm run lint       # ESLint
```

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in what you need. Anything left blank is degraded gracefully — no broken scripts, no crashes.

| Variable | Purpose | Required for prod |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute origin used in canonical URLs, `sitemap.xml`, `robots.txt`, OG image URLs. | Yes |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 measurement ID. Loads only after cookie consent. | Optional |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel ID. Loads only after cookie consent. | Optional |
| `NEXT_PUBLIC_CALENDLY_PT` | Full Calendly event URL for the Portugal consultation embed. | Recommended |
| `NEXT_PUBLIC_CALENDLY_ES` | Full Calendly event URL for the Spain consulta embed. | Recommended |

When `NEXT_PUBLIC_GA4_ID` or `NEXT_PUBLIC_META_PIXEL_ID` are blank, no script is injected at all. When the Calendly URLs are blank, the page shows a styled placeholder instead of the embed.

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import**. Framework auto-detects as Next.js.
3. Add the environment variables from `.env.local.example` under **Settings → Environment Variables** (apply to **Production**, **Preview**, and **Development** as needed).
4. Set the custom domain (e.g. `tagusrelocation.com`) and update `NEXT_PUBLIC_SITE_URL` to match.
5. Deploy. Vercel Analytics is enabled automatically because the package is wired into the root layout.

## Customizing content

### Calendly URLs
Edit `.env.local` (or the Vercel environment variable panel) and redeploy. The relevant variables are `NEXT_PUBLIC_CALENDLY_PT` and `NEXT_PUBLIC_CALENDLY_ES`. The `CalendlyEmbed` component handles the rest.

### Testimonials
Open `app/portugal/page.tsx` (English) or `app/espana/page.tsx` (Spanish). Each file has a `testimonials` array near the top — replace the `[PLACEHOLDER]` entries with real quotes. Each entry takes `initials`, `name`, `origin`, `quote`. The avatar is rendered from initials; swap to `<Image>` if you have real headshots.

### Hero photos
- `public/domingos.png` — used on `/portugal` hero
- `public/sonia.png` — used on `/espana` hero

Replace these files (keep the same filenames) and `next/image` will pick them up. For best results, use portrait photos at 4:5 aspect ratio, at least 1200px wide.

### Splash backgrounds
- `public/portugal-bg.png`
- `public/espana-bg.png`

Same idea — replace in place. The splash cards crop with `object-cover` so any landscape orientation works.

### Body copy / pricing / services
Each vertical's page (`app/portugal/page.tsx`, `app/espana/page.tsx`) keeps copy in typed arrays (`services`, `packages`, `steps`, `testimonials`) at the top of the file. Edit values, save, redeploy.

## Brand system

### Logo components

```ts
import { Logo, LogoMark, LogoWordmark } from "@/components/brand";

<Logo size="md" variant="default" />       // full lockup: river mark + Tagus + Relocation Co.
<LogoMark size="sm" variant="default" />   // river wave only (favicon, social avatar)
<LogoWordmark size="sm" variant="default" /> // Tagus + Relocation Co. (compact nav)
```

**Sizes:** `sm` · `md` · `lg` · `xl`
**Variants:**
- `default` — text in tagus-deep, river in tagus-gold (for cream / white surfaces)
- `inverted` — text in tagus-ivory, river in tagus-gold (for tagus-deep / black surfaces)
- `mono-dark` — everything in tagus-deep (print, single-color reproduction)
- `mono-light` — everything in tagus-ivory (dark surfaces, monochrome)

All three components are Server Components with proper `role="img"` + `aria-label`. Sizes, strokes, and margins are defined in `components/brand/tokens.ts` — adjust there if you ever need to tune the scale system.

### Where each component is used

- Home splash header → `Logo` (`md`)
- Country pages NavBar → `LogoWordmark` (`sm`) — the nav is 48px tall, so the river mark would overcrowd
- Country pages Footer → `Logo` (`md`)

### Favicon, apple icon, OG images

This project uses **Next.js convention files**, not static assets in `/public`:

| File | What it generates | Sizes |
|---|---|---|
| `app/icon.tsx` | Browser favicon | 32×32 PNG |
| `app/apple-icon.tsx` | iOS home-screen icon | 180×180 PNG |
| `app/opengraph-image.tsx` | OG image for `/` | 1200×630 PNG |
| `app/portugal/opengraph-image.tsx` | OG image for `/portugal` | 1200×630 PNG |
| `app/espana/opengraph-image.tsx` | OG image for `/espana` | 1200×630 PNG |

Next.js generates these at build time from the `ImageResponse` JSX and automatically injects the right `<link rel="icon">` / `<meta property="og:image">` tags. **You do not need static `.ico` or `og-default.jpg` files** in production — the dynamic generation handles everything.

A static `public/favicon.svg` is also shipped for browsers that prefer SVG icons.

### Generating static `.ico` / `.png` / `.jpg` brand assets (optional)

If you need standalone files (for an email signature, a print piece, an external app, a `.ico` for legacy clients), there are two routes.

**Option 1 — capture the rendered components with Puppeteer.** Create `scripts/export-brand-assets.mjs`:

```js
// scripts/export-brand-assets.mjs
// Requires: npm install --save-dev puppeteer
// Usage: npm run dev   (in another terminal)
//        node scripts/export-brand-assets.mjs
import puppeteer from "puppeteer";
import fs from "node:fs/promises";

const browser = await puppeteer.launch();
const page = await browser.newPage();

// Favicon source (PNG from icon convention)
await page.goto("http://localhost:3000/icon", { waitUntil: "networkidle0" });
await page.screenshot({ path: "public/favicon-32.png", omitBackground: true });

// Apple touch icon
await page.goto("http://localhost:3000/apple-icon", { waitUntil: "networkidle0" });
await page.screenshot({ path: "public/apple-touch-icon.png", omitBackground: false });

// Default OG image
await page.goto("http://localhost:3000/opengraph-image", { waitUntil: "networkidle0" });
await page.screenshot({ path: "public/og-default.jpg", type: "jpeg", quality: 92 });

await browser.close();
```

Add `"export-assets": "node scripts/export-brand-assets.mjs"` to your npm scripts. Then convert `public/favicon-32.png` → `public/favicon.ico` with [`png-to-ico`](https://www.npmjs.com/package/png-to-ico) (`npx png-to-ico public/favicon-32.png > public/favicon.ico`) or any online converter.

**Option 2 — manual export.** Open the rendered pages in a browser:
- `http://localhost:3000/icon` → 32×32 favicon PNG
- `http://localhost:3000/apple-icon` → 180×180 apple-touch-icon
- `http://localhost:3000/opengraph-image` → 1200×630 OG
- `http://localhost:3000/portugal/opengraph-image` and `/espana/opengraph-image` → vertical-specific OGs

Right-click → **Save Image As** (Chrome / Safari serve them as plain PNG responses). Convert to `.ico` with the tool of your choice if you really need the legacy format.

## Project structure

```
app/
  layout.tsx                       Root layout, fonts, Vercel Analytics, ClientAnalytics
  page.tsx                         Home / splash bifurcator
  globals.css                      Tailwind v4 + Tagus design tokens
  icon.tsx                         Dynamic favicon (32×32 PNG)
  apple-icon.tsx                   Dynamic apple touch icon (180×180)
  opengraph-image.tsx              Dynamic OG image for /
  sitemap.ts                       /sitemap.xml
  robots.ts                        /robots.txt
  privacy/page.tsx                 Privacy placeholder (noindex)
  terms/page.tsx                   Terms placeholder (noindex)
  portugal/
    page.tsx                       Portugal landing (English)
    opengraph-image.tsx            OG for /portugal
  espana/
    page.tsx                       España landing (Spanish, voseo)
    opengraph-image.tsx            OG for /espana
  _components/
    SplashChoice.tsx               Two-card bifurcator on /
    NavBar.tsx                     Country-page nav (reused for PT + ES)
    Footer.tsx                     Country-page footer (reused for PT + ES)
    CalendlyEmbed.tsx              Inline Calendly widget with graceful fallback
    TrackedLink.tsx                Link wrapper that fires `cta_click`
    ClientAnalytics.tsx            Consent banner + conditional GA4 / Pixel loaders

components/brand/                  Brand system (Server Components)
  Logo.tsx
  LogoMark.tsx
  LogoWordmark.tsx
  RiverWave.tsx                    Internal SVG used by Logo + LogoMark
  tokens.ts                        Sizes, colors, spacing for the logo system
  index.ts                         Barrel

lib/
  analytics.ts                     trackCTA() — fires gtag + fbq when present

public/
  domingos.png                     Portugal hero portrait
  sonia.png                        España hero portrait
  portugal-bg.png                  Splash card background (Portugal)
  espana-bg.png                    Splash card background (España)
  favicon.svg                      Static SVG favicon
```

## Design tokens

Defined as CSS custom properties in `app/globals.css` and exposed as Tailwind utilities via `@theme inline`:

| Token | Value | Tailwind utility |
|---|---|---|
| `--tagus-deep` | `#0F2A44` | `bg-deep`, `text-deep`, `border-deep` |
| `--tagus-river` | `#2C5282` | `bg-river`, `text-river` |
| `--tagus-gold` | `#C9A961` | `bg-gold`, `text-gold` |
| `--tagus-ivory` | `#F8F4ED` | `bg-ivory`, `text-ivory` |
| `--tagus-stone` | `#2D2D2D` | `bg-stone`, `text-stone` |
| `--tagus-mist` | `#E8E4DD` | `bg-mist`, `text-mist` |

Headings (`h1`–`h5`) default to Cormorant Garamond at `font-weight: 500`. Body defaults to Inter.

## Analytics & consent

The cookie banner (`app/_components/ClientAnalytics.tsx`) blocks GA4 and Meta Pixel until the user accepts. The user's choice is stored in `localStorage["tagus_consent"]` (`"accepted"` / `"rejected"`). To reset for testing: DevTools → Application → Local Storage → delete the key, reload.

`cta_click` events fire from anywhere we mounted `TrackedLink`. Current label inventory:

- `splash_portugal`, `splash_espana` (home splash cards)
- `nav_cross_link`, `nav_consultation` (country navs)
- `footer_cross_link`
- `hero_consultation_pt`, `hero_consultation_es`

To add a new tracked CTA, swap a `<Link>` or `<a>` for `<TrackedLink href=... label="some_descriptive_label" locale="en" | "es">`.

Vercel Analytics is cookie-less and loads regardless of consent — it provides pageview / route metrics that don't require GDPR opt-in.
# tagus-relocation

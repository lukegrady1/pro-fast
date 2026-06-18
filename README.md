# Pro-Fast Sheet Metal & Ductwork — Website

Six-page marketing site for Pro-Fast Sheet Metal & Ductwork LLC (HVAC + custom
sheet metal, MetroWest MA). Built to the spec in `HANDOFF.md` / `DESIGN.md`.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — CSS-first tokens in `src/app/globals.css` (`@theme`)
- **Motion** (`motion/react`) — scroll reveals, counters, parallax, toggles
- **Phosphor Icons** (exclusively)
- **react-compare-slider** — before/after
- Fonts: **Archivo** (display) + **Inter** (body) via `next/font/google`

## Getting started

```bash
npm install
cp .env.example .env.local   # add NEXT_PUBLIC_GHL_WEBHOOK_URL
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Environment

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_GHL_WEBHOOK_URL` | GoHighLevel webhook the contact quote form POSTs to. |

## Editing content

**All copy lives in `src/lib/content.ts`.** Anything tagged `[PH]` is placeholder
content invented for the build — do a find-pass on `[PH]` before launch (full
list in `HANDOFF.md`). NAP, services, stats, testimonials, and service-area
towns are all there.

## Structure

```
src/
  app/            routes: / services residential commercial about contact
                  + opengraph-image, icon.svg, sitemap, robots, not-found
  components/     Header, Footer, StickyCallBar, Hero, ServiceGrid, QuoteForm, …
  lib/            content.ts (copy), icons.ts (Phosphor registry), seo.ts (JSON-LD)
```

## Before launch

See the QA checklist in `HANDOFF.md §7` — replace all `[PH]` content, confirm
the webhook URL, swap the placeholder logo/photos, and verify Lighthouse targets.

# CLAUDE_CODE_HANDOFF.md — Pro-Fast Sheet Metal & Ductwork LLC

**Read first:** Load and obey the `bencium-impact-ux-designer` skill — it is **authoritative** for all visual/UX decisions. This handoff supplies facts, structure, tokens, and acceptance criteria. When in doubt on craft (spacing, hierarchy, motion feel), defer to the skill. Pair it with `DESIGN.md` (in this repo) for direction and rationale.

---

## ⚠️ PLACEHOLDER CONTENT — REPLACE BEFORE LAUNCH

Everything below tagged `[PH]` was invented to build a complete site. Confirmed-real facts are tagged `[REAL]`. Do a find-pass on `[PH]` before going live.

| Field | Value | Status |
|---|---|---|
| Business name | Pro-Fast Sheet Metal & Ductwork LLC | `[REAL]` |
| Primary phone (all CTAs) | **508-981-7055** | `[REAL]` |
| Positioning | 50/50 residential / commercial | `[REAL]` |
| Audience | Homeowners, GCs/builders, property managers | `[REAL]` |
| Service area | Marlborough, Northborough + surrounding MetroWest/Central MA | `[REAL]` |
| HQ address | 729 Farm Rd, Marlborough, MA 01752 | `[PH]` — confirm |
| Email | info@profasthvac.com | `[PH]` |
| Year established | 2009 (15+ yrs) | `[PH]` |
| Ownership | Family-owned & operated | `[PH]` |
| Hours | Mon–Fri 7:00a–5:00p; **24/7 emergency** | `[PH]` |
| Google rating | 4.9 ★ (80+ reviews) | `[PH]` |
| Certs/licenses | EPA Certified · NATE Technicians · MA Sheet Metal License · Licensed & Insured | `[PH]` |
| Manufacturer | Carrier / Trane / Mitsubishi (mini-splits) | `[PH]` |
| Offers | Free estimates · Residential financing available | `[PH]` |
| Reviews/testimonials | 3 placeholder quotes (below) | `[PH]` |
| Logo / photos | Use GBP photos as placeholders | `[PH]` |
| GHL webhook | `NEXT_PUBLIC_GHL_WEBHOOK_URL` (env placeholder) | `[PH]` |

**Extended service-area towns (`[PH]` — trim/confirm):** Marlborough, Northborough, Westborough, Southborough, Shrewsbury, Hudson, Boylston, West Boylston, Worcester, Framingham, Berlin, Bolton, Grafton.

---

## 1. Tech Stack (lock — Grady Digital standard)

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS **v4** (CSS-first config, `@theme` tokens)
- **Animation:** **Motion** (`motion/react`) — no other animation libs
- **Icons:** **Phosphor Icons** exclusively (`@phosphor-icons/react`)
- **Before/After:** `react-compare-slider`
- **Forms:** native React → POST to `process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL`
- **Fonts:** `next/font/google` — Archivo (display) + Inter (body)
- **Deploy:** Netlify or Vercel (both fine; default Vercel)
- **Maps:** Google Maps embed iframe on Contact (no API key needed)

```bash
npm i motion @phosphor-icons/react react-compare-slider
```

---

## 2. Design Tokens (Tailwind v4 `@theme`)

```css
@import "tailwindcss";

@theme {
  --color-red:        #C8102E;
  --color-red-dark:   #9E0C23;
  --color-navy:       #122A4A;
  --color-navy-deep:  #0A1A30;
  --color-ink:        #14181F;
  --color-slate:      #5B6573;
  --color-steel:      #C9CED6;
  --color-mist:       #F4F6F9;

  --font-display: "Archivo", system-ui, sans-serif;
  --font-body:    "Inter", system-ui, sans-serif;

  --radius-sharp: 2px;
  --radius-card:  4px;

  --ease-out-expo:  cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out-quint: cubic-bezier(0.16, 1, 0.3, 1);
}
```

**Corners stay sharp (0–4px).** Shadows soft + navy-tinted. Hairline borders use `--color-steel` at 1px.

---

## 3. Sitemap & Routes

```
app/
  layout.tsx            ← fonts, <Header/>, <Footer/>, <StickyCallBar/>
  page.tsx              ← Home
  services/page.tsx     ← Services (dual-track toggle)
  residential/page.tsx  ← Residential HVAC
  commercial/page.tsx   ← Commercial & New Construction
  about/page.tsx        ← About
  contact/page.tsx      ← Contact + quote form
components/
  Header.tsx  Footer.tsx  StickyCallBar.tsx
  Hero.tsx  AudienceDoors.tsx  ServiceCard.tsx  ServiceGrid.tsx
  TrustStrip.tsx  StatCounter.tsx  BeforeAfter.tsx
  ProcessSteps.tsx  Testimonials.tsx  CTABand.tsx
  QuoteForm.tsx  TrackToggle.tsx  Reveal.tsx (motion wrapper)
lib/
  content.ts  ← all copy + service data in one typed object (easy [PH] swap)
```

Put **all copy in `lib/content.ts`** so placeholder replacement is one file.

---

## 4. Global Components

**Header** — logo left; nav (Home, Services, Residential, Commercial, About, Contact); right side `Get a Quote` (ghost) + `508-981-7055` (red, phone icon). Compresses + shadow after 80px scroll. Mobile: slide-in drawer.

**StickyCallBar** — mobile only, fixed bottom: `Call Now` (red) | `Get Quote` (navy). Always visible.

**Footer** — navy-deep. Logo, NAP block, hours, service-area list, quick links, cert badges row, copyright. Thin red top rule.

**Reveal** — reusable `motion/react` wrapper: `whileInView` opacity 0→1, y 24→0, `once:true`, expo-out, `prefers-reduced-motion` → opacity-only.

---

## 5. Section Specs

### HOME

**1. Hero** (navy-deep bg, subtle brushed-metal layer w/ ≤12px parallax)
- Eyebrow `[REAL]`: "SERVING MARLBOROUGH, NORTHBOROUGH & METROWEST"
- H1 `[PH]`: **"Precision HVAC & Sheet Metal — Done Fast, Done Right."**
- Sub `[PH]`: "Residential comfort and commercial fabrication from one MetroWest team that sweats the details. Licensed, insured, and 24/7 when it counts."
- CTAs: `Call 508-981-7055` (red, primary) + `Get a Free Quote` (steel outline)
- Trust strip: ★ 4.9 `[PH]` · 15+ Years `[PH]` · Licensed & Insured `[PH]` · 24/7 Emergency `[PH]`
- Motion: staggered line reveal (§5 DESIGN.md).

**2. Audience Doors** — two large split panels:
- *For Your Home* (residential icon, → /residential)
- *For Your Business* (commercial icon, → /commercial)
- Hover: panel image scales 1.03, red label underline draws in.

**3. Service Grid** — `TrackToggle` (Residential default / Commercial), 4 `ServiceCard`s per track. Card = Phosphor icon, title, one-line desc, "Learn more →". Hover lift + red top-border draw.

**4. Why Pro-Fast** — 3–4 differentiators w/ `StatCounter`s (count-up):
- `15+` Years in business `[PH]`
- `2,400+` Jobs completed `[PH]`
- `< 24 hr` Typical response `[PH]`
- `100%` Licensed & insured `[REAL-ish]`

**5. Before/After** — `react-compare-slider`. Caption: "From bare framing to finished ductwork." Use GBP photos `[PH]`.

**6. Process** — 3 steps: `01 Call or request a quote` → `02 We plan & price it precisely` → `03 Fast, clean install — done right.` Numbers in red display type; connecting hairline draws on scroll.

**7. Testimonials** `[PH]` — 3 cards + "★ 4.9 on Google":
- "Pro-Fast had our AC back up and running the same day — clean work, fair price." — *Homeowner, Northborough*
- "On-spec ductwork, delivered on schedule. Our GC's go-to sheet metal shop." — *Project Manager, Marlborough*
- "Replaced our whole system and walked us through every option. No pressure, just pros." — *Homeowner, Shrewsbury*

**8. CTA Band** (navy-deep) — H2 "Ready when you are." + phone + inline quote-form entry.

---

### SERVICES — full `TrackToggle`; each service gets icon, 2–3 sentence desc, bullet of inclusions, CTA. Residential and Commercial lists per DESIGN.md §6.

### RESIDENTIAL — homeowner-warm hero; expanded 4 services; "Free estimates + financing" callout `[PH]`; emergency-service highlight; reviews; CTA.

### COMMERCIAL — authority-forward hero ("GC-ready. On spec. On schedule."); fabrication + ductwork design + RTUs + commercial HVAC; proof points (capacity, lead times, coordination) `[PH]`; CTA aimed at PMs/GCs.

### ABOUT — story `[PH]`, family-owned values, certs & licenses badge row `[PH]`, service-area map, team note.

### CONTACT
- `QuoteForm`: Name, Phone, Email, Service Type (select: Residential / Commercial / Emergency), Message. Client-side validation. POST JSON → `NEXT_PUBLIC_GHL_WEBHOOK_URL`. Success + error states. **Honeypot** field for spam.
- Sidebar: phone (click-to-call), email, hours, service-area list, Google Maps embed `[PH]` address.

---

## 6. Build Order

1. Scaffold Next.js + TS + Tailwind v4; wire `@theme` tokens; install deps; load fonts.
2. `lib/content.ts` — drop in all copy/service data (with `[PH]` flags as comments).
3. `Reveal` motion wrapper + reduced-motion handling.
4. Header + Footer + StickyCallBar (layout.tsx).
5. Home sections 1→9 in order.
6. Services (TrackToggle) → Residential → Commercial.
7. About → Contact (QuoteForm + webhook).
8. Responsive pass (375 / 768 / 1280).
9. Motion polish per DESIGN.md §5.
10. QA checklist below.

---

## 7. QA Checklist (pre-deploy)

- [ ] All CTAs dial **508-981-7055** (`tel:+15089817055`)
- [ ] Quote form POSTs to `NEXT_PUBLIC_GHL_WEBHOOK_URL`; success + error states; honeypot present
- [ ] Phosphor Icons only — no mixed icon sets
- [ ] `prefers-reduced-motion` disables transforms site-wide (opacity-only fades remain)
- [ ] Keyboard nav + visible red focus rings on all interactive els
- [ ] WCAG AA contrast verified (esp. red text — large/bold only on navy)
- [ ] No layout shift on scroll-reveal; `once:true` set
- [ ] Before/After slider works on touch + mouse
- [ ] TrackToggle keyboard-accessible; content crossfades cleanly
- [ ] Responsive at 375 / 768 / 1280; sticky bar mobile-only
- [ ] All `[PH]` content findable in `lib/content.ts`
- [ ] Metadata/SEO: title, description, OG tags, `LocalBusiness` JSON-LD (NAP + service area)
- [ ] Lighthouse: Perf ≥90 · A11y ≥95 · SEO ≥95 · Best Practices ≥95
- [ ] Favicon + OG image from logo
- [ ] 404 page on-brand

---

## 8. SEO Notes

- `LocalBusiness` (HVACBusiness) JSON-LD: name, phone 508-981-7055, address `[PH]`, `areaServed` = town list, `geo`, hours `[PH]`, `priceRange`.
- Per-page titles: e.g. "HVAC & Sheet Metal in Marlborough & Northborough MA | Pro-Fast".
- Service-area towns named in Residential/Commercial body copy + footer for local relevance.
- Alt text on all images describing the work shown.

---

*End of handoff. Build with the `bencium-impact-ux-designer` skill driving craft; this doc driving facts & structure.*
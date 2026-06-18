# DESIGN.md — Pro-Fast Sheet Metal & Ductwork LLC

> **Authoritative visual/UX skill:** `bencium-impact-ux-designer`. Where this doc and the skill conflict on visual/UX decisions, **the skill wins.** This doc supplies the brand, content, and structure; the skill supplies the craft.

---

## 0. Snapshot

| | |
|---|---|
| **Business** | Pro-Fast Sheet Metal & Ductwork LLC |
| **Industry** | HVAC + custom sheet metal / ductwork fabrication |
| **Positioning** | True 50/50 — residential HVAC service **and** commercial fab/install |
| **Audience** | Homeowners, GCs/builders, property managers (all three) |
| **Primary phone (CTA)** | **508-981-7055** |
| **Service area** | Marlborough, Northborough & surrounding MetroWest / Central MA |
| **Conversion goal** | Phone calls first, quote-request form second (GHL webhook) |
| **Scope** | Multi-page website — 6 distinct pages, Growth tier (not a single landing page) |

> ⚠️ **Everything tagged `[PH]` below is placeholder content invented for the build. Replace before launch.** A full find-list is in `CLAUDE_CODE_HANDOFF.md`.

---

## 1. Brand Soul

Pro-Fast does two things that look different but share one trait: **precision**. Sheet metal that fits to the millimeter; HVAC that runs quiet and clean. The site should *feel* engineered — sharp edges, exact alignment, confident negative space — not the loud, clip-art "FREE ESTIMATE!!!" template every competitor uses.

**The feeling on landing:** *"These people are serious, they're fast, and they clearly know what they're doing — I trust them with my house and a GC trusts them with a 40,000 sq ft build."*

Three words: **Precise. Fast. Built-right.**

---

## 2. Design Direction — "Precision-Industrial"

- **Foundation:** deep navy + structural white space. Navy carries authority; white carries cleanliness/airflow.
- **Energy:** cardinal red used *surgically* — CTAs, key numbers, section accents, the moving parts. Never as a wash.
- **Texture:** faint brushed-metal gradients, fine hairline rules (think duct seams), and sharp 0–4px corner radii. Avoid soft, rounded "SaaS" cards.
- **Geometry:** angled section dividers and thin diagonal lines that echo ductwork runs and sheet-metal folds.
- **Restraint:** the motion does the talking. Layouts stay calm and gridded so the animation reads as polish, not chaos.

This is the opposite of the typical HVAC site. That's the point.

---

## 3. Color Tokens

```css
:root {
  /* Brand */
  --color-red:        #C8102E;  /* Pro-Fast Red — primary action, accents */
  --color-red-dark:   #9E0C23;  /* hover / pressed */
  --color-navy:       #122A4A;  /* primary brand, headings on light */
  --color-navy-deep:  #0A1A30;  /* dark sections, footer */

  /* Neutrals */
  --color-ink:        #14181F;  /* body text */
  --color-slate:      #5B6573;  /* secondary text */
  --color-steel:      #C9CED6;  /* metal accent, borders, dividers */
  --color-mist:       #F4F6F9;  /* alternating light section bg */
  --color-white:      #FFFFFF;

  /* Utility */
  --color-success:    #1E9E5A;
  --shadow-card:      0 1px 2px rgba(10,26,48,.06), 0 8px 24px rgba(10,26,48,.08);
}
```

**Usage rules**
- Red is for *one* action per view. Two reds competing = neither wins.
- Dark sections use `--color-navy-deep`; red and steel pop against it. This is where the build flexes (hero, commercial band, CTA band).
- Body copy is `--color-ink` on light, `#E7EBF1` on dark. Never pure white text on navy at body size.
- Steel hairlines (1px) separate sections and underline labels — the "duct seam" motif.

---

## 4. Typography

```
Display / Headings : "Archivo"  — 700 / 800, slight technical character, tight tracking
Body / UI          : "Inter"    — 400 / 500 / 600
Labels / Stats     : "Archivo"  — 600, UPPERCASE, +0.08em tracking (eyebrows, kickers, counters)
```
Both load from Google Fonts. Variable fonts preferred.

**Scale (fluid, `clamp`)**
- H1 hero: `clamp(2.75rem, 6vw, 5rem)`, 800, line-height 1.02
- H2 section: `clamp(2rem, 4vw, 3.25rem)`, 800, 1.08
- H3 card: `1.375rem`, 700
- Body: `1.0625rem`, 1.65
- Eyebrow/label: `0.8125rem`, 600, uppercase, +0.08em, in `--color-red`

Headlines lean tight and confident. No italics for emphasis — use weight and color.

---

## 5. Motion System (motion/react)

> "Decent amount of animation, looks professional." The rule: **motion reveals structure, it never decorates.** Every animation should feel like a precise mechanism, not a bounce.

**Global**
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out) for entrances; `0.16, 1, 0.3, 1` for larger moves.
- Durations: 0.4–0.7s. Nothing slower than 0.8s.
- **Respect `prefers-reduced-motion`** — disable transforms, keep opacity-only fades. Non-negotiable.

**Patterns**
1. **Hero** — staggered reveal: eyebrow → H1 (per-line clip-up) → subcopy → CTA row, 80ms stagger. Subtle parallax on a background sheet-metal layer (≤12px shift on scroll).
2. **Scroll reveals** — sections fade + rise 24px on enter (`whileInView`, `once: true`, margin `-15%`).
3. **Stat counters** — count up from 0 when in view (years, jobs, response time). Red numerals.
4. **Service cards** — on hover: lift 4px, red top-border draws in left→right, Phosphor icon nudges. Keyboard-focus mirrors hover.
5. **Before/After** — `react-compare-slider` for fab/install transformations. The signature interactive moment.
6. **Diagonal dividers** — thin red/steel line "draws" across on scroll into a section (`pathLength` 0→1).
7. **Sticky header** — compresses + gains shadow after 80px scroll; the phone CTA stays pinned.
8. **Dual-track toggle** (Services/Home) — animated pill switch between *Residential* and *Commercial* with a sliding indicator and crossfaded content.

Keep it to these. More than this and it stops looking professional.

---

## 6. Content Architecture

> **Scope: this is a six-page multi-page website (Growth tier) — NOT a single landing page.** The six routes below are distinct pages, each with its own URL, layout, and metadata. Do not collapse them into anchor sections on one page.

**Dual-track is the structural backbone.** Because positioning is 50/50, the Home page and Services page both let the visitor self-select **Residential** vs **Commercial** early, then everything downstream speaks to that audience. Default view = Residential (higher traffic volume), one tap to Commercial.

### Sitemap
```
/                  Home
/services          Services (dual-track toggle)
/residential       Residential HVAC (homeowners)
/commercial        Commercial & New Construction (GCs, PMs)
/about             About / Why Pro-Fast
/contact           Contact + quote form
```
Sticky CTA (`Call 508-981-7055`) + quote button present on every page.

### Services to feature
**Residential track**
- AC Installation & Repair
- Heating & Furnace Service
- Ductless Mini-Splits
- Indoor Air Quality & Ventilation

**Commercial track**
- Commercial HVAC Systems
- Custom Sheet Metal Fabrication
- Ductwork Design & Installation
- Rooftop Units (RTUs) & Retrofits

---

## 7. Page-by-Page Spec (summary — full section specs in handoff)

**Home**
1. Hero — dual-value headline, primary call CTA + secondary "Get a Quote", trust strip (rating, years, licensed).
2. Audience self-select — two large doors: *For Your Home* / *For Your Business*.
3. What we do — 4 service cards (track-aware).
4. Why Pro-Fast — 3–4 differentiators with stat counters.
5. Before/After slider — fabrication or install transformation.
6. Process — 3 steps (Call → Plan → Done-right).
7. Reviews — 3 testimonials + Google rating.
8. CTA band (navy-deep) — phone + quote form entry.
9. Footer.

**Residential / Commercial** — track-specific hero, expanded services, proof points relevant to that audience (e.g. "free estimates + financing" for homeowners; "on-spec, on-schedule, GC-ready" for commercial), CTA.

**About** — story, team/values, certs & licenses, service-area map.

**Contact** — phone, hours, quote form (GHL), embedded map, service-area list.

---

## 8. Trust & Conversion Elements

- **Sticky phone CTA** — always one tap from calling. This is the #1 conversion lever for HVAC.
- **Trust strip** under hero: ★ rating, years in business, "Licensed & Insured", "24/7 Emergency" `[PH]`.
- **Cert badges**: EPA, NATE, MA Sheet Metal License, manufacturer dealer `[PH]`.
- **Free estimates** + **financing available** callouts on residential `[PH]`.
- **Quote form** posts to `NEXT_PUBLIC_GHL_WEBHOOK_URL` (placeholder for now).
- **Real Google reviews** once provided; placeholder testimonials until then.

---

## 9. Accessibility & Quality Bar

- WCAG AA contrast on every text/background pair (red on navy passes for large/bold only — verify body uses).
- All interactive elements keyboard-reachable, visible focus rings (red, 2px offset).
- `prefers-reduced-motion` honored everywhere.
- Phosphor Icons **exclusively** (no mixed icon sets).
- Lighthouse targets: Performance ≥ 90, A11y ≥ 95, SEO ≥ 95.

---

*Design tokens, stack, full section specs, build order, and QA checklist continue in `CLAUDE_CODE_HANDOFF.md`.*
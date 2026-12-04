# DESIGN.md

> DineFlow's design system. Every visual decision in this repo traces back to a
> token or a rule in this file. If something isn't here, it isn't decided yet —
> decide it, then add it.
>
> Status: v1, locked 2026-11-27. Logo direction: **B — Block Mark**.

---

## 1. What we're building, visually

A restaurant's own digital menu — not a delivery marketplace.

The reference set is deliberate and narrow:

- **Sweetgreen** — scale, whitespace, photography-first layout, one idea per screen.
- **Blank Street** — the block system: modular cards, hairline rules, uppercase
  micro-labels, tight radii, a hard geometric mark.

The result should read as *editorial warmth with systematic discipline*. Big serif
statements, calm cream space, and a strict block grid underneath. Burnt orange is a
tool, not a mood.

### Four principles

1. **The food is the colour.** Photography carries saturation. The interface stays
   cream, ink and green so dishes never compete with chrome.
2. **One accent, used sparingly.** Orange marks exactly three things: the primary
   action, the price, and the live/selected state. Nothing else.
3. **Type does the decorating.** No gradients, blobs, glass or illustration to fill
   space. Scale and rhythm do that job.
4. **Mobile is the product.** Desktop is the same layout with more room. Never
   design desktop-first and shrink.

---

## 2. Logo — Block Mark

Chosen direction **B**: a solid badge plus a wide-tracked wordmark. It matches the
block components, survives at 16px, and gives us a free favicon.

### Construction

| Part | Spec |
|---|---|
| Badge | 30×30px, `radius 7px`, fill `accent` |
| Glyph | fork-with-flow, 18×18px, stroke `#FBF9F4`, `stroke-width 1.9`, round caps/joins |
| Gap | 10px between badge and wordmark |
| Wordmark | DM Sans 700, 18px, uppercase, `letter-spacing: 0.19em` |
| "DINE" | `brand` |
| "FLOW" | `accent` |
| Alignment | badge and wordmark optically centred on the cap-height axis |

### The three approved contexts

| Context | Badge | "DINE" | "FLOW" |
|---|---|---|---|
| Header, light | `#C25E24` | `#1B4636` | `#C25E24` |
| Header, dark | `#E07A3F` | `#F2EDE3` | `#E07A3F` |
| Footer | `#E07A3F` | `#F7F1E6` | `#E07A3F` |

### Rules

- **Clearspace:** 0.5× badge height (15px) on all sides. Nothing enters it.
- **Minimum sizes:** full lockup 120px wide. Mark alone 16px; below 20px, glyph
  stroke becomes `2.2` so it doesn't disappear.
- **Mark alone** (badge + glyph) is used for: favicon, app icon, mobile nav when
  space is tight, and the QR page header.
- The wordmark is never stacked, never outlined, never given a shadow or gradient,
  never lowercased, never re-tracked.
- "DINE" and "FLOW" are never recoloured independently of the table above.
- On photography, the logo only appears on a `forest-900` block, never directly
  over an image.

### Files

`Logo.jsx` exposes `variant="full" | "mark"`. Colour comes from tokens, so the
component needs no theme prop. `public/favicon.svg` is the mark on a `forest-900`
rounded square so it reads on light and dark browser chrome.

---

## 3. Colour

### Palette — light (default)

| Token | Value | Role |
|---|---|---|
| `--bg` | `#FBF9F4` | page background (bone) |
| `--surface` | `#F7F1E6` | section bands, quiet cards (cream) |
| `--card` | `#FFFFFF` | raised cards, sheets, inputs |
| `--ink` | `#191814` | headings, body |
| `--muted` | `#6C655A` | descriptions, meta, captions |
| `--line` | `#E7E0D3` | hairline borders, dividers |
| `--brand` | `#1B4636` | structure: nav, headings accents, active chips |
| `--brand-strong` | `#14332A` | pressed / hover on brand |
| `--brand-soft` | `#DCE8E1` | tinted chips, selected backgrounds |
| `--accent` | `#C25E24` | primary CTA, price, live state |
| `--accent-strong` | `#A64C1B` | accent hover/pressed |
| `--accent-soft` | `#F6E4D6` | promo band, badge tint |
| `--on-accent` | `#FBF9F4` | text on accent |
| `--success` | `#2F7D5B` | order sent |
| `--danger` | `#B3402F` | remove, validation |
| `--scrim` | `rgba(13,34,26,.48)` | sheet/drawer backdrop |

### Palette — dark

Deep green charcoal, never black. Black kills the editorial warmth and makes food
photography look like e-commerce.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#101613` | page background |
| `--surface` | `#161E1A` | section bands |
| `--card` | `#1B2521` | raised cards, sheets, inputs |
| `--ink` | `#F2EDE3` | headings, body |
| `--muted` | `#A8A296` | descriptions, meta |
| `--line` | `#2A352F` | hairline borders |
| `--brand` | `#8FBFA8` | structure, links, active chips |
| `--brand-strong` | `#A9D2BE` | hover |
| `--brand-soft` | `#1E2E27` | tinted chips |
| `--accent` | `#E07A3F` | primary CTA, price |
| `--accent-strong` | `#F08C51` | hover |
| `--accent-soft` | `#2A1D15` | promo band |
| `--on-accent` | `#14100D` | text on accent |
| `--success` | `#4FA37B` | order sent |
| `--danger` | `#E0705C` | remove, validation |
| `--scrim` | `rgba(0,0,0,.58)` | backdrop |

### Usage ratio

**60% surface** (bone, cream, card) · **30% ink and brand** (type, rules, nav) ·
**10% accent** (CTA, price, selected). If orange appears in more than three places
on one screen, something is wrong.

### Contrast commitments

`ink` on `bg` ≥ 14:1. `on-accent` on `accent` ≥ 4.5:1. `muted` on `bg` ≥ 4.5:1.
Borders are decorative, not informational — never rely on `line` alone to convey state.

---

## 4. Typography

**Playfair Display** — display, section heads, dish names, hero prices.
**DM Sans** — everything else. Nothing else. Two families, full stop.

Load weights 600/700 (Playfair) and 400/500/700 (DM Sans), self-hosted `.woff2`,
`font-display: swap`, preload only the two used above the fold.

| Token | Family / weight | Size | Line | Tracking |
|---|---|---|---|---|
| `--text-display` | Playfair 600 | `clamp(2.75rem, 6vw, 4.75rem)` | 1.02 | -0.025em |
| `--text-h1` | Playfair 600 | `clamp(2.25rem, 4.4vw, 3.5rem)` | 1.06 | -0.02em |
| `--text-h2` | Playfair 600 | `clamp(1.75rem, 3.2vw, 2.5rem)` | 1.1 | -0.02em |
| `--text-h3` | Playfair 600 | `1.75rem` | 1.15 | -0.015em |
| `--text-h4` | Playfair 600 | `1.375rem` | 1.2 | -0.01em |
| `--text-body` | DM Sans 400 | `1rem` | 1.65 | 0 |
| `--text-sm` | DM Sans 400 | `0.9375rem` | 1.6 | 0 |
| `--text-meta` | DM Sans 400 | `0.875rem` | 1.5 | 0 |
| `--text-label` | DM Sans 700 | `0.75rem` | 1 | 0.16em, uppercase |
| `--text-price` | DM Sans 500 | `0.9375rem` | 1 | tabular-nums |

### Rules

- Max measure 68ch for body copy, 46ch for intro paragraphs.
- Playfair is never used below 18px, never for buttons, labels or UI.
- Sentence case everywhere except the `--text-label` eyebrow style and the wordmark.
- Prices always `font-variant-numeric: tabular-nums` so totals don't jitter.
- Currency formatting: `₦7,500` for whole naira, `₦8,500.50` otherwise. One formatter,
  `formatCurrency`, used everywhere.
- No text shadows. No outlined text. No gradient text.

---

## 5. Layout & spacing

### Space scale

4px base. Only these steps exist:

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128`

### Containers

| Token | Value |
|---|---|
| `--container` | `1200px` |
| `--container-wide` | `1320px` |
| `--gutter` | `20px` mobile · `32px` ≥768 · `48px` ≥1200 |

### Rhythm

- Section vertical padding: `48px` mobile, `80px` ≥768, `112px` ≥1200.
- Headings sit `16px` below their eyebrow, body `16–20px` below the heading.
- Card grids: `16px` gap mobile, `24px` desktop.
- Never centre-align body copy. Centre only hero statements and empty states.

### Grid

- Menu: 1 column ≤480, 2 columns 481–1023, 3 columns ≥1024.
- Featured rail: horizontal snap scroll on mobile, 3-up grid ≥1024.
- Two-column editorial blocks collapse to stacked at ≤768, image first.

---

## 6. Shape, borders, elevation

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | `6px` | inputs inner, small badges |
| `--radius-md` | `10px` | cards, images, sheets |
| `--radius-lg` | `14px` | bottom sheets, modals |
| `--radius-pill` | `999px` | buttons, chips, steppers |

Borders are `1px solid var(--line)`. Cards are **not** bordered and shadowed at the
same time — pick one. Default card treatment: `card` background, `radius-md`,
hairline border, no shadow.

Elevation is reserved for things that float above the page:

- `--shadow-1`: `0 1px 2px rgba(13,34,26,.06)` — sticky header
- `--shadow-2`: `0 12px 32px -12px rgba(13,34,26,.22)` — sheets, drawers, toasts

No glows, no coloured shadows, no inner shadows except the plate tittle detail.

---

## 7. Motion

Three durations, two easings. That's the whole vocabulary.

| Token | Value |
|---|---|
| `--dur-1` | `120ms` |
| `--dur-2` | `200ms` |
| `--dur-3` | `320ms` |
| `--dur-reveal` | `560ms` |
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` |

### What moves

| Interaction | Spec |
|---|---|
| Button hover | background/border colour, `--dur-1`, no movement |
| Card hover | border → `brand`, image `scale(1.02)`, `--dur-2` |
| Category chip select | background + colour, `--dur-2` |
| Dish sheet | translateY(100%) → 0, `--dur-3`, `--ease-out`, scrim fade `--dur-2` |
| Cart drawer | translateX(100%) → 0, `--dur-3` |
| Add to cart | badge count pops `1 → 1.12 → 1` over `--dur-2`; toast rises 12px |
| Scroll reveal | opacity 0→1, translateY 16px→0, `--dur-reveal`, 60ms stagger, once |
| Page change | opacity only, `--dur-2`. No sliding routes. |
| Skeleton | opacity pulse 1→.55→1, 1.4s, `ease-in-out` |

### What never moves

Layout properties, `filter` on large surfaces, anything on scroll beyond a single
reveal, anything that loops indefinitely except the skeleton.

`prefers-reduced-motion: reduce` → all transforms and reveals removed, opacity
transitions kept at `--dur-1`, skeletons become static.

---

## 8. Components

Every component below is token-driven. Sizes are the contract.

### Button

| Size | Height | Padding-x | Text |
|---|---|---|---|
| `md` (default) | 44px | 20px | 15px / 500 |
| `lg` | 52px | 24px | 16px / 500 |
| `sm` | 36px (desktop only, never primary) | 14px | 14px / 500 |

- `primary`: `accent` bg, `on-accent` text, pill, hover `accent-strong`.
- `secondary`: transparent, `1px line`, `ink` text, hover `brand` border + text.
- `ghost`: text only, underline on hover, `brand` colour.
- `danger`: text `danger`, no fill.
- Disabled: 40% opacity, no pointer events, no tooltip excuse.
- One primary button per view. The WhatsApp CTA is always primary.

### Chip (category filter)

Height 44px, pill, `14px/500`, padding 0 18px. Inactive: `card` bg, `line` border,
`ink` text. Active: `brand` bg, `bg` text, no border. Horizontal scroll rail on
mobile with 12px gap and edge fade — no wrapping.

### Dish card

- Image `4:3`, `radius-md`, `object-fit: cover`, lazy.
- Title Playfair 600, 20px, `ink`.
- Description `meta`, `muted`, max 2 lines, ellipsis.
- Price `price` token, `accent`.
- Add control: 44×44 circular `+`, `card` bg, `line` border, hover `accent` fill.
  On mobile the entire card opens the sheet; the `+` adds the default quantity.
- Unavailable: image at 55% opacity, `Sold out` label chip, add control disabled.

### Dish sheet

Mobile: bottom sheet, `radius-lg` top corners, max-height 92vh, drag handle 36×4px.
Desktop: right-side panel 480px wide, full height. Contains: image, name, price,
description, tags, quantity stepper, optional note field, primary "Add — ₦X".
Focus traps; `Esc` closes; scroll locks.

### Stepper

Two 44×44 buttons and a 32px value well, `tabular-nums`. Minus at qty 1 removes the
line (with no confirm dialog — undo lives in the toast). Never a number input.

### Cart drawer

Right panel 420px desktop, full-height sheet mobile. Line rows: 56px thumbnail,
name, unit price, stepper. Sticky summary with subtotal, item count, and the
"Review order" primary button.

### Input

48px height, `card` bg, `line` border, `radius-sm`, 15px text, label above at
`--text-label`, helper/error below at `--text-meta`. Focus: border `accent`, 2px
offset ring. Error: border `danger`, message `danger`, `aria-describedby` wired.

### Toast

Bottom-centre, 12px above safe area, `forest-900` bg, `bone` text, `radius-md`,
`shadow-2`, auto-dismiss 3s, one action maximum ("Undo"). Never stacks more than one.

### Skeleton

`surface` block with `radius-md`, matched to final dimensions, no shimmer sweep.

---

## 9. Imagery

- One consistent warm, natural-light grade. No heavy filters, no HDR, no vignettes.
- Dish shots: 45° or overhead, single subject, generous negative space, neutral
  ceramic or linen surface. Crops `4:3`.
- Hero: full-bleed background (`object-cover`), subject right on mobile and
  centred on desktop. The centred copy sets the height, so there is no dead band.
- Categories: `3:2`, environmental rather than a single plate.
- Venue: `3:2`, warm interior, people optional and never posed at the camera.
- No studio cut-outs on white. No hands holding phones. No stock "chef sprinkling".
- Every image has explicit `width`/`height` or `aspect-ratio`, `loading="lazy"`
  except the hero, and a descriptive `alt` naming the dish.

One exception to "no gradients": a single linear scrim
`linear-gradient(to top, rgba(13,34,26,.72), transparent 60%)` is allowed over
photography purely for text contrast. Nowhere else.

---

## 10. Voice & copy

Write like a restaurant that knows what it's doing. Short, specific, no performance.

**Do:** "Charred octopus, smoked paprika, salsa verde." · "Table 12" · "Add to order" ·
"Order sent. We'll confirm on WhatsApp."

**Don't:** "Elevate your dining experience." · "Savor every bite!" · "Indulge in our
delectable selection." · any exclamation mark · "Oops!" · "Yay!" · emoji.

Rules:

- Sentence case. Buttons are verbs, 1–3 words.
- Prices never carry "only" or "just".
- Empty cart: "Your order is empty." + one action. No illustration needed.
- Errors say what happened and what to do next. Never blame the user.
- No lorem ipsum, ever. Unknown copy gets a real sentence and a PR flag.

---

## 11. Page recipes

### Home `/`

1. Sticky header — logo, Menu / Visit, cart button with count, theme toggle.
2. Hero — full-bleed image, scrim, centred `--text-display` headline, one line of
   support, one primary "View the menu" + one ghost "Order for pickup".
3. Featured rail — 3–6 dishes, `featured: true`, block cards.
4. Story block — image + 2 short paragraphs, `surface` band.
5. Visit block — hours, address, phone, "Get directions". Two columns ≥768.
6. Footer — logo (context 3), nav, socials, `© 2026 DineFlow`.

### Menu `/menu`

Sticky sub-header: search field (44px) + category chip rail. Grid per §5. Results
count as `--text-meta` ("24 dishes"). Empty search: one sentence + "Clear search".
Dish tap opens the sheet. Deep-linkable: `/menu?item=slug` opens that sheet.

### Cart `/cart`

Line list with steppers, per-line note affordance, order note field, summary block.
Mobile: sticky bottom bar with total + "Continue". Empty: headline, one sentence,
"Browse the menu". Desktop: two columns, summary sticky at 96px offset.

### Checkout `/checkout`

Name (required), table number (required, numeric, remembered), optional note,
read-only order review, WhatsApp primary CTA, one line explaining what happens next
("WhatsApp opens with your order — send it to confirm."). Validation inline, on blur.
Success: replaces the page with a confirmation panel, clears the cart, offers
"Start a new order".

### QR `/qr`

Print-oriented: white card, mark, "Scan for the menu", QR at ≥240px, restaurant name,
table line if provided. Screen-only controls hidden in print. Encodes the live origin
plus `?table=<n>` when present.

---

## 12. Banned

These are the AI-default tells. None of them ship:

- Purple/indigo/teal "SaaS" palettes, gradient meshes, aurora backgrounds
- Glassmorphism, backdrop blur on cards, frosted panels
- Neon, glow, coloured shadows
- Pure black `#000` or pure white `#FFF` as a page background
- Emoji in UI copy or as icons
- Icon fonts and icon packages — inline SVG only
- `rounded-3xl` blobs, floating pill navs, oversized corner radii on cards
- Drop shadows on text, outlined text, gradient text
- Auto-rotating carousels, scroll-jacking, parallax, custom cursors
- Hover-only affordances on touch surfaces
- More than two typefaces, or Playfair in UI chrome
- Lorem ipsum and placeholder dish names

---

## 13. Accessibility commitments

Cross-referenced in `AGENTS.md` §9; the visual consequences are:

- 44px minimum targets, 8px minimum spacing between adjacent targets.
- Focus ring: 2px `accent`, 2px offset, never removed — restyle it if it clashes.
- Text on photography always sits on the scrim, never raw.
- Dark mode is not an inversion; both themes are hand-checked at 4.5:1.
- State is never colour-only: selected chips also carry weight, sold-out dishes also
  carry a label, errors also carry an icon and text.

# AGENTS.md

> Working agreement for anyone — human or model — editing DineFlow.
> **Read `DESIGN.md` before writing UI code.** It is the source of truth for
> colour, type, spacing, motion and components. This file is the source of truth
> for structure, contracts and process.
>
> Status: v1, locked 2026-11-27.

---

## 1. What this project is

DineFlow is a **frontend-only** digital menu for a single restaurant. A guest scans
a QR code at the table, browses the menu, builds a cart, and sends the order to the
restaurant's WhatsApp. There is no server, no auth, no payment, no database.

That constraint is a feature, not a gap. Every decision must protect the core
experience: **open fast on a phone, order in under two minutes, never lose the cart.**

### Hard scope boundary

Do not add, even "just a little":

- authentication, accounts, sessions
- admin dashboard or CMS
- database, API routes, server functions
- payment gateway or order tracking
- inventory, stock counts, opening-hours logic
- multi-tenant / multi-restaurant support
- analytics SDKs

If a feature needs a backend, it is out of scope for this repo.

---

## 2. Stack

| Layer | Choice | Notes |
|---|---|---|
| Build | Vite | static output, `dist/` |
| UI | React 19 + JavaScript | **no TypeScript**, no `.ts`/`.tsx` |
| Styling | Tailwind CSS v4 | CSS-first config via `@theme` |
| Motion | `motion` | import from `motion/react` |
| Routing | `react-router-dom` | browser router, SPA rewrite on Vercel |
| Icons | inline SVG only | no icon font, no icon package |
| State | React Context + `localStorage` | no Redux, no Zustand |
| Deploy | Vercel | static, `vercel.json` rewrite |

Do not introduce a dependency without a stated reason in the PR description.
If a 30-line hook solves it, write the hook.

### Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm run preview    # serve the build
npm run lint       # eslint
```

### Vercel

`vercel.json` must rewrite all paths to `/index.html` so `/menu`, `/cart`,
`/checkout` and `/qr` survive a refresh and a direct QR scan.

---

## 3. Repository map

```
/
├─ AGENTS.md
├─ DESIGN.md
├─ index.html
├─ vercel.json
├─ public/
│  ├─ favicon.svg
│  ├─ og.png
│  └─ images/
│     ├─ hero/          16:9
│     ├─ menu/          4:3   one file per dish, slug-named
│     ├─ category/      3:2
│     └─ venue/         3:2
└─ src/
   ├─ main.jsx
   ├─ App.jsx           routes + providers
   ├─ styles/
   │  ├─ tokens.css     ← the ONLY place colour/type/motion values are defined
   │  └─ base.css       ← reset, fonts, focus ring, scrollbar
   ├─ config/
   │  ├─ restaurant.js  ← name, WhatsApp number, hours, address, socials
   │  └─ menu.js        ← the menu array (see §5)
   ├─ lib/
   │  ├─ formatCurrency.js
   │  ├─ buildWhatsAppMessage.js
   │  ├─ useLocalStorage.js
   │  └─ cn.js
   ├─ context/
   │  └─ CartContext.jsx
   ├─ components/
   │  ├─ brand/         Logo, Wordmark, BadgeMark
   │  ├─ ui/            Button, Chip, Card, Sheet, Input, Stepper, Toast, Skeleton
   │  └─ layout/        Header, Footer, MobileBar, Container
   └─ features/
      ├─ home/          Hero, FeaturedRail, StoryBlock, VisitBlock
      ├─ menu/          MenuPage, CategoryRail, SearchField, DishCard, DishSheet
      ├─ cart/          CartPage, CartLine, CartSummary, EmptyCart
      ├─ checkout/      CheckoutPage, TableField, OrderReview, SuccessState
      └─ qr/            QrPage
```

Rules:

- One component per file, default export, filename matches the component.
- A file over ~200 lines is a smell — split it.
- No barrel `index.js` files. Import from the real path.
- Feature code never imports from another feature; shared pieces move to `components/`.
- Nothing outside `config/restaurant.js` may contain the phone number or address.

---

## 4. The token rule (non-negotiable)

1. **No hex, rgb, hsl or font-family literal outside `src/styles/tokens.css`.**
2. **No arbitrary Tailwind values** (`text-[#1B4636]`, `p-[13px]`, `w-[437px]`).
   If the scale doesn't have it, the design is wrong — fix the design or add a token.
3. Every token exists twice: light and dark. A token added to one theme must be
   added to the other in the same commit.
4. Components consume tokens by role, not by colour name:
   `bg-surface`, `text-ink`, `text-muted`, `border-line`, `bg-accent`, `text-on-accent`.
   Never `bg-forest-700` in a component — that couples markup to a palette value.

Dark mode is driven by a `.dark` class on `<html>`, set before first paint from
`localStorage.theme`, falling back to `prefers-color-scheme`. No flash of wrong theme.

---

## 5. Data contracts

### Menu item (`src/config/menu.js`)

```js
{
  id: 'dinner-charred-octopus',
  slug: 'charred-octopus',
  name: 'Charred Octopus',
  category: 'dinner',            // breakfast | lunch | dinner | drinks | desserts
  price: 1850000,                // INTEGER KOBO (₦18,500). Never a float, never a string.
  description: 'Smoked paprika, salsa verde, charred lemon.',
  image: '/images/menu/charred-octopus.jpg',
  serves: '1',                   // optional
  tags: ['gf'],                  // optional: gf | v | vg | spicy
  featured: true,                // optional, home rail
  available: true                // false = rendered disabled, not hidden
}
```

**Prices are integer minor units (kobo).** All maths happens in kobo; formatting
happens once, at the edge, in `formatCurrency`. No `toFixed` outside that file.

### Cart line

```js
{ id: 'dinner-charred-octopus', qty: 2, note: 'no onions' }
```

Cart state derives everything else from `menu.js` by `id`. The cart never stores a
price copy — that is how stale totals happen.

### localStorage keys

| Key | Shape | Notes |
|---|---|---|
| `dineflow.cart.v1` | `CartLine[]` | validate on read; drop unknown ids |
| `dineflow.table` | `string` | last table number entered |
| `dineflow.theme` | `'light' \| 'dark'` | absent = system |

Corrupt or unparsable values must fall back silently to defaults — never throw,
never block first render.

---

## 6. WhatsApp order

`buildWhatsAppMessage({ lines, items, table, name, note, total })` returns the
**raw text**; the caller encodes it. Target:

```
https://wa.me/2349039579399?text=<encodeURIComponent(message)>
```

Message format (fixed — tests depend on it):

```
*New order — DineFlow*
Table: 12
Name: Ada

2× Charred Octopus — ₦37,000
1× Iced Matcha — ₦5,000

Subtotal: ₦42,000
Total: ₦42,000

Note: no onions on the octopus
```

- `*bold*` is WhatsApp markup; do not use `**`.
- `×` is U+00D7, not `x`.
- Empty optional rows are omitted entirely, not printed blank.
- The cart is cleared **only after** the WhatsApp tab is opened, and the success
  state confirms what was sent.

---

## 7. Component conventions

- Props are explicit and small. No `...rest` spreading onto DOM nodes.
- Variants via a `variant` prop with a lookup object, not nested ternaries.
- `className` is composed with `cn()` (clsx + tailwind-merge behaviour, hand-written
  is fine) — never string concatenation with conditionals inline.
- Interactive elements are `<button>` or `<a>`. A clickable `<div>` is a bug.
- Every image has `alt`; decorative images use `alt=""` and `aria-hidden`.
- Every list of cards uses `<ul>/<li>`.
- Loading states use skeletons that match final dimensions — no layout shift.
- Empty states have one sentence of copy and one action. Never a bare "No items".

### State

- `CartContext` exposes: `items`, `addItem`, `removeItem`, `setQty`, `clear`,
  `subtotal`, `count`, `isOpen`, `open`, `close`.
- Derived values are computed in the provider, not stored.
- Cross-component ephemeral state (sheet open, search query) stays local.
- Nothing is lifted above the provider except routing.

---

## 8. Motion

Full spec in `DESIGN.md` §7. The enforceable rules:

- Three durations only: `--dur-1: 120ms`, `--dur-2: 200ms`, `--dur-3: 320ms`.
  Scroll reveals may use `560ms`.
- Two easings only: `--ease-out`, `--ease-in-out`.
- Animate `transform` and `opacity`. Never `width`, `height`, `top`, `left`.
- `prefers-reduced-motion: reduce` removes transforms and reveals, keeps opacity.
- No parallax, no scroll-jacking, no autoplaying video, no cursor effects.

---

## 9. Accessibility floor

Not optional, not "phase 2":

- Minimum touch target 44×44px, including icon buttons.
- Visible focus ring on every interactive element: 2px accent, 2px offset.
- Body text ≥ 16px; never disable zoom (`user-scalable=no` is banned).
- Contrast ≥ 4.5:1 for text, ≥ 3:1 for large text and UI borders.
- The cart count announces via `aria-live="polite"`.
- Sheets and modals: focus trap, `Esc` closes, focus returns to the trigger,
  background scroll locked.
- Form errors are tied to inputs with `aria-describedby` and announced.
- Full keyboard path: skip link → nav → menu filters → dish → add → cart → checkout.

---

## 10. Definition of done

Before calling anything finished:

- [ ] `npm run build` passes with no warnings.
- [ ] No hex/rgb/font literal outside `tokens.css` (grep for `#` and `rgb(`).
- [ ] Light and dark both checked at 375, 768, 1440.
- [ ] Cart survives refresh, back/forward, and a hard reload on `/cart`.
- [ ] Totals match a hand calculation; quantity 0 removes the line.
- [ ] Empty cart, loading and success states all reachable and correct.
- [ ] WhatsApp link opens with the exact message format in §6.
- [ ] Keyboard-only pass, plus `prefers-reduced-motion` pass.
- [ ] No console errors or React key warnings.
- [ ] Images have width/height or aspect-ratio set (no CLS).

---

## 11. Voice in code

- Comments explain **why**, not what. Delete any comment that restates the line.
- No `TODO` without an owner and a reason.
- No commented-out code. Git remembers.
- Name things after the domain: `DishSheet`, `TableField`, `CartLine` — not
  `Modal2`, `Component`, `DataWrapper`.
- Placeholder copy never ships. If copy is unknown, write the real sentence and
  flag it in the PR.

---

## 12. When in doubt

1. Does it make ordering faster on a phone? If no, cut it.
2. Does it survive dark mode without a new colour? If no, it's probably wrong.
3. Could this be a token, a variant, or a smaller component? Prefer all three
   before adding a new file.
4. Is it in scope? Re-read §1. It probably isn't.

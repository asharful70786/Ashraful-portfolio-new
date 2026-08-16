# design.md — Ashraful Momin Brand System

> Reference this file for all UI decisions on this project. Stack: Next.js (App Router) + Tailwind + Prismic. Plain JavaScript (`.jsx`/`.js` with JSDoc) — no TypeScript. When generating or editing components, use the tokens below instead of hardcoded hex values or arbitrary Tailwind values.

---

## 1. Design Source

Palette and shape language are derived from the brand mark: a sharp-edged forest-green leaf/pillar form with thin gold structural lines, paired with a high-contrast serif wordmark on a warm-white field. Treat the system as **luxury / minimal / architectural** — not soft, not playful, not rounded-bubbly.

---

## 2. Tailwind Config — Color Tokens

Add these to `tailwind.config.js` under `theme.extend.colors`. Agents should always reference `primary` / `gold` / `ink` tokens, never raw hex.

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F2D22',
          dark: '#0A1F17',
          light: '#1C4C39',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E8C766',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          soft: '#3A3A3A',
        },
        surface: {
          bg: '#FDFDFB',
          card: '#FFFFFF',
          border: '#E5E2DA',
        },
        state: {
          success: '#2E7D4F',
          error: '#B3261E',
        },
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        lg: '8px',
        pill: '999px',
      },
    },
  },
};
```

### Fonts via `next/font/google`
```js
// app/fonts.js
import { Playfair_Display, Inter } from 'next/font/google';

export const displayFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

export const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});
```
Apply both variable classes on `<html>` or the root layout `<body>`.

---

## 3. Non-Negotiable Rules for Agents

1. **No hardcoded hex.** Use `primary`, `gold`, `ink`, `surface-*` classes only. If a new shade is needed, add it to `tailwind.config.js` first, then use it — don't inline arbitrary values like `bg-[#123456]`.
2. **Border-radius ceiling: `rounded-lg` (8px).** Never use `rounded-xl`, `rounded-2xl`, or `rounded-full` except for pill badges/tags and avatar circles. The mark is sharp-edged — large rounded corners break brand consistency.
3. **Gold is structural, not decorative fill.** Use it for: 1px borders, dividers (`border-gold`), underlines, icon strokes, active nav indicators, and a single primary CTA per view. Never use gold as a large background fill (hero sections, cards, full buttons at scale) — it reads cheap at large sizes.
4. **Heading font = serif, body font = sans.** Every `h1`–`h3` and hero/section title uses `font-serif`. Body copy, form fields, nav links use `font-sans`. Do not mix.
5. **Letter-spacing on caps/labels.** Any all-caps label, eyebrow text, or nav item gets `tracking-wide` or `tracking-[0.03em]` minimum — this mirrors the wordmark's letterforms.
6. **Gradient direction = 135deg (top-left → bottom-right), green → near-black.** If a component needs a gradient (hero overlay, button hover, image scrim), always go this direction with primary tones. Don't introduce arbitrary gradient angles or unrelated color stops.
7. **White space over density.** Default section vertical padding: `py-20` desktop / `py-12` mobile minimum. Don't compress sections to fit more content — this is a low-density, premium-feel brand.
8. **CSS-only fixes preferred.** Per standing project convention: prefer adjusting Tailwind classes / CSS over restructuring components, unless the structural change is explicitly requested.

---

## 4. Component Patterns

### Buttons
```jsx
// Primary
<button className="bg-primary text-white border border-primary rounded px-7 py-3 font-sans font-semibold tracking-wide transition-all hover:bg-primary-dark hover:ring-1 hover:ring-gold">
  Get Started
</button>

// Secondary (outline)
<button className="bg-transparent text-primary border border-primary rounded px-7 py-3 font-sans font-semibold transition-colors hover:border-gold hover:text-gold">
  Learn More
</button>

// Gold CTA — use once per view, max
<button className="bg-gradient-to-br from-gold-light to-gold text-ink rounded px-7 py-3 font-sans font-semibold hover:brightness-105">
  Book a Call
</button>

// Ghost / text link
<a className="text-primary underline decoration-gold underline-offset-4 font-sans">
  Read more
</a>
```

### Section Divider (mirrors the horizontal rules flanking "ASHRAFUL")
```jsx
<div className="flex items-center gap-4">
  <span className="h-px flex-1 bg-gold/60" />
  <span className="font-serif tracking-widest text-sm uppercase text-primary">Section Label</span>
  <span className="h-px flex-1 bg-gold/60" />
</div>
```

### Card
```jsx
<div className="bg-surface-card border border-surface-border rounded-lg p-6 shadow-sm">
  {/* content */}
</div>
```

---

## 5. Quick Reference

| Token | Hex | Tailwind class |
|---|---|---|
| Primary | `#0F2D22` | `bg-primary` / `text-primary` |
| Primary Dark | `#0A1F17` | `bg-primary-dark` |
| Gold | `#C9A227` | `bg-gold` / `border-gold` |
| Gold Light | `#E8C766` | `from-gold-light` |
| Ink | `#1A1A1A` | `text-ink` |
| Warm White (bg) | `#FDFDFB` | `bg-surface-bg` |
| Card / Surface | `#FFFFFF` | `bg-surface-card` |
| Border | `#E5E2DA` | `border-surface-border` |

---

## 6. Open Items

- [ ] Confirm whether this is the **personal brand site palette** or a **reusable pattern** for other clients.
- [ ] Confirm if a dark-hero variant (primary-dark background) is needed for the homepage hero.
- [ ] Drop this file into `docs/design.md` and reference it from `AGENTS.md` per the existing project convention.

# spirohealth-web

Marketing site for **Spiro Health** — the public front door at
[spirohealth.org](https://spirohealth.org).

It is a static, single-page marketing site. It has **no application code, no
database, no authentication, no forms and no analytics**. Its only job is to
explain the product and send the right people to the login screen at
`app.spirohealth.org`.

> **This is a ground-up rebuild (v2).** The previous site is preserved on the
> `main` branch history; nothing was carried forward from it except the brand
> kit in `public/brand/`.

## Run it

```bash
npm install
npm run dev
```

Dev server: <http://localhost:3060>.

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | dev server on port 3060             |
| `npm run build`     | production build (fully static)     |
| `npm run start`     | serve the production build          |
| `npm run typecheck` | `tsc --noEmit` — the pre-push gate  |

No ESLint config is set up (`next lint` is deprecated and removed in Next 16).
`npm run typecheck && npm run build` is the check to run before pushing.

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS v4. Every route
prerenders to static HTML, so it deploys to any static host — Vercel needs no
configuration.

## Where to edit things

| I want to change…              | Edit                                          |
| ------------------------------ | --------------------------------------------- |
| **Any words on the page**      | `src/content/site.ts` — all copy lives here   |
| Section order                  | `src/app/page.tsx`                            |
| A section's layout             | `src/components/sections.tsx`                 |
| Header / nav                   | `src/components/site-header.tsx`              |
| Footer                         | `src/components/site-footer.tsx`              |
| Colours, type, motion tokens   | `src/app/globals.css` (`@theme` block)        |
| Illustrations                  | `src/components/art.tsx`                       |
| Logo usage                     | `src/components/brand.tsx`                     |
| Metadata / OG / JSON-LD        | `src/app/layout.tsx`                          |
| Legal pages                    | `src/app/privacy/`, `src/app/terms/`          |

Components never hard-code prose and never hard-code a hex value.

## ⚠️ Placeholders that must be filled before launch

The marketing page itself carries **no placeholders** — there is deliberately no
practice contact block anywhere on it. The only remaining `[[TOKENS]]` are on the
two legal stubs, which are `noindex` and excluded in `robots.ts`. Search for `[[`
to find them.

| Placeholder                | Where      | Needs                             |
| -------------------------- | ---------- | --------------------------------- |
| `[[LEGAL_ENTITY_NAME]]`    | `/terms`   | the registered legal entity       |
| `[[NPP_REFERENCE]]`        | `/privacy` | HIPAA Notice of Privacy Practices |
| `[[ACCEPTABLE_USE_TERMS]]` | `/terms`   | account-holder obligations        |
| `[[GOVERNING_LAW]]`        | `/terms`   | governing jurisdiction            |

**`/privacy` and `/terms` are structural outlines only.** They carry a loud
placeholder banner and must be replaced with lawyer-reviewed text before they are
indexed or linked publicly.

If a contact route is wanted later, add it to `src/content/site.ts` and render it
in `src/components/site-footer.tsx`; nothing else needs to change.

## House style

**No em dashes in visible copy.** Use a colon, a comma clause, or a full stop.
Page titles use `|` as the separator. This applies to everything a visitor can
read, including `aria-label`s and image alt text. Code comments and this README
are exempt.

## Brand

Artwork in `public/brand/` is the supplied v2 kit, used **as-is** — never
redrawn, recoloured or restretched. See `public/brand/README.txt` for what each
file is.

- `logos/logo-spiro.svg` — primary lockup, for ivory/white fields only
- `logos/logo-spiro-reversed.svg` — for teal/charcoal fields only
- `logos/spiro-mark.svg` — standalone spine mark
- `icons/` — favicon (SVG + 32px) and apple-touch-icon
- `social/social-preview.png` — the 1200×630 OG/Twitter card, shipped unmodified

The spine mark is reproduced inline in `src/components/brand.tsx` (identical
geometry) so it can be used as a motif — section dividers, step markers, the
scroll rail — and animated once in the hero. Its colours are unchanged.

### Palette — these eight colours, nothing else

| Token      | Hex       | Role                                          |
| ---------- | --------- | --------------------------------------------- |
| `charcoal` | `#272B31` | primary ink, buttons, core brand              |
| `teal`     | `#2F7E84` | primary accent, CTAs, dark fields             |
| `aqua`     | `#72AEB0` | secondary accent, hovers, background shapes   |
| `sage`     | `#BFD8D6` | supporting surfaces, illustrations            |
| `ivory`    | `#F8F6EF` | **the page canvas** — not white               |
| `paper`    | `#FFFFFF` | cards, panels, contrast                       |
| `slate`    | `#6C7680` | structural greys                              |
| `mist`     | `#E7EAEC` | hairlines, dividers                           |

Two notes carried over from the brand sheet:

1. **Soft Sage's RGB in the printed sheet (`191, 176, 214`) is a typo** — that
   value is a lavender. The hex `#BFD8D6` (`191, 216, 214`) is authoritative.
   Worth correcting in the source document.
2. The application at `app.spirohealth.org` uses a different, teal-and-rainbow
   chart palette internally. The marketing site deliberately does **not** follow
   it — charts and illustrations here get separation from charcoal / teal / aqua
   / sage plus stroke weight and dash pattern.

### Contrast — read this before changing any text colour

The brand's own recommendations do **not** all clear WCAG AA on the ivory
canvas. Measured ratios:

| Pairing              | Ratio   | Verdict                                |
| -------------------- | ------- | -------------------------------------- |
| charcoal on ivory    | 13.16:1 | ✅                                     |
| charcoal on white    | 14.23:1 | ✅                                     |
| charcoal on sage     | 9.49:1  | ✅                                     |
| white on teal        | 4.73:1  | ✅                                     |
| sage on charcoal     | 9.49:1  | ✅                                     |
| **slate on ivory**   | 4.28:1  | ❌ fails AA for normal text            |
| **teal on ivory**    | 4.38:1  | ❌ fails AA for normal text            |
| **sage on teal**     | 3.16:1  | ❌ fails AA                            |
| **aqua on white**    | 2.50:1  | ❌ never put text on/in aqua           |

So the site uses:

- **charcoal at opacity for prose** (`text-charcoal/72`, `/70`) — stays in
  palette and clears AA on both ivory and white.
- **teal for accents that are not small text** — the CTA hover fill, chart
  strokes, icon strokes, and the vertebra dot that precedes each section
  eyebrow. Eyebrow *text* is charcoal; the teal dot carries the accent.
- **white for all text on the teal field.**
- **aqua and sage as surfaces and shapes only** — they never carry type.

The whole page audits clean: 273 text elements, 0 failures, worst pairing on the
page 4.73:1. If you change a colour, re-run that audit rather than trusting the
table.

## Accessibility & quality notes

- Fully readable with JavaScript disabled. `.reveal` elements are visible by
  default; an inline script adds `.js` before first paint to opt into the
  scroll-reveal, so content is never painted and then hidden.
- `prefers-reduced-motion` disables reveals, the hero's one-time spine
  animation, the scroll rail and smooth scrolling.
- Skip link, one `h1`, ordered headings, `aria-expanded` on the mobile menu
  (Escape closes it, body scroll locks), visible teal focus rings.
- No horizontal overflow from 320px up; verified at 375, 768 and 1440.
- Fonts are self-hosted by `next/font` — **no runtime request to Google Fonts**,
  which matters for a site fronting a PHI application.

## Content rules — do not break these

This site fronts a product handling real medical records. The copy is
deliberately constrained:

- **No fabricated social proof** — no testimonials, customer logos, star
  ratings, "trusted by N practices", or invented metrics.
- **No compliance claims beyond the truth.** The site says Spiro Health is built
  with *HIPAA-conscious controls* and describes the specific technical measures.
  It does **not** claim HIPAA certification, SOC 2, HITRUST, ISO or FDA
  clearance, and displays no badges implying them.
- **No medical claims.** AI output is described as *drafts, extractions and
  flags for clinician review* — never as clinical conclusions. The footer
  carries an explicit disclaimer.
- **No real or realistic patient data anywhere.** Every illustration is abstract
  and captioned "illustrative only". They are not screenshots.
- **There is no sign-up.** One CTA — *Log in* → `app.spirohealth.org` — always
  followed by the invitation-only explainer. Do not add a trial, pricing page,
  demo request or email capture.

## Deployment

Static output; deploy the repo as a normal Next.js project. The application at
`app.spirohealth.org` is a completely separate deployment and is unaffected by
anything here.

---

Designed & built by [10xcore](https://10xcore.com).

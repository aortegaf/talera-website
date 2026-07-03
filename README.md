# Talera — Marketing Website

A single-page marketing site for Talera, redesigned around an **"operations console"**
visual system: a graphite canvas, amber signal accents, phosphor telemetry, monospace
data labels, blueprint grid, and restrained scroll/telemetry motion. Built to read as a
precision operating engine — professional, distinctive, and deliberately not a templated
dark-SaaS layout.

## Tech stack

- **Framework**: Next.js 16.2.2 (App Router, Turbopack)
- **React**: 19.2.4
- **Styling**: Tailwind CSS v4 (`@theme` design tokens in `app/globals.css`)
- **Motion**: `motion` (framer-motion) for scroll reveals + telemetry; CSS keyframes for the hero
- **Icons**: lucide-react
- **Email**: Resend (contact form)
- **Type safety**: TypeScript 5

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in the values
npm run dev                        # http://localhost:3000
```

### Environment variables

| Variable         | Purpose                                             |
|------------------|-----------------------------------------------------|
| `RESEND_API_KEY` | Resend API key used by `app/api/contact/route.ts`.  |
| `CONTACT_EMAIL`  | Address that receives consultation form submissions.|

Without these, the site runs fine but the contact form returns a configuration error
instead of sending email.

## Structure

```
app/
  layout.tsx        Fonts (Space Grotesk / JetBrains Mono / Geist), metadata, JSON-LD
  page.tsx          Section composition
  globals.css       Design tokens + keyframes (the console system)
  sitemap.ts        /sitemap.xml
  robots.ts         /robots.txt
  api/contact/      Resend-backed contact endpoint
proxy.ts            Rate limiting for the contact endpoint (Next.js 16 middleware)
components/
  Nav, Hero, Problem, Positioning, HowItWorks, Coverage, Results, Advantage,
  WhoThisIsFor, Contact, Footer, Logo
  primitives.tsx    Reveal / Counter / Meter (motion, with no-JS + reduced-motion fallbacks)
  kit.tsx           Button, SectionHeading, CornerMarks, StatusDot, Eyebrow
lib/
  content.ts        All copy, services, case studies, locations (edit here)
public/case-studies Seven case-study PDFs, one per slug in lib/content.ts
```

## Content

All copy, service lists, and case-study data live in `lib/content.ts`. The homepage
features four case studies (Data/AI, FinTech capital, Energy M&A, Education growth) and
links all seven PDFs via the "Case study library" strip.

## Design system

Tokens are defined as Tailwind v4 theme variables in `app/globals.css`:
`--color-ink`, `--color-graphite-*`, `--color-amber`, `--color-phosphor`, plus the
`--font-*` families. Adjust the accent by editing `--color-amber` / `--color-phosphor` there.

## Accessibility & robustness

- `prefers-reduced-motion` fully respected (animations resolve instantly).
- Content is never permanently hidden by animation: reveals fall back to visible, and a
  `<noscript>` rule reveals everything if JS never runs.
- Semantic headings, visible focus rings, keyboard-navigable nav and form.

## Deploy

Standard Next.js. On Vercel, set `RESEND_API_KEY` and `CONTACT_EMAIL` in project env vars.
`npm run build` produces the optimized build; `npm start` serves it.

# Software Integrations — Marketing Website

A premium, motion-rich marketing site for **Software Integrations**, a Cape Town
software studio. Built to stand out against local competitors (Specno, Warp,
Brave Digital, Bluegrass) with a dark, cinematic aesthetic and award-site-style
animation.

## Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS** — design system & utility styling
- **Framer Motion** — page transitions, entrance animations, layout animations
- **GSAP + ScrollTrigger** — scroll-driven choreography (parallax, pinned
  progress rail, word-by-word highlight)
- **Lenis** — buttery smooth scrolling, synced to GSAP's ticker
- **react-helmet-async** — per-page SEO (titles, meta, Open Graph, JSON-LD)
- **lucide-react** — icon set
- Custom building blocks: magnetic buttons, animated aurora canvas background,
  3D tilt cards, count-up stats, infinite marquees

See [`STRATEGY.md`](STRATEGY.md) for the positioning, ICP, pain points and
conversion strategy the site is built on.

## Pages (6)

| Route       | Page     | Highlights                                            |
| ----------- | -------- | ----------------------------------------------------- |
| `/`         | Home     | Animated hero, scroll-highlight statement, services, stats, work, process, testimonials |
| `/services` | Services | Detailed capability rows + engagement models          |
| `/work`     | Work     | Filterable, animated case-study grid                  |
| `/process`  | Process  | Scroll-synced sticky progress rail                    |
| `/about`    | About    | Story, values, team, Cape Town location               |
| `/contact`  | Contact  | Interactive multi-step-style form with success state  |

## Requirements

> **Node 18+ is required** (Vite 5). This machine's default `node` is 16, so use
> nvm to select 20 before running commands:

```bash
nvm use 20   # or: nvm install 20
```

## Run

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # type-checks then outputs to dist/
npm run preview  # preview the production build
```

## Editing content

All copy and data (services, case studies, process steps, testimonials, team,
client list) live in [`src/data/site.ts`](src/data/site.ts) — edit there to
update the site without touching components. Replace the placeholder contact
details (`email`, `phone`, `address`) with the real ones.

## Notes

- The contact form is currently front-end only (it shows a success state on
  submit). Wire it to an email service / API endpoint before going live.
- Animations respect `prefers-reduced-motion`.
- Brand palette: ink `#06070A`, iris `#6D5EF8`, sky `#4FA8FF`, Cape sunset
  `#FF8A5B` — defined in `tailwind.config.js`.

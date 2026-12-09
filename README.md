# The Jay Ecosystem

**One Vision. Three Ventures.**

A static Next.js App Router corporate website built on a shared Swiss-editorial design system uniting **The Jay Ecosystem** parent brand with its three specialized divisions: **Jay Media**, **JayCares**, and **JayLinks Networks**.

---

## Ventures & Routes

| Route | Page | Theme Scope | Focus |
| :--- | :--- | :--- | :--- |
| `/` | **Home** | Umbrella | Intro loading sequence, Swiss editorial hero, asymmetric Bento showcase, project photography |
| `/about/` | **About Jay** | Umbrella | Purpose, vision, mission, core values, and leadership/team section |
| `/businesses/` | **Our Businesses** | Umbrella | Ecosystem directory comparing all three divisions |
| `/media/` | **Jay Media** | Media | Photography, event coverage, video production, portfolio grid, quote CTA |
| `/cares/` | **JayCares** | Cares | Community outreach foundation, programmes, field gallery, volunteer/partner CTA |
| `/links/` | **JayLinks Networks** | Links | Residential & commercial Wi-Fi, service areas, installations, technical support |
| `/contact/` | **Contact** | Umbrella | Central channels (email, phone, WhatsApp, socials) & validated enquiry form |

---

## Design System & Visual Architecture

Every page shares identical navigation structure, spacing rhythm, typography, and accessible focus handling while expressing each venture's identity through scoped CSS custom properties (`data-theme`) in `app/globals.css`.

### Typography
- **Display**: `Plus Jakarta Sans` (tight architectural tracking, balanced headings)
- **Body**: `DM Sans` (clean, legible prose across light and contrast surfaces)

### Per-Division Color Themes

| Theme Token | Canvas | Contrast Surface | Focal Accent |
| :--- | :--- | :--- | :--- |
| `umbrella` | Off-white paper (`#F9F8F5`) + hairline Swiss grid | Deep Navy (`#0F1F3D`) | Warm Coral Orange (`#D14326`) |
| `media` | Crisp White (`#FFFFFF`) | Stark Black (`#0B0B0C`) | Studio Orange (`#F97316`) |
| `cares` | Soft White (`#FFFFFF`) & Teal tint (`#F0F9F8`) | Deep Navy (`#0F2942`) & Teal (`#0F766E`) | Warm Coral (`#D44529`) |
| `links` | Crisp White (`#FFFFFF`) & Ice Blue tint (`#F0F6FF`) | Deep Navy (`#0A192F`) | Cobalt Blue (`#1D4ED8`) |

### Opening Overlay to Permanent Split Hero (`components/EcosystemHero.tsx`)
Runs automatically on every homepage load and page reload:
1. **Full-Screen Off-White Opening Screen** — Covers the viewport (hiding the header initially) on a blank `#F9F8F5` Swiss grid canvas before revealing the oversized `The Jay Ecosystem` wordmark centered on screen.
2. **Slide Left + Permanent Business Grid** — The wordmark glides smoothly into the left hero panel (standing alone beneath crisp inline links to Jay Media, JayCares, JayLinks Networks, About, and Contact) while three continuous GPU-composited photography tracks from the ventures settle permanently on the right (vertical down, horizontal left, horizontal right).
3. **Editorial Proposition Below the Fold** — Scrolling beneath the split hero introduces `One Vision. Three Ventures.`, the Explore CTA, the Bento division showcase, and curated project photography.

Visitors can skip immediately via **Skip Intro** or `Escape`, honor `prefers-reduced-motion` automatically, or replay the transition anytime from **Replay Intro** in the footer.

---

## Editing Content, Colors & Assets

All copy, links, and media paths are decoupled from page components so updates happen in predictable places:

1. **Page Copy, Navigation & Contact Details** — `content/site-content.ts`
   - Edit `brand`, `introSequence`, `navigation`, `contactInfo`, `businesses`, and individual page sections (`homePage`, `aboutPage`, `businessesPage`, `mediaPage`, `caresPage`, `linksPage`, `contactPage`).
2. **Colors & Animations** — `app/globals.css`
   - Adjust CSS custom properties inside `[data-theme="umbrella"]`, `[data-theme="media"]`, `[data-theme="cares"]`, and `[data-theme="links"]`.
   - For the Home and Businesses overview cards, keep `themeAccentBar` and `themeAccentLink` in `components/BusinessCard.tsx` aligned.
3. **Images & Logos**
   - Drop local assets into `public/images/` and reference them via `imageSrc` inside `content/site-content.ts`.
   - Removing any `imageSrc` entry automatically reverts `ImagePlaceholder` to its neutral grey labelled frame.
   - Replace text wordmarks in `components/Header.tsx`, `components/Footer.tsx`, and `components/BusinessCard.tsx` when final SVG or image logos are ready.

---

## Project Structure

```text
├── app/
│   ├── globals.css            # Tailwind v4 tokens, CSS theme variables & mosaic keyframes
│   ├── layout.tsx             # Font loading (Plus Jakarta Sans & DM Sans) & global metadata
│   ├── page.tsx               # Home (/) — IntroCurtain, editorial hero, Bento & project showcase
│   ├── about/page.tsx         # About Jay (/about/)
│   ├── businesses/page.tsx    # Our Businesses (/businesses/)
│   ├── media/page.tsx         # Jay Media (/media/)
│   ├── cares/page.tsx         # JayCares (/cares/)
│   ├── links/page.tsx         # JayLinks Networks (/links/)
│   └── contact/page.tsx       # Contact (/contact/)
├── components/
│   ├── BusinessCard.tsx       # Venture overview card with accent strip & explore link
│   ├── Button.tsx             # Polymorphic button / Next.js Link primitive
│   ├── ContactForm.tsx        # Client-validated enquiry form with ?business= pre-selection
│   ├── EcosystemHero.tsx      # Centered Swiss wordmark transitioning into permanent split hero
│   ├── Footer.tsx             # 7-page footer, contact links, socials & Replay Intro control
│   ├── Header.tsx             # 3-zone top bar with Businesses dropdown & mobile drawer
│   ├── Hero.tsx               # Reusable subpage hero with single H1 and optional media slot
│   ├── ImagePlaceholder.tsx   # Lazy-loaded Next.js Image with neutral placeholder fallback
│   ├── PageShell.tsx          # Scoped data-theme wrapper & optional Swiss hairline grid
│   ├── PortfolioGrid.tsx      # Responsive gallery grid for media, outreach & installations
│   └── SectionHeading.tsx     # Consistent editorial kicker, heading & description
├── content/
│   └── site-content.ts        # Single centralized content store
└── public/
    └── images/                # Local photography assets
```

---

## Local Development

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Verify production compilation and linting:

```bash
npm run build
npm run lint
```

Built as a static front-end foundation with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, and **Lucide React**—requiring no backend, database, or external CMS.

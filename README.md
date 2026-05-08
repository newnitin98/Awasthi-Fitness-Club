# Awasthi Fitness Club — Website

Next.js 14 (App Router) marketing website for Awasthi Fitness Club, Shastri Nagar, Jabalpur.

## Tech Stack

- **Framework**: Next.js 14 (App Router, Server Components)
- **Styling**: Tailwind CSS v4 (CSS-first config via `globals.css @theme`)
- **Fonts**: Bebas Neue (display) + Inter (body) via `next/font/google`
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Contact form backend**: Formspree (Phase 2)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout — Navbar, Footer, JSON-LD, fonts
  page.tsx              # Home page
  about/page.tsx
  programs/page.tsx
  facilities/page.tsx
  membership/page.tsx
  gallery/page.tsx
  testimonials/page.tsx
  contact/page.tsx
  faq/page.tsx
  opengraph-image.tsx   # Dynamic OG image (edge runtime)
  icon.tsx              # Favicon (edge runtime)
  robots.ts
  sitemap.ts
components/
  layout/               # Navbar, Footer, WhatsAppFAB
  sections/             # Homepage section components
  ui/                   # Reusable primitives (SectionLabel, SectionHeading, etc.)
lib/
  constants.ts          # All gym data — GYM object + LINKS (update [TBC] items here)
  data/                 # Static data arrays (programs, faqs, testimonials, etc.)
public/
  images/               # Drop real gym photos here (see [TBC] comments in code)
```

## Before Going Live

All placeholder values are marked `[TBC]` in `lib/constants.ts`. Update:

- Phone number (`GYM.phone`, `GYM.phoneRaw`, `GYM.whatsapp`)
- Google Maps embed URL in `app/contact/page.tsx`
- Real photos replacing Unsplash placeholders
- Google Analytics ID in `.env.local`

See `DEPLOYMENT.md` for full instructions.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

# GEM Earthmovers & Rentals

Production website for **GEM Earthmovers & Rentals**, a construction equipment rental, sales and service business in Hyderabad serving customers across India. Built with Next.js 14, Tailwind CSS and framer-motion.

The site lets contractors:

- Browse and request quotes on **skid steer loaders, mini road rollers, walk-behind rollers, compactors and baby rollers**
- Submit equipment they want to sell
- Reach the team via phone, WhatsApp, email or the yard in Rajendra Nagar

Live phone: `+91 90007 19996`. WhatsApp on the same number.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14.2 (App Router, JS) |
| Styling | Tailwind CSS + custom design tokens |
| Motion | framer-motion |
| Icons | lucide-react |
| Data store | MongoDB (optional, gracefully degraded) |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

Build a production bundle:

```bash
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what applies. All variables are optional in development.

| Variable | Purpose |
| --- | --- |
| `MONGO_URL` | If set, quote and sell submissions are persisted to MongoDB. Otherwise they are logged to the server console so the team can still act on them. |
| `DB_NAME` | Mongo database name. Defaults to `gem_rentals`. |
| `CORS_ORIGINS` | Allowlist for the API. Defaults to `*`. |
| `NEXT_PUBLIC_SITE_URL` | Used for canonical URLs, OpenGraph, sitemap and robots. Defaults to `https://gemenggworks.com`. |

## Project structure

```
app/
  layout.js              Root layout, metadata, LocalBusiness JSON-LD
  page.js                Home (hero, equipment, services, gallery, contact)
  about/                 About page + breadcrumb layout
  rentals/               Equipment rental landing
  buy/                   Buy used equipment
  sell/                  Sell equipment form
  services/              Service offering detail
  gallery/               Filterable equipment gallery
  contact/               Contact page with form
  api/[[...path]]/       Quote + sell submissions
  robots.js              robots.txt generator
  sitemap.js             sitemap.xml generator
  manifest.js            PWA manifest
components/
  SiteHeader.js          Sticky glass nav
  SiteFooter.js          Footer with full contact details
  QuoteForm.js           Hardened quote form (validation, honeypot, a11y)
  ImageLightbox.js       Modal viewer for fleet images
  FloatingActions.js     Floating call + WhatsApp buttons
  Breadcrumbs.js         BreadcrumbList JSON-LD helper
lib/
  equipment.js           Equipment catalogue + business data
  utils.js               Tailwind class merge utility
public/
  gem-logo.png           Brand logo
  equipment/             Local fleet photography
```

## SEO

- Per-route `metadata` (title, description, canonical, OpenGraph, Twitter card)
- Three JSON-LD blocks on the home page: `LocalBusiness`, `WebSite`, `ItemList`
- `BreadcrumbList` JSON-LD on every sub-page
- Auto-generated `robots.txt`, `sitemap.xml` and `manifest.webmanifest`
- Semantic landmarks (`<main>`, `<nav>`, `<address>`, `aria-labelledby`)
- Skip-to-content link and visible focus rings
- Descriptive `alt` text on every product image

## Forms

`POST /api/quote` and `POST /api/sell` validate name and phone, then:

1. Persist to MongoDB if `MONGO_URL` is set
2. Otherwise log a structured submission line to stdout so the team can pull it from logs

The client form (`components/QuoteForm.js`) does client-side validation, has a honeypot field for bots, exposes `aria-invalid` and `aria-live` on errors and ships with a friendly fallback to WhatsApp on failure.

## Deployment

The `next.config.js` sets `output: 'standalone'`, so a Dockerised deploy can run `node .next/standalone/server.js`. The site is fully static apart from the API route, which can run on any Node 18+ runtime (Vercel, Render, Fly, a VM, etc.).

## License

Proprietary. © GEM Earthmovers & Rentals.

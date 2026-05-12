# GEM Earthmovers & Rentals — Premium Website (MVP)

## Goal
Premium Apple-inspired business site for a heavy equipment rental, buying, and selling company. Build trust, convert visitors into rental quotes / buy-sell enquiries.

## Brand
- Name: GEM Earthmovers & Rentals
- Accent: Safety orange (Tailwind orange-500/600) on white + charcoal palette
- Typography: Inter (Apple-style), tight tracking, large bold headlines

## Pages (Implemented)
- `/` Home — hero, trust bar, equipment grid, buy/sell, services, why-us (dark), industries, gallery, quote form, contact
- `/rentals` — alternating equipment showcase with specs + per-equipment Request Quote / WhatsApp
- `/buy` — buying value-props + equipment categories + quote form
- `/sell` — dedicated sell form (POST /api/sell)
- `/services` — 6 service tiles + dark CTA section
- `/about` — story, stats, principles
- `/contact` — contact cards + quote form (supports `?equipment=` pre-fill) + map

## Equipment Categories (using uploaded reference images)
1. Skid Steer Loaders — Bobcat S570 / S450
2. Mini Road Rollers — CASE 450DX
3. Walk Behind Rollers — Double-drum walk-behind
4. Vibrators / Compactors
5. Baby Rollers

## Backend (Next.js API at `/api/[[...path]]/route.js`)
- `GET /api/` → health
- `POST /api/quote` → stores in `quote_requests` (validates name + phone)
- `GET /api/quote` → admin list
- `POST /api/sell` → stores in `sell_requests`
- MongoDB via `MONGO_URL`; UUIDs (no ObjectId leaks)

## SEO / Trust
- LocalBusiness JSON-LD schema in `layout.js`
- Meta title/description matching brief
- Image alt text with equipment names
- WhatsApp + Call floating actions on every page
- Mobile-first responsive, sticky glassy header, animated mobile menu

## Tech
- Next.js 14 App Router, Tailwind, shadcn tokens
- framer-motion for scroll-in animations
- lucide-react icons
- MongoDB driver (no ORM)

# AutoParts Pro — Auto Parts E-commerce

Storefront for auto parts with vehicle-fit filtering: save your car once, and the entire catalog tells you what fits — with OEM cross-reference lookup on every product.

## Preview

**Home**
![Home page](docs/screenshots/01-home.png)

**Catalog** — real product photography, system filters
![Catalog page](docs/screenshots/02-catalog.png)

**Product page** — OEM cross-reference, vehicle compatibility table
![Product page](docs/screenshots/03-product.png)

## Tech Stack
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Zustand (cart/garage state), Stripe (mock-first checkout), Zod.

## Features
- 🚗 **My Garage**: save vehicles (make/model/year/engine); catalog and product pages instantly show fit/no-fit
- 🔍 Catalog with system filters (Brakes/Suspension/Engine/Electrical/Body) and search by title/SKU/OEM number
- 📋 Product page: compatibility table of confirmed-fit vehicles + cross-reference to aftermarket equivalents
- 🛒 Cart (persisted), checkout with mock Stripe payment
- 🔐 Auth pages, account with order history
- 🛠 Minimal admin panel (products, orders)
- 🌙 Dark/light theme, responsive, industrial design identity

## Quick Start
```bash
npm install
npm run dev
```
Open http://localhost:3000 — runs entirely on in-memory catalog data, no database or API keys required for the demo.

## Demo flow
1. On the homepage, select a make/model in the hero — you're taken to the catalog pre-filtered to your vehicle
2. Green "fits your car" badges appear on compatible parts; others are dimmed
3. Open a product — see the full compatibility table and OEM cross-references
4. Add to cart → checkout with test card `4242 4242 4242 4242` (mock, no real charge)

## Architecture
- `src/lib/catalog-data.ts` — vehicles + products with compatibility mapping (swap for Supabase queries in production)
- `src/lib/store.ts` — Zustand stores for cart and garage, persisted to localStorage
- `src/services/payment.service.ts` — Stripe behind a mock-first interface

## Deployment
Deploy to Vercel directly — no environment variables required for the demo experience. See [DEPLOYMENT.md](DEPLOYMENT.md).

## License
MIT

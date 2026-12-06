# Deployment — AutoParts Pro

Runs standalone on Vercel — no environment variables required for the demo (catalog is in-memory data).

1. Push to GitHub
2. Import into Vercel — no config needed
3. Deploy

To go to production: connect Supabase (swap `catalog-data.ts` for queries against `products`/`vehicles`/`product_compatibility` tables) and add `STRIPE_SECRET_KEY` for real payments.

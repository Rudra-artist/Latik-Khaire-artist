# Latik Khaire Artist Website

Modern mobile-first website for Latik Khaire with original painting orders, print shopping, cart, checkout, phone verification flow, WhatsApp order handoff, and a simple admin dashboard.

This repository includes both:

- A production-ready Next.js + TypeScript app for Vercel.
- A plain browser version: `index.html`, `styles.css`, and `app.js`, useful for instant local preview without installing anything.

## Pages

- `/` homepage and featured artwork
- `/originals` original painting gallery and order form
- `/prints` print shop with four categories
- `/prints/[slug]` product detail with size, frame, quantity, add to cart, and buy now
- `/cart` cart management
- `/checkout` customer details, OTP verification, order review, WhatsApp handoff
- `/admin` artist dashboard

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Instant Browser Preview

Open `index.html` directly in any browser. This does not need Node.js.

## Production Setup

1. Replace placeholder artwork files in `public/artworks` with real optimized images.
2. Update the WhatsApp number in `lib/whatsapp.ts`.
3. Connect `db/schema.sql` to Supabase, Neon, or another Postgres provider.
4. Replace demo OTP logic with Twilio, MSG91, Firebase Auth, or another SMS provider.
5. Store orders from `app/api/orders/route.ts` in the database.
6. Add authentication to `/admin` before launch.
7. Deploy to Vercel and add environment variables for database, SMS, and admin auth.

## Deploy on Vercel

1. Push this project to GitHub.
2. In Vercel, choose **Add New Project**.
3. Import `Rudra-artist/Latik-Khaire-artist`.
4. Keep framework preset as **Next.js**.
5. Add environment variables from `.env.example` when real services are connected.
6. Click **Deploy**.

Vercel will run:

```bash
npm install
npm run build
```

## Future Features

- Online payments
- User accounts
- Artwork commissions
- Custom portrait orders
- Digital downloads
- Inventory management

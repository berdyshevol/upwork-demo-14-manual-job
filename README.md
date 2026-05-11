# MyGradHub — Vendor Discovery Demo

## Live demo

https://upwork-demo-14-manual-fpnpsxo76-berdyshevols-projects.vercel.app


A deployable Next.js slice of MyGradHub showing the core MVP loop: browse graduation vendors, view a profile, and "book" via a mock Stripe Checkout flow with a card payment.

## What this demonstrates

- **Magic-link auth** (mocked — no SMTP required). Sign in with any email, click the inline verify link.
- **Vendor directory** of 10 seeded photographers, venues, and caterers across Boston / Chicago / Austin, filterable by category and city.
- **Vendor profile** pages with gallery, bio, deposit amount, and Book Now.
- **Stripe Checkout** (mock, test-mode UI). Use `4242 4242 4242 4242` to succeed; `4000 0000 0000 0002` to see a decline.
- **Booking dashboard** scoped to the signed-in user's email.
- **Mobile-responsive** layout — tested at 375px and 1280px viewports.

## Why "mocked" Stripe + Supabase

The PRD targets a deployable Vercel demo. To keep the prototype runnable with zero external API keys, auth and payments are simulated in-process:
- Sessions are HTTP-only cookies.
- Vendor data is a TypeScript module.
- Bookings live in an in-memory `Map` on the server.

The seams are intentional: swapping in real Supabase + Stripe means replacing `lib/session.ts`, `lib/store.ts`, and the `/checkout/[session]` route handler — the rest of the UI is unchanged.

## Run locally

```sh
pnpm install
pnpm dev
# open http://localhost:3000
```

## Run the behavioral tests

```sh
pnpm exec playwright install --with-deps chromium  # once
pnpm test
```

Tests cover every acceptance criterion in the PRD: mobile + desktop layout, vendor filtering, the full Stripe round trip, dashboard persistence, sub-60-second flow, and the unauthenticated redirect.

## Deploy

```sh
vercel
```

Deploy URL: _(filled in after first deploy)_

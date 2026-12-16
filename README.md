# PetalNest 🌸

A flower-shop storefront — hand-tied bouquets, festive garlands and living
gifts, with same-day delivery. Built with **Next.js**, **Tailwind CSS** and
**Firebase** (Firestore + Storage rules included).

> **Note on the name:** the repository is `petanest`; the brand used in the
> UI and code is **PetalNest**. Rename the repo if you'd like them to match.

## Features

- **Storefront** — editorial hero, trust strip, occasions, story, reviews
  and newsletter sections, fully responsive.
- **Catalogue** — 12 arrangements across Roses, Lilies, Tulips, Seasonal and
  Gifts, with category filters, live search and sorting (price / rating).
- **Basket** — slide-in cart drawer with quantities, free-delivery progress
  bar (free over ₹999), totals and a demo checkout. Cart and wishlist
  persist in `localStorage`.
- **Wishlist** — heart any arrangement to save it.
- **Sign-in page** — styled demo login; only `/account`, `/checkout` and
  `/admin` are gated by the proxy, the shop itself is public.
- **States covered** — loading skeletons (`app/loading.tsx`), empty search
  results, empty basket, order-placed confirmation and a custom 404.
- **Self-contained artwork** — product visuals are generated SVG floral
  illustrations, so the shop is fast and never shows a broken hot-linked
  image. Swap in real photography via Firebase Storage when ready.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 3 (custom blush / rose / wine / gold palette) |
| Icons | lucide-react |
| Backend (optional) | Firebase — Firestore + Storage, rules in this repo |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

That's it — the shop runs on its local catalogue (`lib/products.ts`) with no
configuration. Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

### Optional: connect Firebase

1. Copy `.env.example` to `.env.local` and fill in your own Firebase web
   config (never commit real values).
2. Deploy the security rules: `firebase deploy --only firestore:rules,storage`
   (requires the Firebase CLI and `firebase.json`, already included).
3. Catalogue/admin writes require an **admin custom claim**
   (`setCustomUserClaims(uid, { admin: true })` via the Admin SDK) — see
   `firestore.rules`.
4. `lib/firebase.ts` exposes a guarded `getDb()` that returns `null` until
   the env vars are set; the local catalogue shape mirrors the Firestore
   `products` collection, so swapping the data source needs no UI changes.

## Project structure

```
app/
  layout.tsx        Root layout + metadata
  page.tsx          Home page (renders the shop)
  globals.css       Tailwind + base styles
  loading.tsx       Skeleton loading state
  not-found.tsx     Custom 404
  login/page.tsx    Demo sign-in
components/
  Shop.tsx          Storefront UI (hero, catalogue, basket, sections)
  FlowerArt.tsx     Generated SVG floral artwork for product cards
lib/
  products.ts       Local catalogue seed (mirrors Firestore shape)
  firebase.ts       Optional, env-guarded Firebase initialisation
proxy.ts            Route protection (account/checkout/admin only)
firestore.rules     Firestore security rules
storage.rules       Storage security rules
firebase.json       Firebase CLI config
```

## Before taking real orders

This is a polished demo storefront, not yet a live shop:

- [ ] Replace the demo login cookie with **Firebase Auth** and verify the
      session server-side (a client-set cookie is not authentication).
- [ ] Connect a **payment provider** (e.g. Razorpay / Stripe) — checkout is
      currently a demo that takes no payment.
- [ ] Move the catalogue to Firestore and add real product photography.
- [ ] Add order management, delivery-area checks and email/SMS confirmations.
- [ ] Replace placeholder footer details (email, hours) with real ones.

## License

Private project — all rights reserved unless a license file is added.

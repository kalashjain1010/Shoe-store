# Shoe Store

A Nike-style online shoe store: browse products by category, view product details with an image carousel, pick a size, manage a cart and check out with Stripe. Product, category and order data come from a headless [Strapi](https://strapi.io/) CMS.

**Live demo:** https://shoe-store-tan.vercel.app

**Backend repo:** [kalashjain1010/shoe-store-backend](https://github.com/kalashjain1010/shoe-store-backend)

## Tech stack

- [Next.js 13](https://nextjs.org/) (pages router, static generation with `getStaticProps` / `getStaticPaths`)
- [Tailwind CSS](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/) for the cart
- [SWR](https://swr.vercel.app/) for client-side category pagination
- [Stripe Checkout](https://stripe.com/docs/payments/checkout) (`@stripe/stripe-js`)
- [Strapi](https://strapi.io/) v4 backend, images hosted on Cloudinary

## Features

- Home page product grid and hero carousel
- Category pages with pagination
- Product page with image gallery, size selection, discount percentage, markdown description and related products
- Cart with per-size line items, quantity selection and subtotal
- Stripe checkout with success / failure pages

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the Strapi backend, e.g. `http://127.0.0.1:1337`. Defaults to that value if unset. |
| `NEXT_PUBLIC_STRAPI_API_TOKEN` | Strapi API token sent as a bearer token. The older misspelled `NEXT_PUBLIC_STAPI_API_TOKEN` is still accepted. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key used to redirect to Checkout. |

All three are `NEXT_PUBLIC_` and therefore end up in the browser bundle. Use a read-only Strapi token.

## Getting started

### 1. Run the backend

```bash
git clone https://github.com/kalashjain1010/shoe-store-backend.git
cd shoe-store-backend
cp .env.example .env   # fill in the secrets
npm install
npm run develop        # Strapi admin at http://localhost:1337/admin
```

In the Strapi admin, create content for **Products** and **Categories**, allow public `find` / `findOne` on them (or create an API token), and configure the upload provider if you want Cloudinary images. Checkout expects `POST /api/orders` to return `{ stripeSession: { id } }`.

### 2. Run the frontend

```bash
git clone https://github.com/kalashjain1010/Shoe-store.git
cd Shoe-store
cp .env.example .env.local   # point NEXT_PUBLIC_API_URL at your Strapi
npm install
npm run dev                  # http://localhost:3000
```

### Production build

```bash
npm run build && npm start
```

The build does not require the backend to be reachable. If Strapi is down, the home page renders an "unavailable" message and product/category pages are generated on demand (`fallback: "blocking"`) once the backend is back. Products only appear on the statically generated home page if Strapi was reachable at build time.

## Project structure

```
components/   UI components (Header, ProductCard, CartItem, carousels, ...)
pages/        Next.js routes (home, cart, category/[slug], product/[slug], success, failed)
store/        Redux store and cart slice
utils/        API helpers (fetchDataFromApi, makePaymentRequest), URLs, price helpers
```

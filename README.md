# Shoe Store

A modern sneaker storefront built with Next.js, Tailwind CSS and Redux Toolkit. You can browse Jordans, running, football and lifestyle shoes, search, filter and sort, save favourites, manage a bag, and check out. The bag and wishlist persist across reloads.

**Live demo:** https://shoe-store-tan.vercel.app

![Home page](docs/screenshots/after/home-desktop.jpg)

| Product page | Bag (mobile) | Filters (mobile) |
| --- | --- | --- |
| ![Product](docs/screenshots/after/product-desktop.jpg) | ![Bag](docs/screenshots/after/cart-mobile.jpg) | ![Filters](docs/screenshots/after/filters-mobile.jpg) |

## Features

- **Self-contained catalog.** Products and categories live in `data/*.json`, and every page is statically generated. No backend is needed to build or run.
- **Search, filter and sort.** Header search plus live in-page search. Filter by category, size, price range and sale; sort by price, newest or discount. All state lives in the URL, so results are shareable.
- **Product pages.** Image gallery (thumbnails on desktop, swipe on mobile), accessible size picker with sold-out sizes, discount badges, details accordion, and related products.
- **Quick add.** Add a size straight from any product card.
- **Bag.**
  - One line per product and size.
  - Quantity stepper (max 10) and size switching (lines merge when sizes collide).
  - Remove with undo; move to wishlist.
  - Savings and free delivery shown in the summary.
- **Wishlist.** Heart toggle on cards and product pages, a `/wishlist` page, and a live count in the header.
- **Persistence.** The bag and wishlist are saved to `localStorage` and synced across tabs.
- **Checkout.**
  - **Demo mode (default):** an order form and summary lead to a confirmation page with an order recap. No payment is taken and nothing ships.
  - **Stripe mode:** set `STRIPE_SECRET_KEY` and `/api/checkout` creates a Stripe Checkout Session. Prices are looked up on the server from the catalog, never taken from the browser.
- **Accessibility.** Skip link, visible focus rings, labelled controls, focus-trapped drawers (Escape to close), keyboard-operable everything, alt text, and reduced-motion support.
- **Polish.** Design tokens in the Tailwind theme, `next/font`, image skeletons, toasts, sticky blurred header, custom 404, and per-page meta tags.

## Tech stack

- [Next.js 16](https://nextjs.org/) (pages router, static generation, one API route) with React 19
- [Tailwind CSS 3](https://tailwindcss.com/) with custom design tokens
- [Redux Toolkit 2](https://redux-toolkit.js.org/) for bag and wishlist state, persisted to `localStorage`
- [Sonner](https://sonner.emilkowal.ski/) toasts and [React Icons](https://react-icons.github.io/react-icons/) (Lucide)
- Product images on Cloudinary, served through `next/image`

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/kalashjain1010/Shoe-store.git
cd Shoe-store
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build && npm start
```

Checks (CI runs all three on every PR):

```bash
npm run lint
npm test           # checkout pricing/validation tests (Node 22.15+)
npm run build
```

No environment variables are required. See `.env.example` for the optional ones:

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Enables real Stripe Checkout (use a `sk_test_` key). Without it, checkout runs in demo mode. |
| `SITE_URL` | Base URL for Stripe success and cancel redirects. Defaults to the request host. |

## Catalog data

`data/products.json` and `data/categories.json` hold the catalog. They were seeded from the original Strapi CMS ([kalashjain1010/shoe-store-backend](https://github.com/kalashjain1010/shoe-store-backend)).

To regenerate them from a running Strapi v4 instance:

```bash
STRAPI_API_TOKEN=... npm run import:catalog -- https://your-strapi.example.com
# or from a saved { products, categories } Strapi response:
npm run import:catalog -- ./strapi-export.json
```

## Project structure

```
components/   UI building blocks (Header, ProductCard, ProductBrowser, Drawer, CartLine, ...)
data/         Catalog JSON (products, categories)
lib/          Catalog queries, filtering/sorting, formatting, checkout helpers, store hooks
pages/        Routes: /, /shop, /category/[slug], /product/[slug], /cart, /checkout,
              /success, /failed, /wishlist, 404, and /api/checkout
store/        Redux store, cart and wishlist slices, localStorage persistence
scripts/      import-catalog.mjs (Strapi to JSON)
docs/         Before/after screenshots
```

---

Portfolio project by [Kalash Jain](https://github.com/kalashjain1010). Not affiliated with Nike; product names and images belong to their respective owners.

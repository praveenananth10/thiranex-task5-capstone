# VoltCraft — Electronics & Developer Gear Store

A production-ready, modular E-Commerce Product Catalog web application built with **Vite**, **Vanilla JavaScript (ES Modules)**, **semantic HTML5**, and **modern CSS3** — zero frontend frameworks.

## Architecture

```
src/
├── assets/products/        # 12 bespoke lightweight hardware SVG illustrations
├── data/products.js        # Product catalog (12 SKUs across 4 categories)
├── state/store.js          # Centralized reactive state synced to localStorage (try/catch)
├── router.js               # History API SPA router with View Transitions & focus routing
├── utils/dom.js            # Safe DOM builder (document.createElement / textContent)
├── components/
│   ├── header.js           # Responsive nav (inline / popover), theme toggle, cart badge
│   ├── footer.js           # Site footer with category & storefront links
│   ├── productCard.js      # Accessible product card with wishlist & quick Add to Cart
│   ├── toast.js            # Polite live-region toast notifications
│   └── modal.js            # Native <dialog> modal & confirmation helpers
├── views/
│   ├── homeView.js         # Hero banner, trust strip, featured categories, top picks
│   ├── catalogView.js      # Live search, category chips, wishlist filter, sort dropdown
│   ├── productDetailView.js# Specs table (@container responsive), qty selector, related gear
│   ├── cartView.js         # Qty controls, remove item, promo codes, live totals
│   ├── checkoutView.js     # Accessible form validation (:user-invalid + ARIA), order modal
│   └── notFoundView.js     # 404 recovery view
└── styles/
    ├── variables.css       # Carbon (#09090B) & Orange (#F97316) tokens + light/dark mode
    ├── base.css            # Reset, typography, skip link, View Transitions, reduced motion
    └── components.css      # Responsive Grid/Flexbox UI components
```

## Features

- **Routes:** `/`, `/catalog`, `/product/:slug`, `/cart`, `/checkout`, plus a `404` fallback.
- **Safe DOM rendering:** Zero `innerHTML` usage; elements and SVG icons are built with `document.createElement` / `document.createElementNS` and `textContent`.
- **Theme persistence:** Carbon dark default (`#09090B` / `#F97316`) with an accessible light/dark toggle persisted in `localStorage` and synced across tabs.
- **Promo codes (Cart):** `VOLT10` (10% off), `DEV15` (15% off), `FREESHIP` (free express shipping).
- **Shipping & Tax:** Free express shipping on orders `$150+` (otherwise `$12`), 8% estimated tax.
- **SPA Deployment:** Preconfigured with `vercel.json`, `netlify.toml`, and `public/_redirects`.

## Scripts

```bash
npm install
npm run dev      # Local dev server (http://localhost:5173)
npm run build    # Minified production build -> dist/
npm run preview  # Preview production build (http://localhost:4173)
```

# Ember Grill House

A React + Vite + **Tailwind CSS** website for Ember Grill House — pizza, BBQ, tandoor breads and fast food, with a working (frontend-only) cart and checkout demo.

## Project structure

```
ember-grill-house/
├── index.html              ← Vite entry point (loads src/main.jsx)
├── package.json
├── vite.config.js
├── tailwind.config.js       ← custom color palette (ember, gold, char, etc.) + fonts
├── postcss.config.js        ← required for Tailwind to process CSS
├── public/
│   ├── favicon.svg
│   └── images/              ← real dish photos (served as /images/... in the browser)
└── src/
    ├── main.jsx              ← renders <App /> into the page
    ├── App.jsx                ← assembles every section in order
    ├── index.css              ← Tailwind directives + reusable component classes (@layer components)
    ├── data/                  ← plain data — edit these to change menu/prices/reviews
    │   ├── menuData.js         (all 96 menu items, prices, sizes)
    │   ├── reviewsData.js      (customer reviews)
    │   ├── offersData.js       (special deals)
    │   └── icons.js            (line-art SVG icon set)
    ├── context/
    │   └── CartContext.jsx    ← all cart/checkout logic lives here in one place
    ├── hooks/
    │   └── useScrollReveal.js ← small scroll fade-in animation helper
    └── components/            ← one file per section of the page
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── FeaturedDishes.jsx
        ├── DishCard.jsx        (used by FeaturedDishes)
        ├── Highlights.jsx
        ├── Reviews.jsx
        ├── Offers.jsx
        ├── Menu.jsx
        ├── MenuItemCard.jsx    (used by Menu)
        ├── About.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── CartDrawer.jsx
        ├── CheckoutModal.jsx
        ├── ConfirmModal.jsx
        ├── Toast.jsx
        └── Icon.jsx            (renders any icon from data/icons.js)
```

**Where to make common edits:**
- Change a price or add a menu item → `src/data/menuData.js`
- Change a review → `src/data/reviewsData.js`
- Change a deal → `src/data/offersData.js`
- Change colors/fonts → `tailwind.config.js` (theme colors) — the color names used everywhere are `char`, `char2`, `char3`, `charLine`, `ember`, `emberDeep`, `emberBright`, `gold`, `goldSoft`, `ash`, `ashDim`
- Change spacing/sizing for a specific section → the matching file in `src/components/` (Tailwind utility classes like `p-6`, `gap-4`, etc.)

## Running it locally (optional, only if you have Node.js installed)

```bash
npm install
npm run dev
```

Then open the local address it prints (usually `http://localhost:5173`).

## Deploying

This is a standard Vite + React project, so **Vercel auto-detects everything** — no configuration needed:
1. Push this repo to GitHub (include everything except `node_modules`, which `.gitignore` already excludes).
2. On [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: Vercel will auto-detect **"Vite"**. Leave build settings as default.
4. Click **Deploy**.

## Note on functionality

This is currently **frontend-only** — the cart, checkout, and order confirmation all work in the browser, but no real order is sent anywhere (no email, no database, no payment processing). See project notes for what it'd take to wire up real order handling.

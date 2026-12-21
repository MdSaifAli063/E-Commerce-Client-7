# AVANYA — Premium Women's Fashion E-Commerce (Frontend)

A complete, responsive boutique storefront. Pure HTML/CSS/JS — no build step, no dependencies.

## Run it in VS Code
1. Open this folder in VS Code (`File > Open Folder`).
2. Run `npm install` once, then `npm run dev`.
3. Open `http://localhost:5500` in your browser.

This is a static site with no framework or runtime dependencies. You can also open
`index.html` directly, or use the Live Server extension.

## Deploy with GitHub Pages
1. Create a new GitHub repository and keep it public if you are using GitHub Free.
2. From this project folder, run:

```bash
git init
git add .
git commit -m "Create Avanya boutique storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

3. In GitHub, open **Settings > Pages**, choose **Deploy from a branch**, select
   `main` and `/ (root)`, then click **Save**.
4. GitHub will publish the site at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

## Project structure
```
avanya-boutique/
├── index.html          # Single-page app shell (header, footer, drawers, modals)
├── css/
│   └── style.css       # Full design system (white/cream/beige, responsive, animations)
├── js/
│   ├── data.js         # PRODUCT catalogue + collections — SWAP THIS with a real API later
│   └── app.js          # Router, cart/wishlist/checkout engine, all page renderers
└── assets/             # Optimized fashion photography (JPEG, web-ready)
```

## Features
- 20+ routes: Home, Shop (filters + sorting), Sarees, Dresses, Kurtis, Ethnic, Western,
  New Arrivals, Best Sellers, Product Details (zoom gallery, size/colour, reviews),
  Wishlist, Cart, Checkout, Order Success, About, Contact, FAQ, Privacy, Terms, Shipping.
- Working cart + wishlist persisted in localStorage (survives refresh).
- Demo coupon: AVANYA10 (10% off). Free shipping over Rs.999.
- Demo checkout — no real payment is processed.

## Customising
- **Products/prices**: edit the `PRODUCTS` array in `js/data.js`.
- **Colours/fonts**: CSS variables at the top of `css/style.css` (`:root`).
- **Brand name**: search for "AVANYA" in `index.html`.
- **Images**: drop replacements into `assets/` keeping the same filenames.

(c) 2026 Avanya demo. Images are sourced from public web results for demo purposes only —
replace with licensed photography before any commercial use.

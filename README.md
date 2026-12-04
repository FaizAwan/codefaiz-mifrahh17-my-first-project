# LuxeGlow – Makeup & Beauty E-Commerce (Front-end Prototype)

A static, fully working front-end for the LuxeGlow store. Open `index.html` to start.

## Pages
- `index.html` – Luxury homepage, shoppable reels, bestsellers, bundles, before/after slider, reviews
- `shop.html` – Categories, skin-type/brand/price filters, sorting
- `product.html` – Shade swatches (image changes on click), stock levels, wishlist, before/after
- `videos.html` – Tutorials & reviews with linked products
- `cart.html` / `checkout.html` – Cart, promo codes (GLOW20, LUXE500), COD/JazzCash/EasyPaisa/Bank/Card options
- `account.html` – Simulated login, order tracking timeline, wishlist
- `admin.html` – Admin panel (login: admin@luxeglow.pk / admin123): dashboard, orders & courier slip, stock per shade, banners, promo codes, blocked numbers, staff roles

## Notes
- All data is demo data in `js/data.js`; cart, orders and admin changes are saved in the browser (localStorage).
- Replace product images and reel `src` values with Cloudinary / AWS S3 URLs.

## Next steps (full build)
- Node.js/Express or Laravel API with MySQL/PostgreSQL
- Real payments: JazzCash, EasyPaisa and card gateways
- Staff logins stored in the database, with role-based access
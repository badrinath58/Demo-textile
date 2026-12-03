# MEHER TEXTILE TRADERS — Demo Website

A responsive, front-end-only storefront concept for MEHER TEXTILE TRADERS (MT).

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For a local development server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

No build step or package installation is required.

## Included demo experiences
- Premium, minimal menswear storefront and responsive navigation
- Product grid with category filters and search
- Product detail modal with colour and size selection
- PIN-code validation demo
- Made-to-measure toggle and measurement fields
- Wishlist interaction (session-only demo)
- Shopping bag with item removal and subtotal
- Simulated checkout, account, newsletter and serviceability messages

## Important limitations
- Product catalogue is hard-coded in `app.js` as demo data.
- Cart and wishlist are in-memory only and reset when the page reloads.
- No MySQL database, backend, real login/OTP, payment gateway, SMS, email delivery, courier API, stock reservation or actual order creation is connected.
- Checkout is deliberately simulated. Do not accept real customer orders or payments through this demo.
- Product photography loads from Unsplash over the internet. Replace with licensed brand product photography before launch.

## Suggested next development phases
1. Confirm the storefront design, product information and shopping flow.
2. Design the MySQL schema for products, variants, inventory, customers, orders, merchants, tailors, employees and permissions.
3. Build a secure Node.js/Express API (deployed as Vercel functions or on a separate host) and connect a managed MySQL database.
4. Add admin/manager portals, inventory and production workflows.
5. Integrate OTP, PhonePe, email and courier services individually after credentials and sandbox accounts are available.
6. Add validation, security review, backups, tests and production deployment.

## Brand styling
Palette: ivory, cream, sand, muted taupe, charcoal. Typography: Playfair Display + DM Sans.

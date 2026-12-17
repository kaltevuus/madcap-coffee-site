# Madcap Coffee subscription redesign (student project)

**This is a school project, not an official Madcap Coffee website.** It was made by Anna Lobbes for GD350 at Kendall College of Art and Design. It is not affiliated with or endorsed by Madcap Coffee, it is not a real store, and nothing can be ordered here. Madcap Coffee's real site is [madcapcoffee.com](https://madcapcoffee.com).

The project explores how to make coffee subscriptions easier to choose and buy, based on user interviews, a persona, a journey map, and a token-based design system (see `DESIGN.md`).

## Branch: motion

Adds calm, quick animations (drawers, mini cart, scroll reveals, hover and press feedback, page fades) in `css/motion.css` and `js/motion.js`. See "Motion" at the end of `DESIGN.md`. Turned off for anyone whose device asks for reduced motion.

## What's here

- `index.html`, `subscriptions.html`, `product.html`, `confirmation.html` and `coming-soon.html`: the pages, linked with relative paths
- `cart.html`, `checkout.html`, `account.html` and `status.html` (Lab 18): cart, checkout, account and order status for a made-up customer. They don't collect anything: no fields, no real card, nothing is sent
- `css/styles.css`: design tokens and styles
- `js/main.js`: the drawer, option chips and confirmation details
- `css/pages.css` and `js/pages.js` (Lab 18): styles and demo behavior for checkout, account and status.
- `css/cart.css` and `js/cart.js` (Lab 18): the cart badge, mini cart and cart page, loaded on every page. The cart is kept only in that browser tab. Skips, pauses and cancels are kept only in that browser tab
- `images/`: product photos, the subscription box photo and the logo, resized for the web
- `fonts/` and `vendor/fontawesome/`: Barlow and Font Awesome Free, bundled locally (licenses included)

It's plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to view it.

## Credits

- Barlow font: SIL Open Font License (`fonts/OFL.txt`)
- Font Awesome Free: see `vendor/fontawesome/LICENSE.txt`
- Madcap Coffee's name, logo, coffee names and product photos belong to Madcap Coffee and are used here only for a class exercise.

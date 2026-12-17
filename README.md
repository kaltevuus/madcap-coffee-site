# Madcap Coffee subscription redesign (student project)

**This is a school project, not an official Madcap Coffee website.** It was made by Anna Lobbes for GD350 at Kendall College of Art and Design. It is not affiliated with or endorsed by Madcap Coffee, it is not a real store, and nothing can be ordered here. Madcap Coffee's real site is [madcapcoffee.com](https://madcapcoffee.com).

The project explores how to make coffee subscriptions easier to choose and buy, based on user interviews, a persona, a journey map, and a token-based design system (see `DESIGN.md`).

## Branch: little-amps-remix

This branch is a just-for-fun remix that borrows layout patterns from Little Amps Coffee (mono labels, hairline grid, taste dials and roast bar, framed hero, subscription cards on a dark band). It's all in `css/remix.css` and `js/remix.js`. See the "Little Amps remix" section at the end of `DESIGN.md`. The `main` branch is the class version.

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
- IBM Plex Mono (remix branch): SIL Open Font License (`fonts/OFL-IBM-Plex-Mono.txt`)
- Layout ideas in the remix branch come from littleampscoffee.com. No Little Amps artwork, logos or text are used
- Font Awesome Free: see `vendor/fontawesome/LICENSE.txt`
- Madcap Coffee's name, logo, coffee names and product photos belong to Madcap Coffee and are used here only for a class exercise.

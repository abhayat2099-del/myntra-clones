# Myntra student clone

This is a small, static student project made with plain HTML, CSS and JavaScript. It does not need a framework or a package install.

## Open the pages

Open the project folder in VS Code and use Live Server, then open `index.html`. A local web server helps the three pages share the same cart data.

- `index.html` is the home page.
- `product.html?id=luggage` is an example product detail page. The home page has links to the other products too.
- `checkout.html` collects a demo delivery address and payment choice, then displays a confirmation without processing a payment.

## Files

- `index.html` contains the page sections and text.
- `style.css` controls the layout, colors and phone-friendly styles.
- `script.js` adds the search, menu, wishlist, product detail and cart behavior.
- `assets/` contains the storefront images and locally stored replacement category photos.
- `refrences/` contains local design-reference screenshots and is not included in the public repository.

The search filters the deal cards. Checkout items use browser storage so they stay available when you move between pages. The wishlist counter is a simple page-only example.

## Practice mistakes

Wishlist selections are a simple page-only example and are not saved between visits.

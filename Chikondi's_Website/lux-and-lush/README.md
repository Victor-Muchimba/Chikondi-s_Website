# Lux & Lush

A premium beauty and jewelry storefront: makeup, skincare, fragrance, jewelry and
bridal edits. Plain HTML, CSS and JavaScript. No framework, no build step, no
database. Customers fill a bag and **send their order on WhatsApp**.

Palette: ivory and white, soft peach, beige and gold. Type: Bodoni Moda (headings)
and Jost (body), loaded from Google Fonts.

## What works

- Homepage: hero, collections, bestsellers, gift-set feature, shop-the-look sets, new arrivals, beauty notes
- Shop: category, collection and price filters, sorting, search (`?q=`), shareable filter links
- Product pages: shade picker, quantity, wishlist, WhatsApp enquiry, related products, sticky mobile add-to-bag
- Search panel on every page (press `/`), with live results
- Bag drawer and bag page: quantities, remove, subtotal, free-delivery progress, saved between visits
- Wishlist: saved on the device, add all to bag, share on WhatsApp
- Checkout: validated details, Zambian phone numbers, order summary, formatted WhatsApp order message
- About, Collections, Contact (with FAQ), Delivery/Returns/Privacy/Terms drafts, 404 page
- SEO basics: titles, descriptions, Open Graph, canonical links, structured data, sitemap, robots.txt
- Accessibility: skip link, keyboard and screen-reader friendly menus, focus handling, reduced motion

## What is deliberately NOT built

- **No payments.** Nothing is charged on the site. The checkout only records a payment *preference*;
  the shop confirms the total and how to pay on WhatsApp. To take card or mobile-money payments
  online you need a payment provider with a hosted checkout and a small server. Check that the
  provider supports Zambia first.
- **No database or accounts.** Orders reach you only when the customer presses Send in WhatsApp.
  The bag and wishlist live in the customer's own browser.
- **No stock tracking.** Mark a product `inStock: false` in `js/products.js` to show it as sold out.
- **Newsletter** does nothing until you set `newsletterEndpoint` in `js/config.js` (for example a
  form service). Until then, the sign-up form sends people to WhatsApp instead.

## Launch checklist

1. **Settings.** Open `js/config.js`. Add your WhatsApp number (`260977123456`, digits only), phone,
   email, address, hours, and social links. Anything left empty shows "coming soon" instead of a broken link.
   Until the WhatsApp number is set, the site runs in demo mode: WhatsApp opens with the order ready
   and the sender chooses who to send it to.
2. **Products.** Open `js/products.js`. Four products use photos (lipstick, necklace, earrings, perfume).
   The other 20 are **demo products** drawn with built-in artwork, so replace their names, prices and
   descriptions with your real stock. To use a photo, add
   `image: { src: 'images/Products/your-photo.jpg', w: 1200, h: 1500 }` to the product
   (4:5 portrait works best) and the artwork is replaced automatically. Keep file name letter-case exact,
   because web hosts are case-sensitive.
3. **Photos.** The hero, collection and product photos were supplied as placeholders. The perfume photo
   shows another brand's name ("ENVY Charm"), so replace it with your own product photo before launch.
4. **Wording to review.** The About page, the delivery/returns/privacy/terms text, the free-delivery
   offer (K500), the payment options and the delivery towns are drafts or placeholders. Edit them to match
   how the business really works. The policies are not legal advice.
5. **Domain.** After you choose your address, replace `luxandlush.example` everywhere (page links for
   search engines, `robots.txt`, `sitemap.xml`) and set `siteUrl` in `js/config.js`:

   ```bash
   grep -rl "luxandlush.example" . | xargs sed -i 's#luxandlush.example#yourdomain.com#g'
   ```
6. **Deploy.** Upload the folder to any static host. GitHub Pages (Settings, Pages, branch `main`, root),
   Netlify and Cloudflare Pages all work as is. Use a custom domain for the cleanest result: the 404 page
   links to the site root.

## Run it on your computer

```bash
python3 -m http.server 8000      # then open http://localhost:8000
```

Or use the VS Code "Live Server" extension.

## Where things live

```
index.html            homepage
pages/                shop, product, cart, checkout, wishlist, collections, about, contact, policies
css/base.css          colours, fonts, spacing (change the look here), buttons, forms
css/components.css    header, menus, search, bag drawer, footer
css/commerce.css      product cards, shop filters, product page, bag page, checkout
css/pages.css         homepage sections and content pages
js/config.js          YOUR SETTINGS (WhatsApp, contact, social, delivery)
js/products.js        YOUR PRODUCTS, categories, collections and looks
js/store.js           bag, wishlist and search logic
js/layout.js          header, footer, menus and drawers (edit the navigation lists here)
js/ui.js              product cards, toasts, shared helpers
js/home.js shop.js product.js bag.js checkout.js content.js    page scripts
js/art*.js            built-in product artwork used until a product has a photo
images/               photos, favicon, share image (og-cover.jpg)
```

Navigation is edited once, in `js/layout.js` (the `NAV` and `SHOP_LINKS` lists). Fonts and
colours are variables at the top of `css/base.css`.

## Checked

Every page was tested in a headless Chromium browser at desktop and phone widths: no console errors,
no sideways scrolling, search, filters, sorting, bag quantities and removal, wishlist, validation,
the WhatsApp order text, persistence after reload, keyboard focus in menus and drawers.
The Google Fonts could not be loaded in the test environment, so check the final typography once online.

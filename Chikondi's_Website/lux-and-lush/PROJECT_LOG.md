# LUX & LUSH - Project Log

## Week 1

### Day 1
- Created GitHub repository
- Installed Git
- Connected VS Code to GitHub
- Organized project folders
- Created HTML, CSS and JavaScript files
- Made first commit
- Published repository to GitHub

### Brand Decisions
- Temporary Name: Chikondi Beauty
- Target Audience:
  - Young women
  - Brides
  - Luxury shoppers
- Style:
  - Modern luxury
  - Sephora-inspired
- Color Palette:
  - White
  - Soft Peach
  - Gold
  - Beige

### Website build (with Claude)
- Kept the plain HTML, CSS and JavaScript stack. No framework, no build step.
- Corrected the brand name to **Lux & Lush** (it said "Lux & Lash" on the old homepage and in this log's title).
- Kept the original wording and products: hero line "Beauty that speaks elegance.", Makeup / Jewelry / Bridal collections,
  and the Luxury Lipstick, Gold Necklace, Diamond Earrings and Luxury Perfume prices.
- Removed claims the site could not back up: "Secure Payments" and the five-star ratings.
- Fixed image paths that would break on a live server (folder and file names are case-sensitive: `Hero.jpg`, `Products/`).
- Replaced the empty or copied pages: `about.html` and `contact.html` were empty, and `account.html` was a copy of the product page
  (there are no accounts, so it was replaced by `wishlist.html`).
- Built: new design system, shared header and footer, search, shop filters and sorting, product pages with shades, bag drawer and
  bag page, wishlist, WhatsApp checkout, Collections, About, Contact with FAQ, policy drafts, 404, favicon, sitemap and robots.txt.
- Added 20 demo products drawn with built-in artwork so the shop feels full. **Replace them with real stock.**
- Tested in a headless browser (desktop and phone): 58 automated checks passing, no console errors, no sideways scrolling.

### Still to do (needs the owner)
- [ ] Add the WhatsApp number, phone, email, address, hours and social links in `js/config.js`
- [ ] Replace demo products and photos in `js/products.js` and `images/`
- [ ] Replace the perfume photo (it shows another brand's name)
- [ ] Review the About page and delivery, returns, privacy and terms text; confirm the free-delivery offer and payment options
- [ ] Choose a domain, then replace `luxandlush.example` and set `siteUrl` (see README.md)
- [ ] Deploy (GitHub Pages or Netlify) and check the fonts and pages once online
- [ ] Later: online payments and order history need a payment provider and a small server

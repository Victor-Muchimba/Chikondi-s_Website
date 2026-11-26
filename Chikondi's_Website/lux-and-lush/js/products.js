/* ==========================================================================
   LUX & LUSH — PRODUCT CATALOG
   Replace these with the real products. One object per product.

   Required:  id (unique, lowercase, dashes)  name  category  price (ZMW)
   Optional:  compareAt (old price)   badge   bestseller:true   new:true
              collections:[...]   tags:[...]   short   description   bullets:[...]
              size   options:{label, values:[{id,label,swatch}]}   inStock:false

   Picture: use EITHER
     image: { src:'images/Products/name.jpg', w:<px>, h:<px>, pos:'50% 50%' }
            (src is relative to the site root; keep the folder/file letter-case exact.
             pos is where the photo is anchored when the frame crops it: 'x% y%')
     art:   { type, bg, ... }   built-in illustration used until a photo exists.
   ========================================================================== */

window.LL_CATEGORIES = [
  { id: 'makeup',     name: 'Makeup',            blurb: 'Colour, complexion and glow.' },
  { id: 'skincare',   name: 'Skincare',          blurb: 'Daily rituals for radiant skin.' },
  { id: 'fragrance',  name: 'Fragrance',         blurb: 'Signature scents.' },
  { id: 'jewelry',    name: 'Jewelry',           blurb: 'Timeless pieces that shine.' },
  { id: 'essentials', name: 'Beauty essentials', blurb: 'Tools and accessories.' }
];

window.LL_COLLECTIONS = [
  { id: 'bridal',   name: 'Bridal',        blurb: 'Perfect moments deserve elegance.' },
  { id: 'gifting',  name: 'Gifting',       blurb: 'Thoughtful presents, beautifully chosen.' },
  { id: 'everyday', name: 'Everyday glow', blurb: 'Easy favourites for every morning.' },
  { id: 'evening',  name: 'Evening glam',  blurb: 'For nights that deserve sparkle.' }
];

/* Homepage collection tiles (photos live in images/collections/). */
window.LL_TILES = [
  { name: 'Bridal',  blurb: 'Perfect moments deserve elegance',  image: 'images/collections/Bridal.jpg',  w: 452, h: 678, pos: '50% 18%', href: 'pages/shop.html?collection=bridal' },
  { name: 'Makeup',  blurb: 'Enhance your natural beauty',       image: 'images/collections/makeup.jpg',  w: 678, h: 452, pos: '55% 50%', href: 'pages/shop.html?category=makeup' },
  { name: 'Jewelry', blurb: 'Timeless pieces that shine',        image: 'images/collections/jewelry.jpg', w: 480, h: 638, pos: '50% 60%', href: 'pages/shop.html?category=jewelry' }
];

/* "Shop the look" sets on the homepage. Use products without shade choices. */
window.LL_LOOKS = [
  { id: 'morning-ritual', name: 'The morning ritual', blurb: 'Cleanse, treat, hydrate, protect.', bg: 'cream',
    items: ['silk-cleansing-gel', 'radiance-face-serum', 'cloud-cream-moisturiser', 'daily-sheer-sunscreen'] },
  { id: 'bridal-glow', name: 'The bridal glow', blurb: 'Soft, luminous and photo-ready.', bg: 'blush',
    items: ['rose-water-face-mist', 'lengthening-mascara', 'pearl-drop-earrings', 'rose-oud-eau-de-parfum'] },
  { id: 'golden-evening', name: 'The golden evening', blurb: 'Warm shimmer for after dark.', bg: 'peach',
    items: ['golden-hour-eyeshadow-palette', 'lengthening-mascara', 'gold-hoop-earrings', 'vanilla-musk-eau-de-parfum'] }
];

window.LL_PRODUCTS = [
  /* ---------------------------- Your photo products ---------------------------- */
  {
    id: 'luxury-lipstick', name: 'Luxury Lipstick', category: 'makeup', price: 350,
    bestseller: true, collections: ['bridal', 'gifting', 'evening'], tags: ['lipstick', 'lips', 'matte', 'gold'],
    short: 'Rich matte colour in a gold-tone case.',
    description: 'Experience luxury with our premium matte lipstick. Designed for long-lasting elegance and everyday confidence.',
    bullets: ['Comfortable matte finish', 'Gold-tone case', 'Four wearable shades'], size: '3.5 g',
    options: { label: 'Shade', values: [
      { id: 'rose',       label: 'Rose',       swatch: '#D4636D' },
      { id: 'coral',      label: 'Coral',      swatch: '#E57E68' },
      { id: 'nude-peach', label: 'Nude peach', swatch: '#DDA085' },
      { id: 'rosewood',   label: 'Rosewood',   swatch: '#A5524F' }
    ] },
    image: { src: 'images/Products/Lipstick.jpg', w: 678, h: 452, pos: '46% 50%' }
  },
  {
    id: 'gold-necklace', name: 'Gold Necklace', category: 'jewelry', price: 850,
    bestseller: true, collections: ['bridal', 'gifting'], tags: ['necklace', 'gold', 'chain', 'layered'],
    short: 'A timeless necklace in a warm gold finish.',
    description: 'A timeless necklace in a warm gold finish. Wear it alone for a quiet shine, or layer it with pearls and chains.',
    bullets: ['Warm gold finish', 'Made for layering', 'Arrives gift-ready'],
    image: { src: 'images/Products/Necklace.jpg', w: 447, h: 447, pos: '50% 60%' }
  },
  {
    id: 'diamond-earrings', name: 'Diamond Earrings', category: 'jewelry', price: 250,
    bestseller: true, collections: ['bridal', 'gifting', 'evening'], tags: ['earrings', 'sparkle', 'studs', 'drop'],
    short: 'Delicate sparkle from day to night.',
    description: 'Delicate earrings with a bright sparkle, made to be worn from morning meetings to evening celebrations.',
    bullets: ['Lightweight and comfortable', 'Day-to-night styling', 'Arrives gift-ready'],
    image: { src: 'images/Products/earrings.jpg', w: 447, h: 447, pos: '44% 50%' }
  },
  {
    id: 'luxury-perfume', name: 'Luxury Perfume', category: 'fragrance', price: 950,
    bestseller: true, collections: ['gifting', 'evening'], tags: ['perfume', 'eau de parfum', 'scent', 'fluted'],
    short: 'A warm, golden eau de parfum.',
    description: 'A warm, softly floral eau de parfum in a fluted glass bottle. A signature scent for evenings and special occasions.',
    bullets: ['Eau de parfum', 'Fluted glass bottle', 'A lovely gift'],
    image: { src: 'images/Products/perfume-cropped.jpg', w: 289, h: 447, pos: '50% 38%' }
  },

  /* --------------------------------- Makeup ------------------------------------ */
  {
    id: 'skin-glow-foundation', name: 'Skin-Glow Foundation', category: 'makeup', price: 420,
    new: true, collections: ['bridal', 'everyday'], tags: ['foundation', 'base', 'complexion', 'glow'],
    short: 'Light, skin-like coverage with a soft glow.',
    description: 'A lightweight liquid foundation that blends easily for a natural, luminous finish. Choose the shade closest to your skin tone, and message us if you would like help matching.',
    bullets: ['Buildable, skin-like coverage', 'Soft luminous finish', 'Eight shades, light to deep'], size: '30 ml',
    options: { label: 'Shade', values: [
      { id: 'porcelain', label: 'Porcelain',  swatch: '#F3D9C4' },
      { id: 'ivory',     label: 'Ivory',      swatch: '#EBC9A8' },
      { id: 'sand',      label: 'Sand',       swatch: '#DDB188' },
      { id: 'honey',     label: 'Honey',      swatch: '#C99668' },
      { id: 'caramel',   label: 'Caramel',    swatch: '#B07A4F' },
      { id: 'mocha',     label: 'Mocha',      swatch: '#8D5B3A' },
      { id: 'espresso',  label: 'Espresso',   swatch: '#6B4128' },
      { id: 'ebony',     label: 'Deep ebony', swatch: '#4E2E1D' }
    ] },
    art: { type: 'pump', bg: 'sand', color: '#D5A67E' }
  },
  {
    id: 'petal-blush-compact', name: 'Petal Blush Compact', category: 'makeup', price: 240,
    new: true, collections: ['bridal', 'everyday'], tags: ['blush', 'cheeks', 'compact', 'powder'],
    short: 'A soft, buildable flush in a mirrored compact.',
    description: 'A silky pressed blush that melts into skin for a soft, healthy flush. The mirrored compact slips easily into any bag.',
    bullets: ['Silky pressed powder', 'Built-in mirror', 'Four flattering shades'], size: '6 g',
    options: { label: 'Shade', values: [
      { id: 'peony',      label: 'Peony',      swatch: '#E58C96' },
      { id: 'peach',      label: 'Soft peach', swatch: '#F0A98A' },
      { id: 'rosewood',   label: 'Rosewood',   swatch: '#B96B6B' },
      { id: 'terracotta', label: 'Terracotta', swatch: '#C97B5C' }
    ] },
    art: { type: 'compact', bg: 'blush', color: '#E58C96' }
  },
  {
    id: 'golden-hour-eyeshadow-palette', name: 'Golden Hour Eyeshadow Palette', category: 'makeup', price: 380,
    new: true, collections: ['evening'], tags: ['eyeshadow', 'eyes', 'palette', 'shimmer', 'neutral'],
    short: 'Twelve warm neutrals, matte to shimmer.',
    description: 'Twelve warm, wearable shades in matte and shimmer finishes, from soft day neutrals to deep evening bronzes.',
    bullets: ['12 shades', 'Matte and shimmer finishes', 'Mirror and gold-tone case'], size: '12 x 1.2 g',
    art: { type: 'palette', bg: 'peach', colors: ['#F3DCC6', '#E7C3A0', '#D6A279', '#C08357', '#9C5E3F', '#6E3F2B', '#F0D2C2', '#E2AE98', '#CE8C79', '#E6C27A', '#C79A47', '#8B5A3C'] }
  },
  {
    id: 'lengthening-mascara', name: 'Lengthening Mascara', category: 'makeup', price: 195,
    collections: ['bridal', 'evening'], tags: ['mascara', 'lashes', 'eyes', 'black'],
    short: 'Defined, separated lashes with a deep black finish.',
    description: 'A classic black mascara with a curved brush that lifts and separates lashes from root to tip.',
    bullets: ['Curved brush', 'Deep black pigment', 'Easy to remove with micellar water'], size: '9 ml',
    art: { type: 'mascara', bg: 'cream' }
  },
  {
    id: 'glass-lip-oil', name: 'Glass Lip Oil', category: 'makeup', price: 175,
    collections: ['everyday'], tags: ['lip oil', 'gloss', 'lips', 'shine'],
    short: 'Glossy, cushiony colour that feels like care.',
    description: 'A non-sticky lip oil with a mirror shine and a sheer wash of colour. Wear it alone or over lipstick.',
    bullets: ['Mirror shine, non-sticky feel', 'Sheer colour', 'Doe-foot applicator'], size: '5 ml',
    options: { label: 'Shade', values: [
      { id: 'clear',  label: 'Clear',        swatch: '#F6E3D6' },
      { id: 'nectar', label: 'Peach nectar', swatch: '#F2A68C' },
      { id: 'rose',   label: 'Rose',         swatch: '#E27C86' }
    ] },
    art: { type: 'gloss', bg: 'peach', color: '#F1A58F' }
  },
  {
    id: 'bridal-glow-gift-set', name: 'Bridal Glow Gift Set', category: 'makeup', price: 1150,
    compareAt: 1350, badge: 'Gift set', collections: ['bridal', 'gifting'], tags: ['gift', 'set', 'bridal', 'box'],
    short: 'A ribboned box of bridal-day favourites.',
    description: 'A ribboned gift box of bridal-day favourites, ready to give or to keep for yourself. Message us to personalise the contents.',
    bullets: ['Presented in a ribboned gift box', 'Contents can be personalised', 'A lovely engagement or bridal-shower gift'],
    art: { type: 'giftbox', bg: 'ivory' }
  },

  /* -------------------------------- Skincare ----------------------------------- */
  {
    id: 'radiance-face-serum', name: 'Radiance Face Serum', category: 'skincare', price: 420,
    new: true, collections: ['everyday', 'gifting'], tags: ['serum', 'glow', 'dropper', 'face'],
    short: 'A lightweight serum for a fresh, bright look.',
    description: 'A lightweight, fast-absorbing face serum in a dropper bottle. Use after cleansing and before moisturiser.',
    bullets: ['Fast-absorbing texture', 'Dropper for easy dosing', 'Layers well under makeup'], size: '30 ml',
    art: { type: 'dropper', bg: 'cream', color: '#E9B96E' }
  },
  {
    id: 'cloud-cream-moisturiser', name: 'Cloud Cream Moisturiser', category: 'skincare', price: 360,
    collections: ['everyday'], tags: ['moisturiser', 'moisturizer', 'cream', 'hydrating', 'jar'],
    short: 'Cushiony daily hydration in a gold-lidded jar.',
    description: 'A soft, whipped moisturiser that sinks in quickly and leaves skin comfortable and smooth all day.',
    bullets: ['Whipped, non-greasy texture', 'Suits daily use', 'Gold-lidded glass jar'], size: '50 ml',
    art: { type: 'jar', bg: 'ivory' }
  },
  {
    id: 'silk-cleansing-gel', name: 'Silk Cleansing Gel', category: 'skincare', price: 185,
    collections: ['everyday'], tags: ['cleanser', 'cleansing', 'wash', 'face'],
    short: 'A gentle gel cleanser for morning and night.',
    description: 'A soft-lathering gel cleanser that lifts away the day and leaves skin feeling fresh, not tight.',
    bullets: ['Gentle lather', 'Morning and night', 'Rinses clean'], size: '150 ml',
    art: { type: 'tube', bg: 'peach', color: '#F6E6D4', accent: '#C99B5B' }
  },
  {
    id: 'rose-water-face-mist', name: 'Rose Water Face Mist', category: 'skincare', price: 175,
    collections: ['bridal', 'everyday'], tags: ['mist', 'rose', 'toner', 'spray', 'refresh'],
    short: 'A fine, refreshing mist for any time of day.',
    description: 'A fine rose-scented mist to refresh skin over or under makeup, or whenever you need a little lift.',
    bullets: ['Fine, even mist', 'Lightly rose scented', 'Handbag-friendly size'], size: '100 ml',
    art: { type: 'mist', bg: 'blush', color: '#F2C3BF' }
  },
  {
    id: 'daily-sheer-sunscreen', name: 'Daily Sheer Sunscreen', category: 'skincare', price: 295,
    collections: ['everyday'], tags: ['sunscreen', 'spf', 'sun', 'daily', 'face'],
    short: 'A sheer daily sunscreen that sits well under makeup.',
    description: 'A lightweight daily face sunscreen with a sheer finish that layers neatly under makeup. Follow the directions on the pack.',
    bullets: ['Sheer, comfortable finish', 'Sits well under makeup', 'Daily face sunscreen'], size: '50 ml',
    art: { type: 'tube', bg: 'cream', color: '#FBE9BC', accent: '#B8924E' }
  },

  /* -------------------------------- Fragrance ---------------------------------- */
  {
    id: 'rose-oud-eau-de-parfum', name: 'Rose & Oud Eau de Parfum', category: 'fragrance', price: 980,
    new: true, collections: ['bridal', 'gifting', 'evening'], tags: ['perfume', 'rose', 'oud', 'eau de parfum', 'scent'],
    short: 'Deep rose with a warm, woody base.',
    description: 'A rich, romantic fragrance built around deep rose and a warm, woody base. Presented in a gift-ready box.',
    bullets: ['Eau de parfum', 'Rose, warm woods', 'Gift-ready box'], size: '50 ml',
    art: { type: 'perfume', shape: 'rect', bg: 'blush', color: '#E1A09B' }
  },
  {
    id: 'vanilla-musk-eau-de-parfum', name: 'Vanilla Musk Eau de Parfum', category: 'fragrance', price: 890,
    collections: ['gifting', 'evening'], tags: ['perfume', 'vanilla', 'musk', 'eau de parfum', 'scent'],
    short: 'Creamy vanilla over soft, clean musk.',
    description: 'A comforting, creamy vanilla resting on soft musk. Easy to wear, hard to forget.',
    bullets: ['Eau de parfum', 'Vanilla, soft musk', 'Round glass bottle'], size: '50 ml',
    art: { type: 'perfume', shape: 'round', bg: 'sand', color: '#EFD08F' }
  },
  {
    id: 'fresh-fig-body-mist', name: 'Fresh Fig Body Mist', category: 'fragrance', price: 280,
    collections: ['everyday', 'gifting'], tags: ['body mist', 'fig', 'spray', 'scent', 'light'],
    short: 'A light, green-fruity mist for everyday.',
    description: 'A light body mist with a green, fruity freshness. Spritz generously after your shower.',
    bullets: ['Light, fresh scent', 'Generous size', 'Layers with perfume'], size: '150 ml',
    art: { type: 'mist', bg: 'sand', color: '#C9C79F', wide: true }
  },

  /* --------------------------------- Jewelry ----------------------------------- */
  {
    id: 'pearl-drop-earrings', name: 'Pearl Drop Earrings', category: 'jewelry', price: 180,
    new: true, collections: ['bridal', 'gifting'], tags: ['earrings', 'pearl', 'drop', 'bridal'],
    short: 'Classic pearl drops with a gold-tone finish.',
    description: 'Classic pearl drop earrings with a gold-tone finish. Soft enough for every day, special enough for the big day.',
    bullets: ['Pearl-style drops', 'Gold-tone finish', 'Lightweight'],
    art: { type: 'pearls', bg: 'ivory' }
  },
  {
    id: 'gold-hoop-earrings', name: 'Gold Hoop Earrings', category: 'jewelry', price: 220,
    collections: ['evening', 'gifting'], tags: ['earrings', 'hoops', 'gold'],
    short: 'Polished hoops with a warm gold finish.',
    description: 'Polished hoop earrings with a warm gold finish. A wardrobe staple that goes with everything.',
    bullets: ['Polished gold-tone finish', 'Lightweight', 'Easy everyday size'],
    art: { type: 'hoops', bg: 'peach' }
  },

  /* ----------------------------- Beauty essentials ----------------------------- */
  {
    id: 'pro-blending-brush-set', name: 'Pro Blending Brush Set', category: 'essentials', price: 450,
    collections: ['gifting', 'everyday'], tags: ['brushes', 'brush set', 'tools', 'blending'],
    short: 'Soft brushes for face and eyes.',
    description: 'A set of soft, densely packed brushes for foundation, blush, powder and eyes. Comes with a stand-up holder.',
    bullets: ['Soft synthetic bristles', 'Face and eye brushes', 'Stand-up holder'],
    art: { type: 'brushes', bg: 'cream' }
  },
  {
    id: 'blending-sponge-duo', name: 'Blending Sponge Duo', category: 'essentials', price: 120,
    collections: ['everyday'], tags: ['sponge', 'blender', 'tools', 'foundation'],
    short: 'Two soft sponges for a smooth base.',
    description: 'Two bouncy blending sponges for foundation, concealer and cream products. Dampen before use.',
    bullets: ['Set of two', 'Bouncy, soft texture', 'Dampen before use'],
    art: { type: 'sponge', bg: 'blush' }
  },
  {
    id: 'gold-handheld-mirror', name: 'Gold Handheld Mirror', category: 'essentials', price: 185,
    collections: ['gifting', 'bridal'], tags: ['mirror', 'handheld', 'gold', 'accessory'],
    short: 'A pretty handheld mirror with a gold-tone frame.',
    description: 'A handheld mirror with a gold-tone frame. Beautiful on a dressing table and handy for touch-ups.',
    bullets: ['Gold-tone frame', 'Comfortable handle', 'Lovely dressing-table piece'],
    art: { type: 'mirror', bg: 'sand' }
  },
  {
    id: 'satin-makeup-pouch', name: 'Satin Makeup Pouch', category: 'essentials', price: 210,
    collections: ['gifting', 'everyday'], tags: ['pouch', 'bag', 'makeup bag', 'travel', 'satin'],
    short: 'A soft satin pouch with a gold zip.',
    description: 'A soft satin makeup pouch with a gold-tone zip and a roomy lined interior, made for handbags and travel.',
    bullets: ['Satin finish', 'Gold-tone zip', 'Roomy lined interior'],
    art: { type: 'pouch', bg: 'peach' }
  }
];

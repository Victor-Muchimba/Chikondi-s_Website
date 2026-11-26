/* ==========================================================================
   LUX & LUSH — SITE SETTINGS
   The only file you need to edit to change contact details, the WhatsApp
   number, delivery rules and social links. Anything left empty ('') shows a
   clear "coming soon" placeholder on the site instead of a broken link.
   ========================================================================== */
window.LL_CONFIG = {
  brand: {
    name: 'Lux & Lush',
    tagline: 'Luxury beauty and jewelry'
  },

  currency: { code: 'ZMW', symbol: 'K' },

  /* WhatsApp number that receives orders and enquiries.
     International format, digits only: no "+", no spaces. Zambia = 260.
     Example: '260977123456'
     While this is empty the site still works: WhatsApp opens with the order
     text ready and the customer picks who to send it to (demo mode). */
  whatsappNumber: '',

  /* Contact details shown in the footer and on the Contact page. */
  contact: {
    phone: '',     // e.g. '+260 97 123 4567'
    email: '',     // e.g. 'hello@yourdomain.com'
    address: '',   // e.g. 'Shop 12, Example Mall, Lusaka'
    hours: ''      // e.g. 'Mon to Sat, 09:00 to 17:00'
  },

  /* Full links to her pages, e.g. 'https://instagram.com/luxandlush'. */
  social: {
    instagram: '',
    facebook: '',
    tiktok: ''
  },

  /* Announcement bar at the top of every page. Set '' to hide it. */
  announcement: 'Free delivery on orders above K500. Order in minutes on WhatsApp.',

  /* Orders at or above this amount (ZMW) show "Free delivery".
     Set to null to turn the offer off. */
  freeDeliveryThreshold: 500,

  /* Most of one item a customer can add in a single line. */
  maxQtyPerLine: 10,

  /* Optional: a form endpoint (e.g. Formspree) that accepts a POST with an
     "email" field. While empty, newsletter sign-up points people to WhatsApp
     instead of pretending to subscribe them. */
  newsletterEndpoint: '',

  /* Your live website address once deployed, no trailing slash.
     e.g. 'https://www.luxandlush.com'. Used for share links. */
  siteUrl: '',

  /* Towns offered at checkout. */
  deliveryTowns: [
    'Lusaka', 'Kitwe', 'Ndola', 'Kabwe', 'Livingstone', 'Chingola',
    'Mufulira', 'Luanshya', 'Kasama', 'Chipata', 'Solwezi', 'Choma', 'Mongu'
  ],

  /* Payment options the customer can PREFER. No payment is taken on the site:
     she confirms the total and how to pay with the customer on WhatsApp.
     Remove any option you do not offer. */
  paymentMethods: [
    { id: 'mobile-money', label: 'Mobile money', hint: 'MTN, Airtel or Zamtel. We send you the number to pay.' },
    { id: 'bank-transfer', label: 'Bank transfer', hint: 'We share our bank details on WhatsApp.' },
    { id: 'cash', label: 'Cash on delivery or pick-up', hint: 'Pay when you receive or collect your order.' }
  ]
};

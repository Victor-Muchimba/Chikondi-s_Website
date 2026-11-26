/* ==========================================================================
   LUX & LUSH — UI HELPERS
   Icons, product cards, toasts, WhatsApp links and the click handlers that
   every page shares (add to bag, save to wishlist).
   ========================================================================== */
(function (LL) {
  'use strict';

  var CFG = LL.cfg;
  var root = LL.root = document.documentElement.getAttribute('data-root') || '';
  var UI = LL.ui = {};

  UI.url = function (path) { return root + path; };
  UI.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var esc = UI.esc;

  /* ---- icons (inline SVG, drawn with currentColor) ---------------------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    heart: '<path d="M12 20.8s-7.6-4.4-9.4-9.5C1.4 7.7 3.6 4.6 6.9 4.6c2 0 3.5 1 5.1 3 1.6-2 3.1-3 5.1-3 3.3 0 5.5 3.1 4.3 6.7-1.8 5.1-9.4 9.5-9.4 9.5Z"/>',
    bag: '<path d="M5.4 8.2h13.2l-1.1 12H6.5z"/><path d="M9 8.2V6.6a3 3 0 0 1 6 0v1.6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.2M12 7.9v.1"/>',
    filter: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    phone: '<path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7L15 13l4 1.5V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4 7 8 6 8-6"/>',
    pin: '<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5v-2a1.5 1.5 0 0 0-1.5-1.5H6.5A1.5 1.5 0 0 0 5 6.5V14a1.5 1.5 0 0 0 1.5 1.5h2"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
    facebook: '<path d="M13.6 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4A20 20 0 0 0 14.4 4c-2.3 0-3.9 1.4-3.9 4v2.4H7.9v3h2.6V21Z"/>',
    tiktok: '<path d="M14.2 3.5v10.8a3.4 3.4 0 1 1-3.4-3.4m3.4-7.4c.3 2.4 1.9 4 4.4 4.3"/>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3.1.8.83-3-.2-.32A8.1 8.1 0 0 1 12.04 3.8Zm-3 3.9c-.2 0-.5.07-.77.37-.26.3-1 1-1 2.4s1.04 2.8 1.18 3c.15.2 2 3.2 4.9 4.3 2.4.95 2.9.76 3.4.7.52-.05 1.7-.7 1.9-1.4.24-.7.24-1.3.17-1.4-.07-.13-.26-.2-.55-.35-.3-.14-1.7-.84-2-.94-.26-.1-.46-.14-.65.14-.2.3-.74.94-.9 1.13-.17.2-.33.22-.62.07-.3-.14-1.2-.44-2.3-1.4-.85-.76-1.4-1.7-1.6-2-.17-.3 0-.45.13-.6.13-.13.3-.34.43-.5.14-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.14-.64-1.56-.9-2.13-.22-.5-.45-.5-.65-.5Z"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18v3.2H3zM12 9v11M12 9c-2.3 0-4-1-4-2.5S9.7 4 12 7c2.3-3 4-1.5 4 0S14.3 9 12 9Z"/>'
  };
  UI.icon = function (name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  };

  /* The Lux & Lush arch with a small sparkle. */
  UI.mark = function (cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 22 28" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false">' +
      '<path d="M1.2 27V11.2a9.8 9.8 0 0 1 19.6 0V27Z"/>' +
      '<path d="M11 8.4c.5 2.7 1.4 3.6 4.1 4.1-2.7.5-3.6 1.4-4.1 4.1-.5-2.7-1.4-3.6-4.1-4.1 2.7-.5 3.6-1.4 4.1-4.1Z" fill="currentColor" stroke="none"/></svg>';
  };

  /* ---- price and media -------------------------------------------------- */
  UI.price = function (p) {
    var html = '<span class="price-now">' + LL.money(p.price) + '</span>';
    if (LL.onSale(p)) {
      html += '<s class="price-was"><span class="visually-hidden">Was </span>' + LL.money(p.compareAt) + '</s>' +
              '<span class="price-save">Save ' + LL.money(p.compareAt - p.price) + '</span>';
    }
    return '<p class="price">' + html + '</p>';
  };

  /* Picture for a product: your photo if it has one, otherwise the built-in artwork. */
  UI.media = function (p, o) {
    o = o || {};
    var alt = o.alt == null ? '' : o.alt;
    if (p.image) {
      var im = p.image;
      return '<img src="' + esc(root + im.src) + '" alt="' + esc(alt) + '" width="' + (im.w || 800) + '" height="' + (im.h || 1000) + '"' +
        ' style="object-position:' + esc(im.pos || '50% 50%') + '"' +
        (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
    }
    return LL.art ? LL.art.forProduct(p, { label: alt || null }) : '';
  };
  UI.frame = function (p, o) { return '<span class="pmedia">' + UI.media(p, o) + '</span>'; };

  UI.productUrl = function (p, optId) {
    return root + 'pages/product.html?id=' + encodeURIComponent(p.id) + (optId ? '&opt=' + encodeURIComponent(optId) : '');
  };

  /* ---- product card ------------------------------------------------------ */
  function badgeFor(p) {
    if (p.badge) return { t: p.badge, cls: '' };
    if (LL.onSale(p)) return { t: 'Offer', cls: 'badge--sale' };
    if (p.new) return { t: 'New', cls: '' };
    if (p.bestseller) return { t: 'Bestseller', cls: '' };
    return null;
  }
  UI.card = function (p, o) {
    o = o || {};
    var needs = LL.needsOption(p), saved = LL.wish.has(p.id), b = badgeFor(p), url = UI.productUrl(p);
    var sw = '';
    if (needs) {
      var vals = p.options.values, dots = vals.slice(0, 5).map(function (v) {
        return '<i style="background:' + esc(v.swatch || '#ddd') + '"></i>';
      }).join('');
      sw = '<div class="swatches">' + dots + (vals.length > 5 ? '<span>+' + (vals.length - 5) + '</span>' : '') +
           '<span class="visually-hidden">' + vals.length + ' ' + esc((p.options.label || 'option').toLowerCase()) + 's available</span></div>';
    }
    var action = !LL.isAvailable(p)
      ? '<span class="btn btn--sm" aria-disabled="true">Sold out</span>'
      : needs
        ? '<a class="btn btn--sm" href="' + esc(url) + '" aria-label="Choose ' + esc((p.options.label || 'option').toLowerCase()) + ' for ' + esc(p.name) + '">Choose ' + esc((p.options.label || 'option').toLowerCase()) + '</a>'
        : '<button class="btn btn--sm" type="button" data-add="' + esc(p.id) + '" aria-label="Add ' + esc(p.name) + ' to bag">Add to bag</button>';
    return '<article class="pcard" data-id="' + esc(p.id) + '">' +
      '<div class="pcard-frame">' +
        UI.frame(p) +
        (b ? '<div class="pcard-badges"><span class="badge ' + b.cls + '">' + esc(b.t) + '</span></div>' : '') +
        '<button class="wish-btn" type="button" data-wish="' + esc(p.id) + '" aria-pressed="' + saved + '" aria-label="Save ' + esc(p.name) + ' to wishlist">' + UI.icon('heart') + '</button>' +
      '</div>' +
      '<div class="pcard-body">' +
        '<p class="pcard-cat">' + esc(LL.categoryName(p.category)) + '</p>' +
        '<h3 class="pcard-name"><a href="' + esc(url) + '">' + esc(p.name) + '</a></h3>' +
        UI.price(p) + sw +
      '</div>' +
      '<div class="pcard-actions">' + action + '</div>' +
    '</article>';
  };
  UI.cards = function (list, o) { return list.map(function (p) { return UI.card(p, o); }).join(''); };

  /* ---- messages ----------------------------------------------------------- */
  var live;
  UI.say = function (msg) {
    if (!live) {
      live = document.createElement('div');
      live.className = 'visually-hidden'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
      document.body.appendChild(live);
    }
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 30);
  };

  var toastBox;
  UI.toast = function (msg, action) {
    if (!toastBox) {
      toastBox = document.createElement('div');
      toastBox.className = 'toasts';
      document.body.appendChild(toastBox);
    }
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span>' + esc(msg) + '</span>';
    if (action) {
      var el = document.createElement(action.href ? 'a' : 'button');
      el.textContent = action.label;
      if (action.href) el.href = action.href; else el.type = 'button';
      el.addEventListener('click', function () { if (action.onClick) action.onClick(); dismiss(); });
      t.appendChild(el);
    }
    while (toastBox.children.length > 2) toastBox.removeChild(toastBox.firstChild);
    toastBox.appendChild(t);
    UI.say(msg);
    var timer = setTimeout(dismiss, 4200);
    function dismiss() {
      clearTimeout(timer);
      t.classList.add('is-leaving');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
    }
  };

  /* ---- WhatsApp ------------------------------------------------------------ */
  UI.waNumber = function () {
    var n = String(CFG.whatsappNumber || '').replace(/\D/g, '');
    return n.length >= 8 ? n : '';
  };
  UI.waReady = function () { return !!UI.waNumber(); };
  UI.waUrl = function (text) {
    var n = UI.waNumber();
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text || '');
  };

  /* ---- shared click handling ------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      var id = add.getAttribute('data-add'), p = LL.byId[id];
      var res = LL.cart.add(id, add.getAttribute('data-opt') || '', 1);
      if (!res.ok) {
        if (res.reason === 'option' && p) location.href = UI.productUrl(p);
        return;
      }
      UI.toast(res.capped ? 'Maximum quantity of ' + p.name + ' is in your bag' : p.name + ' added to your bag',
        { label: 'View bag', onClick: function () { if (LL.openBag) LL.openBag(); } });
      return;
    }
    var wish = e.target.closest('[data-wish]');
    if (wish) {
      e.preventDefault();
      var wid = wish.getAttribute('data-wish'), wp = LL.byId[wid];
      var now = LL.wish.toggle(wid);
      wish.classList.remove('is-pop'); void wish.offsetWidth; wish.classList.add('is-pop');
      UI.toast(now ? 'Saved ' + (wp ? wp.name : 'item') + ' to your wishlist' : 'Removed from your wishlist',
        now ? { label: 'View', href: root + 'pages/wishlist.html' } : null);
    }
  });

  function syncWishButtons() {
    var btns = document.querySelectorAll('[data-wish]');
    for (var i = 0; i < btns.length; i++) {
      var on = LL.wish.has(btns[i].getAttribute('data-wish'));
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      var nm = (LL.byId[btns[i].getAttribute('data-wish')] || {}).name || 'item';
      if (btns[i].classList.contains('wish-btn')) btns[i].setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + nm + (on ? ' from wishlist' : ' to wishlist'));
    }
  }
  UI.syncWishButtons = syncWishButtons;
  document.addEventListener('ll:wish', syncWishButtons);

  /* ---- small utilities ------------------------------------------------------ */
  UI.debounce = function (fn, ms) {
    var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms); };
  };
  UI.qs = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  UI.qsa = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  UI.param = function (name) {
    try { return new URLSearchParams(location.search).get(name) || ''; } catch (e) { return ''; }
  };
  UI.setMeta = function (o) {
    function set(sel, attr, val) { var el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); }
    if (o.title) { document.title = o.title; set('meta[property="og:title"]', 'content', o.title); set('meta[name="twitter:title"]', 'content', o.title); }
    if (o.description) { set('meta[name="description"]', 'content', o.description); set('meta[property="og:description"]', 'content', o.description); set('meta[name="twitter:description"]', 'content', o.description); }
    if (o.url) { set('link[rel="canonical"]', 'href', o.url); set('meta[property="og:url"]', 'content', o.url); }
    if (o.image) { set('meta[property="og:image"]', 'content', o.image); set('meta[name="twitter:image"]', 'content', o.image); }
  };
  /* Absolute site address: your live domain from config.js, otherwise whatever address the page is on. */
  UI.siteUrl = function () {
    var u = String(CFG.siteUrl || '').replace(/\/+$/, '');
    if (u) return u;
    return location.protocol === 'file:' ? '' : location.origin + location.pathname.replace(/\/(pages\/)?[^\/]*$/, '');
  };
  UI.addJsonLd = function (obj) {
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  };
})(window.LL = window.LL || {});

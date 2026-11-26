/* ==========================================================================
   LUX & LUSH — SITE SHELL
   Builds the header, footer, mobile menu, search panel and bag drawer on
   every page, so navigation is edited in ONE place (the lists below).
   ========================================================================== */
(function (LL) {
  'use strict';

  var UI = LL.ui, CFG = LL.cfg, esc = UI.esc, icon = UI.icon, root = LL.root;
  var page = document.documentElement.getAttribute('data-page') || '';
  var brandName = (CFG.brand && CFG.brand.name) || 'Lux & Lush';

  /* ---- navigation: edit these lists to change the menus ----------------- */
  var NAV = [
    { label: 'Home', href: 'index.html', page: 'home' },
    { label: 'Shop', href: 'pages/shop.html', page: 'shop' },
    { label: 'Collections', href: 'pages/collections.html', page: 'collections' },
    { label: 'About', href: 'pages/about.html', page: 'about' },
    { label: 'Contact', href: 'pages/contact.html', page: 'contact' }
  ];
  var SHOP_LINKS = LL.categories.map(function (c) { return { label: c.name, href: 'pages/shop.html?category=' + c.id }; })
    .concat([{ label: 'Bridal', href: 'pages/shop.html?collection=bridal' }, { label: 'Gifts', href: 'pages/shop.html?collection=gifting' }]);
  var POPULAR = ['Lipstick', 'Serum', 'Bridal', 'Earrings', 'Perfume', 'Gift set'];

  function wordmark() {
    return UI.mark('brand-mark') + '<span class="brand-word">Lux <span class="brand-amp">&amp;</span> Lush</span>';
  }
  function a(href, text, extra) { return '<a href="' + esc(root + href) + '"' + (extra || '') + '>' + text + '</a>'; }

  /* ---- header ------------------------------------------------------------- */
  function headerHtml() {
    var nav = NAV.map(function (n) {
      return '<li>' + a(n.href, n.label, n.page === page || (n.page === 'shop' && page === 'product') ? ' aria-current="page"' : '') + '</li>';
    }).join('');
    var sub = SHOP_LINKS.map(function (n) { return '<li>' + a(n.href, n.label) + '</li>'; }).join('');
    return '' +
      (CFG.announcement ? '<div class="announce" role="region" aria-label="Announcement"><p>' + esc(CFG.announcement) + '</p></div>' : '') +
      '<header class="site-header" id="site-header"><div class="container header-inner">' +
        '<div class="header-left">' +
          '<button class="icon-btn menu-btn" type="button" data-open="menu" aria-label="Open menu" aria-controls="menu-drawer" aria-expanded="false">' + icon('menu') + '</button>' +
          '<nav class="primary-nav" aria-label="Main"><ul>' + nav + '</ul></nav>' +
        '</div>' +
        '<a class="brand" href="' + esc(root + 'index.html') + '" aria-label="' + esc(brandName) + ', home">' + wordmark() + '</a>' +
        '<div class="header-actions">' +
          '<button class="icon-btn" type="button" data-open="search" aria-label="Search" aria-controls="search-panel" aria-expanded="false">' + icon('search') + '</button>' +
          '<a class="icon-btn" href="' + esc(root + 'pages/wishlist.html') + '" aria-label="Wishlist"' + (page === 'wishlist' ? ' aria-current="page"' : '') + '>' + icon('heart') + '<span class="count-badge" data-wish-count data-empty="true" aria-hidden="true"></span></a>' +
          '<button class="icon-btn" type="button" data-open="bag" aria-label="Open bag" aria-controls="bag-drawer" aria-expanded="false">' + icon('bag') + '<span class="count-badge" data-bag-count data-empty="true" aria-hidden="true"></span></button>' +
        '</div>' +
      '</div></header>' +
      '<nav class="subnav" aria-label="Shop by category"><div class="container"><ul>' + sub + '</ul></div></nav>';
  }

  /* ---- footer ------------------------------------------------------------- */
  function contactLine(label, value, ic, href) {
    if (!value) return '<li class="placeholder">' + label + ': details coming soon</li>';
    return '<li>' + (href ? '<a href="' + esc(href) + '">' + esc(value) + '</a>' : esc(value)) + '</li>';
  }
  function socialHtml() {
    var S = CFG.social || {}, items = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']];
    return '<div class="social">' + items.map(function (it) {
      var url = S[it[0]];
      return url
        ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + it[1] + ' (opens in a new tab)">' + icon(it[0]) + '</a>'
        : '<span class="is-placeholder" role="img" aria-label="' + it[1] + ' link coming soon" title="' + it[1] + ' link coming soon">' + icon(it[0]) + '</span>';
    }).join('') + '</div>';
  }
  function footerHtml() {
    var C = CFG.contact || {}, tel = C.phone ? 'tel:' + String(C.phone).replace(/[^\d+]/g, '') : '';
    var shop = SHOP_LINKS.map(function (n) { return '<li>' + a(n.href, n.label) + '</li>'; }).join('');
    var wa = UI.waReady() ? '<li><a href="' + esc(UI.waUrl('Hello ' + brandName + '!')) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></li>' : '<li class="placeholder">WhatsApp: number coming soon</li>';
    return '' +
      '<footer class="site-footer"><div class="container">' +
        '<div class="footer-top">' +
          '<div class="footer-lead"><h2>Beauty that speaks elegance.</h2><p>New arrivals, bridal edits and gift ideas. Message us on WhatsApp and we will gladly help you choose.</p></div>' +
          '<form class="newsletter" id="newsletter-form" novalidate>' +
            '<label for="nl-email">Hear about new arrivals</label>' +
            '<div class="newsletter-row"><input class="input" id="nl-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="Your email address" required>' +
            '<button class="btn" type="submit">Sign up</button></div>' +
            '<p class="newsletter-note" id="nl-note" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
        '<div class="footer-cols">' +
          '<div class="footer-brand"><a class="brand" href="' + esc(root + 'index.html') + '" aria-label="' + esc(brandName) + ', home">' + wordmark() + '</a><p>' + esc((CFG.brand && CFG.brand.tagline) || '') + '. Makeup, skincare, fragrance and jewelry, ordered on WhatsApp.</p>' + socialHtml() + '</div>' +
          '<div><h3>Shop</h3><ul>' + shop + '</ul></div>' +
          '<div><h3>Help</h3><ul>' +
            '<li>' + a('pages/contact.html', 'Contact us') + '</li>' +
            '<li>' + a('pages/contact.html#faq', 'FAQ') + '</li>' +
            '<li>' + a('pages/policies.html#delivery', 'Delivery') + '</li>' +
            '<li>' + a('pages/policies.html#returns', 'Returns') + '</li>' +
            '<li>' + a('pages/policies.html#privacy', 'Privacy') + '</li>' +
            '<li>' + a('pages/policies.html#terms', 'Terms') + '</li>' +
          '</ul></div>' +
          '<div><h3>Get in touch</h3><ul>' + wa +
            (C.phone || C.email || C.address || C.hours
              ? contactLine('Phone', C.phone, 'phone', tel) + contactLine('Email', C.email, 'mail', C.email ? 'mailto:' + C.email : '') + contactLine('Address', C.address) + contactLine('Hours', C.hours)
              : '<li class="placeholder">Phone, email and address coming soon</li>') +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-bottom"><p>&copy; ' + new Date().getFullYear() + ' ' + esc(brandName) + '. Prices in Zambian kwacha (ZMW).</p>' +
        '<ul><li>' + a('pages/policies.html#delivery', 'Delivery') + '</li><li>' + a('pages/policies.html#returns', 'Returns') + '</li><li>' + a('pages/policies.html#privacy', 'Privacy') + '</li><li>' + a('pages/policies.html#terms', 'Terms') + '</li></ul></div>' +
      '</div></footer>';
  }

  /* ---- overlays: menu, search, bag ---------------------------------------- */
  function overlaysHtml() {
    var menu = NAV.map(function (n) { return a(n.href, n.label); }).join('');
    var menuShop = SHOP_LINKS.map(function (n) { return a(n.href, n.label); }).join('');
    var chips = POPULAR.map(function (t) { return '<a class="chip" href="' + esc(root + 'pages/shop.html?q=' + encodeURIComponent(t)) + '">' + esc(t) + '</a>'; }).join('');
    return '' +
      '<div class="scrim" id="scrim" data-close></div>' +
      '<aside class="drawer drawer--left" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menu">' +
        '<div class="drawer-head"><a class="brand" href="' + esc(root + 'index.html') + '">' + wordmark() + '</a><button class="icon-btn" type="button" data-close aria-label="Close menu">' + icon('close') + '</button></div>' +
        '<div class="drawer-body"><nav aria-label="Menu"><div class="menu-list">' + menu + '</div>' +
          '<p class="menu-sub-title">Shop by category</p><div class="menu-sub">' + menuShop + '</div></nav></div>' +
        '<div class="drawer-foot"><a class="btn btn--primary btn--block" href="' + esc(root + 'pages/wishlist.html') + '">' + icon('heart') + ' My wishlist</a>' +
        '<a class="btn btn--block" href="' + esc(UI.waUrl('Hello ' + brandName + '!')) + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' Chat on WhatsApp</a></div>' +
      '</aside>' +
      '<section class="search-panel" id="search-panel" role="dialog" aria-modal="true" aria-label="Search products"><div class="search-inner">' +
        '<form class="search-form" id="search-form" role="search" action="' + esc(root + 'pages/shop.html') + '" method="get">' + icon('search') +
          '<label class="visually-hidden" for="search-input">Search products</label>' +
          '<input class="search-input" id="search-input" name="q" type="search" autocomplete="off" placeholder="Search lipstick, serum, earrings" enterkeyhint="search">' +
          '<button class="icon-btn search-close" type="button" data-close aria-label="Close search">' + icon('close') + '</button></form>' +
        '<div id="search-idle"><p class="search-label">Popular searches</p><div class="chips">' + chips + '</div></div>' +
        '<div id="search-live" hidden><p class="search-label" id="search-count" role="status" aria-live="polite"></p><div class="search-results" id="search-results"></div><div class="search-all"></div></div>' +
      '</div></section>' +
      '<aside class="drawer drawer--right" id="bag-drawer" role="dialog" aria-modal="true" aria-label="Your bag">' +
        '<div class="drawer-head"><h2>Your bag <span class="muted small" data-bag-title-count></span></h2><button class="icon-btn" type="button" data-close aria-label="Close bag">' + icon('close') + '</button></div>' +
        '<div class="drawer-body" id="bag-body"></div><div class="drawer-foot" id="bag-foot" hidden></div>' +
      '</aside>' +
      '<a class="wa-fab" id="wa-fab" href="' + esc(UI.waUrl('Hello ' + brandName + ', I have a question.')) + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp (opens in a new tab)">' + icon('whatsapp') + '<span>Chat</span></a>';
  }

  /* ---- bag line (shared by the drawer, bag page and checkout) -------------- */
  UI.lineHtml = function (l, o) {
    o = o || {};
    var p = l.product, url = UI.productUrl(p, l.opt);
    var opt = l.option ? '<p class="line-opt"><i style="background:' + esc(l.option.swatch || '#ddd') + '"></i>' + esc(p.options.label || 'Option') + ': ' + esc(l.option.label) + '</p>' : '';
    if (o.summary) {
      return '<li class="line"><div class="line-media"><span class="pmedia">' + UI.media(p) + '</span><span class="line-qty-badge" aria-hidden="true">' + l.qty + '</span></div>' +
        '<div><p class="line-name">' + esc(p.name) + '</p>' + opt + '<p class="line-unit"><span class="visually-hidden">Quantity </span>' + l.qty + ' &times; ' + LL.money(l.unit) + '</p></div>' +
        '<p class="line-total">' + LL.money(l.total) + '</p></li>';
    }
    return '<li class="line" data-key="' + esc(l.key) + '">' +
      '<a class="line-media" href="' + esc(url) + '" tabindex="-1" aria-hidden="true"><span class="pmedia">' + UI.media(p) + '</span></a>' +
      '<div><a class="line-name" href="' + esc(url) + '">' + esc(p.name) + '</a>' + opt + '<p class="line-unit">' + LL.money(l.unit) + ' each</p></div>' +
      '<p class="line-total">' + LL.money(l.total) + '</p>' +
      '<div class="line-controls"><div class="qty" role="group" aria-label="Quantity of ' + esc(p.name) + '">' +
        '<button type="button" data-qty="dec" aria-label="Decrease quantity"' + (l.qty <= 1 ? ' disabled' : '') + '>&minus;</button>' +
        '<output>' + l.qty + '</output>' +
        '<button type="button" data-qty="inc" aria-label="Increase quantity"' + (l.qty >= LL.cart.max ? ' disabled' : '') + '>+</button></div>' +
      '<button class="line-remove" type="button" data-remove aria-label="Remove ' + esc(p.name) + ' from bag">Remove</button></div></li>';
  };

  UI.meterHtml = function (sub) {
    var f = LL.freeDelivery(sub);
    if (!f.enabled || !sub) return '';
    return '<div class="ship-meter"><p>' + (f.reached ? '<strong>You have free delivery.</strong> Nicely done.' : 'Add <strong>' + LL.money(f.remaining) + '</strong> more for free delivery.') + '</p>' +
      '<div class="ship-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + f.pct + '" aria-label="Progress to free delivery"><div class="ship-meter-fill" style="width:' + f.pct + '%"></div></div></div>';
  };

  /* Order totals (bag page and checkout) */
  UI.totalsHtml = function (sub) {
    var f = LL.freeDelivery(sub), free = f.enabled && f.reached;
    return '<div class="totals">' +
      '<div class="totals-row"><span>Subtotal</span><span>' + LL.money(sub) + '</span></div>' +
      '<div class="totals-row"><span>Delivery</span><span>' + (free ? 'Free' : 'Confirmed on WhatsApp') + '</span></div>' +
      '<div class="totals-row totals-row--grand"><span>' + (free ? 'Total' : 'Total before delivery') + '</span><span>' + LL.money(sub) + '</span></div>' +
      '</div>';
  };

  UI.emptyBagHtml = function () {
    return '<div class="empty">' + UI.mark('empty-art') + '<h3>Your bag is empty</h3><p>Fill it with something lovely. Your bag is saved on this device until you check out.</p>' +
      '<a class="btn btn--primary" href="' + esc(root + 'pages/shop.html') + '">Start shopping</a></div>';
  };

  function renderBag() {
    var body = document.getElementById('bag-body'), foot = document.getElementById('bag-foot');
    if (!body) return;
    var lines = LL.cart.lines(), sub = LL.cart.subtotal(), n = LL.cart.count();
    var t = document.querySelector('[data-bag-title-count]');
    if (t) t.textContent = n ? '(' + n + ')' : '';
    if (!lines.length) { body.innerHTML = UI.emptyBagHtml(); foot.hidden = true; return; }
    body.innerHTML = UI.meterHtml(sub) + '<ul class="lines">' + lines.map(function (l) { return UI.lineHtml(l); }).join('') + '</ul>';
    foot.hidden = false;
    foot.innerHTML = '<div class="totals"><div class="totals-row totals-row--grand"><span>Subtotal</span><span>' + LL.money(sub) + '</span></div>' +
      '<small>Delivery is confirmed with you on WhatsApp before you pay.</small></div>' +
      '<a class="btn btn--primary btn--block" href="' + esc(root + 'pages/checkout.html') + '">Checkout</a>' +
      '<a class="btn btn--block" href="' + esc(root + 'pages/cart.html') + '">View full bag</a>';
  }

  /* ---- counts ---------------------------------------------------------------- */
  function setBadge(sel, n, label) {
    UI.qsa(sel).forEach(function (el) {
      var changed = el.textContent !== String(n || '');
      el.textContent = n > 99 ? '99+' : (n || '');
      el.setAttribute('data-empty', n ? 'false' : 'true');
      if (changed && n) { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }
      var host = el.closest('button, a');
      if (host && label) host.setAttribute('aria-label', label + (n ? ' (' + n + ' item' + (n === 1 ? '' : 's') + ')' : ''));
    });
  }
  function syncCounts() { setBadge('[data-bag-count]', LL.cart.count(), 'Open bag'); setBadge('[data-wish-count]', LL.wish.count(), 'Wishlist'); }

  /* ---- overlay manager (focus trap, scroll lock, Escape) ---------------------- */
  var current = null, returnTo = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function inertOthers(on) {
    ['site-top', 'main', 'site-footer-slot'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (on && !(current && el.contains(current))) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }
  function open(name) {
    var map = { menu: 'menu-drawer', search: 'search-panel', bag: 'bag-drawer', filters: 'filters' };
    var el = document.getElementById(map[name]);
    if (!el) return;
    if (current) close(true);
    if (name === 'bag') renderBag();
    returnTo = document.activeElement;
    current = el;
    el.classList.add('is-open');
    document.getElementById('scrim').classList.add('is-visible');
    document.body.classList.add('is-locked');
    inertOthers(true);
    UI.qsa('[data-open="' + name + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () {
      var target = name === 'search' ? document.getElementById('search-input') : (el.querySelector('[data-close]') || el.querySelector(FOCUSABLE));
      if (target) target.focus();
    }, 60);
  }
  function close(keepFocus) {
    if (!current) return;
    current.classList.remove('is-open');
    document.getElementById('scrim').classList.remove('is-visible');
    document.body.classList.remove('is-locked');
    inertOthers(false);
    UI.qsa('[data-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    current = null;
    if (!keepFocus && returnTo && returnTo.focus && document.contains(returnTo)) returnTo.focus();
  }
  LL.openBag = function () { open('bag'); };
  LL.openOverlay = open;
  LL.closeOverlay = close;

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) { e.preventDefault(); close(); return; }
    if (current && current.classList.contains('drawer') && e.target.closest('#bag-drawer a[href]')) close(true);
    if (current && current.id === 'menu-drawer' && e.target.closest('#menu-drawer a[href]')) close(true);

    /* bag quantity controls (drawer, bag page) */
    var line = e.target.closest('.line[data-key]');
    if (line) {
      var key = line.getAttribute('data-key'), q = e.target.closest('[data-qty]'), rm = e.target.closest('[data-remove]');
      if (q) {
        var cur = (LL.cart.lines().filter(function (l) { return l.key === key; })[0] || {}).qty || 1;
        var dir = q.getAttribute('data-qty');
        LL.cart.setQty(key, dir === 'inc' ? cur + 1 : cur - 1);
        var again = document.querySelector('.line[data-key="' + (window.CSS && CSS.escape ? CSS.escape(key) : key) + '"] [data-qty="' + dir + '"]');
        if (again && !again.disabled) again.focus();
      } else if (rm) {
        var name = line.querySelector('.line-name').textContent;
        var scope = line.closest('.drawer, .cart-lines') || document;
        LL.cart.remove(key);
        UI.say(name + ' removed from your bag');
        var fallback = scope.querySelector('.line-remove, [data-close], .btn');
        if (fallback) fallback.focus();
      }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) { e.preventDefault(); close(); return; }
    if (e.key === 'Tab' && current) {
      var f = UI.qsa(FOCUSABLE, current).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    if (e.key === '/' && !current && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') && !(document.activeElement || {}).isContentEditable) {
      e.preventDefault(); open('search');
    }
  });

  /* ---- search panel ------------------------------------------------------------ */
  function initSearch() {
    var input = document.getElementById('search-input'), form = document.getElementById('search-form');
    if (!input) return;
    var idle = document.getElementById('search-idle'), live = document.getElementById('search-live');
    var list = document.getElementById('search-results'), count = document.getElementById('search-count'), all = live.querySelector('.search-all');
    var active = -1;
    function rows() { return UI.qsa('.sresult', list); }
    function mark(i) {
      var r = rows(); active = r.length ? (i + r.length) % r.length : -1;
      r.forEach(function (el, k) { el.classList.toggle('is-active', k === active); });
      if (r[active]) r[active].scrollIntoView({ block: 'nearest' });
    }
    function run() {
      var q = input.value.trim();
      active = -1;
      if (!q) { idle.hidden = false; live.hidden = true; return; }
      var res = LL.search(q);
      idle.hidden = true; live.hidden = false;
      count.textContent = res.length ? res.length + ' result' + (res.length === 1 ? '' : 's') + ' for “' + q + '”' : 'No matches for “' + q + '”';
      list.innerHTML = res.slice(0, 6).map(function (p) {
        return '<a class="sresult" href="' + esc(UI.productUrl(p)) + '"><span class="sresult-media"><span class="pmedia">' + UI.media(p) + '</span></span>' +
          '<span><span class="sresult-name">' + esc(p.name) + '</span><br><span class="sresult-cat">' + esc(LL.categoryName(p.category)) + '</span></span>' +
          '<span class="sresult-price">' + LL.money(p.price) + '</span></a>';
      }).join('');
      all.innerHTML = res.length > 6
        ? '<a class="btn btn--sm" href="' + esc(root + 'pages/shop.html?q=' + encodeURIComponent(q)) + '">See all ' + res.length + ' results</a>'
        : (res.length ? '' : '<p class="muted">Try a simpler word like “lip” or “gold”, or <a href="' + esc(root + 'pages/shop.html') + '">browse everything</a>.</p>');
    }
    input.addEventListener('input', UI.debounce(run, 110));
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(active - 1); }
    });
    form.addEventListener('submit', function (e) {
      var r = rows();
      if (active > -1 && r[active]) { e.preventDefault(); location.href = r[active].getAttribute('href'); return; }
      if (!input.value.trim()) e.preventDefault();
    });
  }

  /* ---- newsletter (honest: only subscribes if an endpoint is configured) ------------ */
  function initNewsletter() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;
    var note = document.getElementById('nl-note'), input = document.getElementById('nl-email');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { note.textContent = 'Please enter a valid email address, like name@example.com.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      input.removeAttribute('aria-invalid');
      if (CFG.newsletterEndpoint) {
        note.textContent = 'Signing you up…';
        var fd = new FormData(); fd.append('email', email);
        fetch(CFG.newsletterEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); note.textContent = 'Thank you. You are on the list.'; form.reset(); })
          .catch(function () { note.textContent = 'Sorry, that did not go through. Please try again or message us on WhatsApp.'; });
      } else {
        var href = UI.waUrl('Hello ' + brandName + ', please tell me about new arrivals. My email is ' + email);
        note.innerHTML = 'Email sign-up is not switched on yet. <a href="' + esc(href) + '" target="_blank" rel="noopener">Message us on WhatsApp</a> and we will keep you posted.';
      }
    });
  }

  /* ---- boot ---------------------------------------------------------------------- */
  function boot() {
    var top = document.getElementById('site-top');
    if (top) top.innerHTML = headerHtml();
    var foot = document.getElementById('site-footer-slot');
    if (foot) foot.innerHTML = footerHtml();
    var ov = document.createElement('div'); ov.id = 'overlays'; ov.innerHTML = overlaysHtml(); document.body.appendChild(ov);

    syncCounts();
    document.addEventListener('ll:cart', function () { syncCounts(); if (document.getElementById('bag-drawer').classList.contains('is-open')) renderBag(); });
    document.addEventListener('ll:wish', syncCounts);
    UI.syncWishButtons();

    var header = document.getElementById('site-header');
    function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 6); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (page === 'checkout') { var fab = document.getElementById('wa-fab'); if (fab) fab.hidden = true; }

    initSearch(); initNewsletter();
    document.dispatchEvent(new CustomEvent('ll:ready'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.LL = window.LL || {});

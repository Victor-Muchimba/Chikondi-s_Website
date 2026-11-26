/* ==========================================================================
   LUX & LUSH — HOMEPAGE
   Fills the homepage sections from the catalog in js/products.js.
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, esc = UI.esc, $ = UI.qs;

  function pick(filter, n) { return LL.products.filter(filter).slice(0, n); }

  /* Hero: free-delivery note and the shoppable product chip */
  var ship = $('[data-free-delivery]');
  if (ship && LL.cfg.freeDeliveryThreshold > 0) { ship.textContent = 'Free delivery over ' + LL.money(LL.cfg.freeDeliveryThreshold); ship.hidden = false; }
  var chip = $('#hero-chip'), chipP = LL.byId['luxury-lipstick'] || LL.products[0];
  if (chip && chipP) {
    chip.href = UI.productUrl(chipP);
    chip.innerHTML = '<span class="pmedia">' + UI.media(chipP) + '</span><span><b>' + esc(chipP.name) + '</b><small>' + LL.money(chipP.price) + ' &middot; Bestseller</small></span>';
    chip.hidden = false;
  }

  /* Collection tiles (photos from images/collections) */
  var tiles = $('#tiles');
  if (tiles) {
    tiles.innerHTML = (window.LL_TILES || []).map(function (t) {
      return '<a class="tile" href="' + esc(UI.url(t.href)) + '"><span class="tile-img"><img src="' + esc(UI.url(t.image)) + '" width="' + t.w + '" height="' + t.h + '" alt="" loading="lazy" decoding="async" style="object-position:' + esc(t.pos || '50% 50%') + '"></span>' +
        '<span><h3>' + esc(t.name) + '</h3><p>' + esc(t.blurb) + '</p><span class="link-more">Shop ' + esc(t.name) + '</span></span></a>';
    }).join('');
  }

  /* Bestsellers and new arrivals */
  var best = $('#bestsellers');
  if (best) best.innerHTML = UI.cards(pick(function (p) { return p.bestseller; }, 4));
  var fresh = $('#new-arrivals');
  if (fresh) {
    fresh.innerHTML = UI.cards(pick(function (p) { return p.new; }, 8)).replace(/<article/g, '<article');
    var prev = $('#new-prev'), next = $('#new-next');
    var step = function (dir) { fresh.scrollBy({ left: dir * Math.max(240, fresh.clientWidth * .85), behavior: 'smooth' }); };
    var sync = function () {
      prev.disabled = fresh.scrollLeft < 8;
      next.disabled = fresh.scrollLeft + fresh.clientWidth >= fresh.scrollWidth - 8;
    };
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    fresh.addEventListener('scroll', UI.debounce(sync, 60), { passive: true });
    window.addEventListener('resize', UI.debounce(sync, 120));
    sync();
  }

  /* Featured gift set */
  var gift = LL.byId['bridal-glow-gift-set'], fa = $('#feature-art');
  if (gift && fa) {
    fa.innerHTML = UI.media(gift, { alt: gift.name });
    $('#feature-price').innerHTML = UI.price(gift);
    $('#feature-link').href = UI.productUrl(gift);
    var fw = $('#feature-wa');
    fw.href = UI.waUrl('Hello ' + LL.cfg.brand.name + ', I would like to personalise the ' + gift.name + '.');
  }

  /* Shop the look */
  var looks = window.LL_LOOKS || [], tabs = $('#look-tabs'), panel = $('#look-panel');
  if (tabs && panel && looks.length) {
    tabs.innerHTML = looks.map(function (l, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + l.id + '" aria-controls="look-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-look="' + l.id + '">' + esc(l.name) + '</button>';
    }).join('');
    var show = function (id) {
      var look = looks.filter(function (l) { return l.id === id; })[0] || looks[0];
      var items = look.items.map(function (pid) { return LL.byId[pid]; }).filter(Boolean);
      var total = items.reduce(function (s, p) { return s + p.price; }, 0);
      UI.qsa('.tab', tabs).forEach(function (t) { var on = t.getAttribute('data-look') === look.id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panel.setAttribute('aria-labelledby', 'tab-' + look.id);
      panel.innerHTML = '<div class="look-copy"><h3>' + esc(look.name) + '</h3><p>' + esc(look.blurb) + '</p>' +
        '<p class="look-total">' + items.length + ' pieces<b>' + LL.money(total) + '</b></p>' +
        '<button class="btn btn--primary" type="button" data-add-look="' + look.id + '">Add the look to bag</button></div>' +
        '<div class="look-items">' + UI.cards(items) + '</div>';
    };
    tabs.addEventListener('click', function (e) { var t = e.target.closest('[data-look]'); if (t) show(t.getAttribute('data-look')); });
    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var all = UI.qsa('.tab', tabs), i = all.indexOf(document.activeElement);
      if (i < 0) return;
      var n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      n.focus(); show(n.getAttribute('data-look'));
    });
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add-look]');
      if (!b) return;
      var look = looks.filter(function (l) { return l.id === b.getAttribute('data-add-look'); })[0], added = 0;
      look.items.forEach(function (pid) { var r = LL.cart.add(pid, '', 1); if (r.ok) added++; });
      UI.toast(look.name + ' added to your bag (' + added + ' items)', { label: 'View bag', onClick: LL.openBag });
    });
    show(looks[0].id);
  }

  /* Search-engine data about the business and the shop search (uses your real address once deployed) */
  var site = UI.siteUrl();
  if (site) {
    var S = LL.cfg.social || {}, same = Object.keys(S).map(function (k) { return S[k]; }).filter(Boolean);
    UI.addJsonLd({ '@context': 'https://schema.org', '@type': 'Organization', name: LL.cfg.brand.name, url: site + '/', logo: site + '/images/apple-touch-icon.png', sameAs: same.length ? same : undefined });
    UI.addJsonLd({ '@context': 'https://schema.org', '@type': 'WebSite', name: LL.cfg.brand.name, url: site + '/',
      potentialAction: { '@type': 'SearchAction', target: site + '/pages/shop.html?q={search_term_string}', 'query-input': 'required name=search_term_string' } });
  }
})(window.LL);

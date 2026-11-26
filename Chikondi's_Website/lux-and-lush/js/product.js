/* ==========================================================================
   LUX & LUSH — PRODUCT PAGE
   product.html?id=<product id>   (optional: &opt=<shade id>)
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, esc = UI.esc, $ = UI.qs;

  var host = $('#pdp'), p = LL.byId[UI.param('id')];
  var crumbs = $('#pdp-crumbs');

  function notFound() {
    var m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m);
    UI.setMeta({ title: 'Product not found | Lux & Lush' });
    host.innerHTML = '<div class="notfound"><h1 class="h2">We could not find that product</h1><p class="lead">It may have sold out or the link may be old. Have a look around, we would love to help.</p>' +
      '<div class="row"><a class="btn btn--primary" href="shop.html">Browse the shop</a><a class="btn" href="' + esc(UI.waUrl('Hello ' + LL.cfg.brand.name + ', I am looking for a product.')) + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div>';
  }
  if (!p) { notFound(); return; }

  var chosen = UI.param('opt'), qty = 1, needs = LL.needsOption(p);
  if (!LL.optionOf(p, chosen)) chosen = '';
  var absImg = p.image ? (UI.siteUrl() ? UI.siteUrl() + '/' + p.image.src : '') : '';
  var pageUrl = UI.siteUrl() ? UI.siteUrl() + '/pages/product.html?id=' + encodeURIComponent(p.id) : '';

  /* ---- page chrome and SEO ------------------------------------------------------------- */
  UI.setMeta({ title: p.name + ' | Lux & Lush', description: (p.short || p.description || '').replace(/\s+/g, ' ').slice(0, 155) + ' ' + LL.money(p.price) + ', order on WhatsApp.', url: pageUrl, image: absImg });
  crumbs.insertAdjacentHTML('beforeend', '<li><a href="shop.html?category=' + esc(p.category) + '">' + esc(LL.categoryName(p.category)) + '</a></li><li aria-current="page">' + esc(p.name) + '</li>');
  var ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description || p.short, sku: p.id, category: LL.categoryName(p.category),
    brand: { '@type': 'Brand', name: LL.cfg.brand.name },
    offers: { '@type': 'Offer', priceCurrency: LL.cfg.currency.code, price: String(p.price), availability: LL.isAvailable(p) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', url: pageUrl || undefined } };
  if (absImg) ld.image = [absImg];
  UI.addJsonLd(ld);

  /* ---- markup ----------------------------------------------------------------------------- */
  var optHtml = '';
  if (needs) {
    var label = p.options.label || 'Option';
    optHtml = '<div id="opt-wrap"><p class="opt-label" id="opt-label">' + esc(label) + '<span id="opt-name">' + (chosen ? esc(LL.optionOf(p, chosen).label) : 'Choose one') + '</span></p>' +
      '<div class="swatch-group" role="radiogroup" aria-labelledby="opt-label">' +
      p.options.values.map(function (v) {
        return '<label class="swatch" title="' + esc(v.label) + '"><input type="radio" name="opt" value="' + esc(v.id) + '"' + (v.id === chosen ? ' checked' : '') + ' aria-label="' + esc(v.label) + '"><span class="swatch-dot" style="background:' + esc(v.swatch || '#ddd') + '"></span></label>';
      }).join('') + '</div></div>';
  }
  var bullets = (p.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
  var waText = 'Hello ' + LL.cfg.brand.name + ', I am interested in the ' + p.name + ' (' + LL.money(p.price) + ').' + (location.protocol === 'file:' ? '' : ' ' + location.href.split('#')[0]);
  var avail = LL.isAvailable(p);

  host.innerHTML = '<div class="pdp">' +
    '<div class="pdp-media"><div class="pmedia">' + UI.media(p, { alt: p.name, eager: true }) + '</div>' +
      (p.art && !p.image ? '<p class="pdp-caption">Illustration shown while our product photography is being prepared.</p>' : '') + '</div>' +
    '<div class="pdp-info">' +
      '<div><a class="pdp-cat" href="shop.html?category=' + esc(p.category) + '">' + esc(LL.categoryName(p.category)) + '</a><h1>' + esc(p.name) + '</h1></div>' +
      '<div class="pdp-price">' + UI.price(p) + '</div>' +
      (p.short ? '<p class="pdp-short">' + esc(p.short) + '</p>' : '') + optHtml +
      (avail
        ? '<div class="pdp-buy"><div class="qty" role="group" aria-label="Quantity"><button type="button" id="q-dec" aria-label="Decrease quantity" disabled>&minus;</button><output id="q-val" aria-live="polite">1</output><button type="button" id="q-inc" aria-label="Increase quantity">+</button></div>' +
          '<button class="btn btn--primary" type="button" id="pdp-add">Add to bag</button>' +
          '<button class="btn btn--wish" type="button" data-wish="' + esc(p.id) + '" aria-pressed="' + LL.wish.has(p.id) + '" id="pdp-wish"></button></div>'
        : '<p class="honest-note">This item is sold out for now. Message us and we will tell you when it is back.</p>') +
      '<p class="pdp-msg" id="pdp-msg" role="alert"></p>' +
      '<p class="pdp-wa">' + UI.icon('whatsapp') + '<span>Questions about this item? <a href="' + esc(UI.waUrl(waText)) + '" target="_blank" rel="noopener">Ask us on WhatsApp</a></span></p>' +
      '<div>' +
        '<details class="acc" open><summary>About this product</summary><div class="acc-body"><p>' + esc(p.description || p.short || '') + '</p>' + (bullets ? '<ul>' + bullets + '</ul>' : '') + (p.size ? '<p><strong>Size:</strong> ' + esc(p.size) + '</p>' : '') + '</div></details>' +
        '<details class="acc"><summary>Delivery</summary><div class="acc-body"><p>Delivery fees and timing are confirmed with you on WhatsApp when you send your order. Read the <a href="policies.html#delivery">delivery information</a>.</p></div></details>' +
        '<details class="acc"><summary>Returns</summary><div class="acc-body"><p>Please check your order on arrival and tell us straight away if anything is wrong. Read the <a href="policies.html#returns">returns information</a>.</p></div></details>' +
      '</div>' +
    '</div></div>';

  /* ---- behaviour ----------------------------------------------------------------------------- */
  var msg = $('#pdp-msg'), addBtn = $('#pdp-add'), wish = $('#pdp-wish');
  function paintWish() {
    if (!wish) return;
    var on = LL.wish.has(p.id);
    wish.setAttribute('aria-pressed', on);
    wish.innerHTML = UI.icon('heart') + (on ? 'Saved to wishlist' : 'Save to wishlist');
  }
  paintWish();
  document.addEventListener('ll:wish', paintWish);

  var optInputs = UI.qsa('input[name="opt"]', host);
  optInputs.forEach(function (i) {
    i.addEventListener('change', function () {
      chosen = i.value; msg.textContent = '';
      $('#opt-name').textContent = LL.optionOf(p, chosen).label;
      try { history.replaceState(null, '', location.pathname + '?id=' + encodeURIComponent(p.id) + '&opt=' + encodeURIComponent(chosen)); } catch (e) { /* file:// */ }
    });
  });

  function setQty(n) {
    qty = Math.max(1, Math.min(LL.cart.max, n));
    $('#q-val').textContent = qty;
    $('#q-dec').disabled = qty <= 1; $('#q-inc').disabled = qty >= LL.cart.max;
  }
  if (addBtn) {
    $('#q-dec').addEventListener('click', function () { setQty(qty - 1); });
    $('#q-inc').addEventListener('click', function () { setQty(qty + 1); });
  }

  function addToBag() {
    if (needs && !chosen) {
      msg.textContent = 'Please choose a ' + (p.options.label || 'option').toLowerCase() + ' first.';
      var wrap = $('#opt-wrap'); if (wrap) wrap.scrollIntoView({ block: 'center', behavior: 'smooth' });
      if (optInputs[0]) optInputs[0].focus();
      return;
    }
    var res = LL.cart.add(p.id, chosen, qty);
    if (!res.ok) { msg.textContent = 'Sorry, we could not add that. Please try again.'; return; }
    msg.textContent = '';
    if (res.capped) UI.say('You have the maximum quantity in your bag');
    LL.openBag();
  }
  if (addBtn) addBtn.addEventListener('click', addToBag);

  /* Sticky add-to-bag bar on phones once the main button scrolls away */
  var bar = $('#buybar');
  if (bar && addBtn && 'IntersectionObserver' in window) {
    $('#buybar-name').textContent = p.name; $('#buybar-price').textContent = LL.money(p.price);
    bar.hidden = false;
    $('#buybar-btn').addEventListener('click', addToBag);
    new IntersectionObserver(function (en) {
      var show = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      bar.classList.toggle('is-visible', show);
      document.body.classList.toggle('has-buybar', show);
    }).observe(addBtn);
  }

  /* ---- related products ------------------------------------------------------------------------- */
  var rel = LL.products.filter(function (x) { return x.id !== p.id && x.category === p.category; });
  LL.products.forEach(function (x) {
    if (rel.length < 4 && x.id !== p.id && rel.indexOf(x) === -1 && (x.collections || []).some(function (c) { return (p.collections || []).indexOf(c) > -1; })) rel.push(x);
  });
  rel = rel.slice(0, 4);
  if (rel.length) { $('#related').hidden = false; $('#related-grid').innerHTML = UI.cards(rel); }
})(window.LL);

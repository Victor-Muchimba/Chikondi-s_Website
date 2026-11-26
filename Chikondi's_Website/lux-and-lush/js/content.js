/* ==========================================================================
   LUX & LUSH — CONTENT PAGES
   Wishlist, collections, contact (WhatsApp enquiry form) and small fills for
   the policy text. Runs on whichever of these pages is open.
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, CFG = LL.cfg, esc = UI.esc, $ = UI.qs;
  var page = document.documentElement.getAttribute('data-page');
  var brand = CFG.brand.name;

  /* ---------------------------------------------------------------- wishlist */
  function wishlist() {
    var host = $('#wish-root');
    function render() {
      var items = LL.wish.ids().map(function (id) { return LL.byId[id]; }).filter(Boolean);
      if (!items.length) {
        host.innerHTML = '<div class="empty">' + UI.mark('empty-art') + '<h2 class="h3">Your wishlist is empty</h2><p>Tap the heart on any product to save it here for later, or to share as a gift list.</p><a class="btn btn--primary" href="shop.html">Discover our products</a></div>';
        return;
      }
      var quick = items.filter(function (p) { return !LL.needsOption(p) && LL.isAvailable(p); });
      host.innerHTML = '<div class="wish-tools">' +
        (quick.length ? '<button class="btn btn--primary" type="button" id="wish-add-all">Add ' + (quick.length === items.length ? 'all' : quick.length) + ' to bag</button>' : '') +
        '<a class="btn" id="wish-share" href="#" target="_blank" rel="noopener">' + UI.icon('whatsapp') + ' Share my wishlist</a></div>' +
        (quick.length < items.length ? '<p class="muted small" style="margin:-12px 0 28px">Items with a shade to choose are not added automatically. Open them to pick yours.</p>' : '') +
        '<div class="pgrid pgrid--4">' + UI.cards(items) + '</div>';
      var base = UI.siteUrl();
      var text = 'My ' + brand + ' wishlist:\n' + items.map(function (p) { return '- ' + p.name + ' (' + LL.money(p.price) + ')'; }).join('\n') + (base ? '\n\n' + base + '/pages/shop.html' : '');
      $('#wish-share').href = 'https://wa.me/?text=' + encodeURIComponent(text);
      var all = $('#wish-add-all');
      if (all) all.addEventListener('click', function () {
        quick.forEach(function (p) { LL.cart.add(p.id, '', 1); });
        UI.toast(quick.length + (quick.length === 1 ? ' item' : ' items') + ' added to your bag', { label: 'View bag', onClick: LL.openBag });
      });
    }
    document.addEventListener('ll:wish', render);
    render();
  }

  /* ------------------------------------------------------------ collections */
  function collections() {
    var cards = [
      { name: 'Bridal', blurb: 'Perfect moments deserve elegance.', href: 'shop.html?collection=bridal', img: { src: 'images/collections/Bridal.jpg', w: 452, h: 678, pos: '50% 20%' } },
      { name: 'Gifting', blurb: 'Thoughtful presents, beautifully chosen.', href: 'shop.html?collection=gifting', art: { type: 'giftbox', bg: 'ivory' } },
      { name: 'Everyday glow', blurb: 'Easy favourites for every morning.', href: 'shop.html?collection=everyday', art: { type: 'dropper', bg: 'cream', color: '#E9B96E' } },
      { name: 'Evening glam', blurb: 'For nights that deserve sparkle.', href: 'shop.html?collection=evening', art: { type: 'palette', bg: 'peach', colors: ['#F3DCC6', '#E7C3A0', '#D6A279', '#C08357', '#9C5E3F', '#6E3F2B', '#F0D2C2', '#E2AE98', '#CE8C79', '#E6C27A', '#C79A47', '#8B5A3C'] } }
    ];
    $('#coll-grid').innerHTML = cards.map(function (c) {
      var pic = c.img ? '<img src="' + esc(UI.url(c.img.src)) + '" width="' + c.img.w + '" height="' + c.img.h + '" alt="" loading="lazy" style="object-position:' + c.img.pos + '">' : LL.art.render(c.art, {});
      return '<a class="coll-card" href="' + esc(c.href) + '">' + pic + '<span class="coll-card-text"><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p></span></a>';
    }).join('');
    var cats = {
      makeup: { img: { src: 'images/collections/makeup.jpg', w: 678, h: 452, pos: '55% 50%' } },
      skincare: { art: { type: 'jar', bg: 'ivory' } },
      fragrance: { art: { type: 'perfume', shape: 'rect', bg: 'blush', color: '#E1A09B' } },
      jewelry: { img: { src: 'images/collections/jewelry.jpg', w: 480, h: 638, pos: '50% 60%' } },
      essentials: { art: { type: 'brushes', bg: 'cream' } }
    };
    $('#cat-grid').innerHTML = LL.categories.map(function (c) {
      var d = cats[c.id] || {}, pic = d.img ? '<img src="' + esc(UI.url(d.img.src)) + '" width="' + d.img.w + '" height="' + d.img.h + '" alt="" loading="lazy" style="object-position:' + d.img.pos + '">' : (d.art ? LL.art.render(d.art, {}) : '');
      return '<a class="tile" href="shop.html?category=' + esc(c.id) + '"><span class="tile-img">' + pic + '</span><span><h3 class="h3">' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p></span></a>';
    }).join('');
  }

  /* ---------------------------------------------------------------- contact */
  function contact() {
    var C = CFG.contact || {};
    function card(ic, title, value, href, label) {
      var body = value ? (href ? '<a href="' + esc(href) + '">' + esc(value) + '</a>' : '<p>' + esc(value) + '</p>') : '<p class="placeholder">Details coming soon</p>';
      return '<div class="info-card">' + UI.icon(ic) + '<h3>' + title + '</h3>' + body + (label || '') + '</div>';
    }
    var wa = UI.waReady();
    $('#contact-cards').innerHTML =
      '<div class="info-card">' + UI.icon('whatsapp') + '<h3>WhatsApp</h3>' + (wa ? '<p>The quickest way to order or ask a question.</p><a class="btn btn--primary btn--sm" href="' + esc(UI.waUrl('Hello ' + brand + '!')) + '" target="_blank" rel="noopener">Chat with us</a>' : '<p class="placeholder">WhatsApp number coming soon</p>') + '</div>' +
      card('phone', 'Phone', C.phone, C.phone ? 'tel:' + String(C.phone).replace(/[^\d+]/g, '') : '') +
      card('mail', 'Email', C.email, C.email ? 'mailto:' + C.email : '') +
      card('pin', 'Visit us', C.address, '') +
      card('clock', 'Opening hours', C.hours, '');

    var form = $('#enquiry-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), msg = form.message.value.trim(), topic = form.topic.value;
      var bad = !name ? 'name' : (!msg ? 'message' : '');
      UI.qsa('[aria-invalid]', form).forEach(function (i) { i.removeAttribute('aria-invalid'); });
      $('#enq-err').innerHTML = '';
      if (bad) {
        form[bad].setAttribute('aria-invalid', 'true'); form[bad].focus();
        $('#enq-err').innerHTML = '<p class="field-error">Please add your ' + (bad === 'name' ? 'name' : 'message') + ' so we can help.</p>';
        return;
      }
      var text = 'Hello ' + brand + ', my name is ' + name + '.\nTopic: ' + topic + '\n\n' + msg;
      var w = window.open(UI.waUrl(text), '_blank', 'noopener');
      $('#enq-done').innerHTML = '<p class="honest-note">' + UI.icon('check') + '<span>WhatsApp should have opened with your message. Press Send there to reach us.' + (w ? '' : ' If it did not open, <a href="' + esc(UI.waUrl(text)) + '" target="_blank" rel="noopener">tap here</a>.') + '</span></p>';
    });
  }

  /* ----------------------------------------------------------- policy fills */
  function fills() {
    var t = CFG.freeDeliveryThreshold;
    UI.qsa('[data-ship-threshold]').forEach(function (el) {
      if (t > 0) el.textContent = LL.money(t); else if (el.closest('[data-ship-sentence]')) el.closest('[data-ship-sentence]').hidden = true;
    });
  }

  if (page === 'wishlist') wishlist();
  if (page === 'collections') collections();
  if (page === 'contact') contact();
  fills();
})(window.LL);

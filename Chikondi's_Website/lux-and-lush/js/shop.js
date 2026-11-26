/* ==========================================================================
   LUX & LUSH — SHOP PAGE
   Category, collection and price filters, search (?q=), sorting.
   The address bar always reflects the filters, so any view can be shared.
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, esc = UI.esc, $ = UI.qs;

  var PRICES = [
    { id: '', label: 'Any price' },
    { id: '0-199', label: 'Under ' + LL.money(200), min: 0, max: 199.99 },
    { id: '200-499', label: LL.money(200) + ' to ' + LL.money(499), min: 200, max: 499.99 },
    { id: '500-999', label: LL.money(500) + ' to ' + LL.money(999), min: 500, max: 999.99 },
    { id: '1000-', label: LL.money(1000) + ' and over', min: 1000, max: Infinity }
  ];
  var SORTS = ['featured', 'bestsellers', 'newest', 'price-asc', 'price-desc', 'name'];

  var state = { category: '', collection: '', q: '', price: '', sort: 'featured', isNew: false, best: false, offer: false };
  var grid = $('#grid'), form = $('#filter-form'), sortEl = $('#sort');

  function readUrl() {
    var c = UI.param('category'), col = UI.param('collection'), pr = UI.param('price'), s = UI.param('sort');
    state.category = LL.categories.some(function (x) { return x.id === c; }) ? c : '';
    state.collection = LL.collections.some(function (x) { return x.id === col; }) ? col : '';
    state.q = UI.param('q').slice(0, 80);
    state.price = PRICES.some(function (x) { return x.id === pr; }) ? pr : '';
    state.sort = SORTS.indexOf(s) > -1 ? s : (state.q ? 'relevance' : 'featured');
    state.isNew = UI.param('new') === '1'; state.best = UI.param('best') === '1'; state.offer = UI.param('offer') === '1';
  }
  function writeUrl() {
    var p = [];
    function add(k, v) { if (v) p.push(k + '=' + encodeURIComponent(v)); }
    add('category', state.category); add('collection', state.collection); add('q', state.q); add('price', state.price);
    if (state.sort !== 'featured' && state.sort !== 'relevance') add('sort', state.sort);
    if (state.isNew) add('new', '1'); if (state.best) add('best', '1'); if (state.offer) add('offer', '1');
    try { history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : '')); } catch (e) { /* file:// */ }
  }

  function priceRange(id) { for (var i = 0; i < PRICES.length; i++) if (PRICES[i].id === id) return PRICES[i]; return PRICES[0]; }

  /* All products that pass every filter EXCEPT the named one (used for the counts). */
  function matching(skip) {
    var list = state.q ? LL.search(state.q) : LL.products.slice();
    var pr = priceRange(state.price);
    return list.filter(function (p) {
      if (skip !== 'category' && state.category && p.category !== state.category) return false;
      if (skip !== 'collection' && state.collection && (p.collections || []).indexOf(state.collection) === -1) return false;
      if (skip !== 'price' && state.price && (p.price < pr.min || p.price > pr.max)) return false;
      if (state.isNew && !p.new) return false;
      if (state.best && !p.bestseller) return false;
      if (state.offer && !LL.onSale(p)) return false;
      return true;
    });
  }

  function sorted(list) {
    var l = list.slice(), idx = {};
    LL.products.forEach(function (p, i) { idx[p.id] = i; });
    var by = {
      featured: function (a, b) { return idx[a.id] - idx[b.id]; },
      bestsellers: function (a, b) { return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || idx[a.id] - idx[b.id]; },
      newest: function (a, b) { return (b.new ? 1 : 0) - (a.new ? 1 : 0) || idx[a.id] - idx[b.id]; },
      'price-asc': function (a, b) { return a.price - b.price; },
      'price-desc': function (a, b) { return b.price - a.price; },
      name: function (a, b) { return a.name.localeCompare(b.name); }
    };
    if (state.sort === 'relevance') return l;           // search results keep their ranking
    return l.sort(by[state.sort] || by.featured);
  }

  /* ---- filter panel ------------------------------------------------------------ */
  function radio(name, value, label, checked, n) {
    return '<label class="fopt"><input type="radio" name="' + name + '" value="' + esc(value) + '"' + (checked ? ' checked' : '') + '><span>' + esc(label) + '</span>' +
      (n == null ? '' : '<span class="n">' + n + '</span>') + '</label>';
  }
  function check(name, label, checked) {
    return '<label class="fopt"><input type="checkbox" name="' + name + '"' + (checked ? ' checked' : '') + '><span>' + esc(label) + '</span></label>';
  }
  function buildFilters() {
    var af = document.activeElement, keep = null;
    if (af && form.contains(af) && af.name) keep = { n: af.name, v: af.type === 'checkbox' ? null : af.value };
    var base = matching('category'), cols = matching('collection'), prices = matching('price');
    var h = '<fieldset class="fgroup"><legend>Category</legend>' + radio('category', '', 'All', !state.category, base.length);
    LL.categories.forEach(function (c) { h += radio('category', c.id, c.name, state.category === c.id, base.filter(function (p) { return p.category === c.id; }).length); });
    h += '</fieldset><fieldset class="fgroup"><legend>Collection</legend>' + radio('collection', '', 'All', !state.collection, cols.length);
    LL.collections.forEach(function (c) { h += radio('collection', c.id, c.name, state.collection === c.id, cols.filter(function (p) { return (p.collections || []).indexOf(c.id) > -1; }).length); });
    h += '</fieldset><fieldset class="fgroup"><legend>Price</legend>';
    PRICES.forEach(function (r) {
      var n = r.id ? prices.filter(function (p) { return p.price >= r.min && p.price <= r.max; }).length : prices.length;
      h += radio('price', r.id, r.label, state.price === r.id, n);
    });
    h += '</fieldset><fieldset class="fgroup"><legend>Show only</legend>' + check('isNew', 'New arrivals', state.isNew) + check('best', 'Bestsellers', state.best) + check('offer', 'On offer', state.offer) + '</fieldset>';
    form.innerHTML = h;
    if (keep) {
      var again = UI.qsa('input[name="' + keep.n + '"]', form).filter(function (i) { return keep.v === null || i.value === keep.v; })[0];
      if (again) again.focus();
    }
  }

  /* ---- results --------------------------------------------------------------------- */
  function heading() {
    var cat = LL.categories.filter(function (c) { return c.id === state.category; })[0];
    var col = LL.collections.filter(function (c) { return c.id === state.collection; })[0];
    var title = 'Shop', blurb = 'Makeup, skincare, fragrance and jewelry, chosen with care.', crumb = '';
    if (state.q) { title = 'Results for “' + state.q + '”'; blurb = 'Showing the closest matches in our collection.'; crumb = 'Search'; }
    else if (col && !cat) { title = col.name; blurb = col.blurb; crumb = col.name; }
    else if (cat && !col) { title = cat.name; blurb = cat.blurb; crumb = cat.name; }
    else if (cat && col) { title = col.name + ' ' + cat.name.toLowerCase(); blurb = col.blurb; crumb = title; }
    $('#shop-title').textContent = title;
    $('#shop-blurb').textContent = blurb;
    var cc = $('#crumb-current'), cs = $('#crumb-shop');
    cc.hidden = !crumb; cc.textContent = crumb;
    cs.querySelector('a').removeAttribute('aria-current');
    if (crumb) UI.setMeta({ title: (state.q ? 'Search: ' + state.q : crumb) + ' | Lux & Lush', description: blurb + ' Order on WhatsApp from Lux & Lush.' });
  }

  function chips() {
    var out = [];
    function chip(label, key) { out.push('<span class="chip">' + esc(label) + '<button type="button" data-clear="' + key + '" aria-label="Remove filter: ' + esc(label) + '">' + UI.icon('close') + '</button></span>'); }
    if (state.q) chip('Search: ' + state.q, 'q');
    if (state.category) chip(LL.categoryName(state.category), 'category');
    if (state.collection) chip(LL.collectionName(state.collection), 'collection');
    if (state.price) chip(priceRange(state.price).label, 'price');
    if (state.isNew) chip('New arrivals', 'isNew');
    if (state.best) chip('Bestsellers', 'best');
    if (state.offer) chip('On offer', 'offer');
    $('#active-filters').innerHTML = out.join('') + (out.length > 1 ? '<button class="link-btn" type="button" data-clear="all">Clear all</button>' : '');
    return out.length;
  }

  function render() {
    var list = sorted(matching());
    heading();
    var active = chips();
    grid.innerHTML = UI.cards(list);
    $('#result-count').textContent = list.length + (list.length === 1 ? ' product' : ' products');
    var none = $('#no-results');
    none.hidden = list.length > 0; grid.hidden = list.length === 0;
    if (!list.length) {
      $('#no-results-text').textContent = state.q ? 'We could not find “' + state.q + '”. Try a simpler word, or ask us and we will help you find it.' : 'Try removing a filter, or ask us. We can often source what you are looking for.';
      $('#no-results-wa').href = UI.waUrl('Hello ' + LL.cfg.brand.name + ', I am looking for ' + (state.q || 'a product') + '. Can you help?');
      $('#reset-filters').hidden = !active;
    }
    var rel = sortEl.querySelector('option[value="relevance"]');
    if (state.q && !rel) { rel = document.createElement('option'); rel.value = 'relevance'; rel.textContent = 'Best match'; sortEl.insertBefore(rel, sortEl.firstChild); }
    if (!state.q && rel) { rel.parentNode.removeChild(rel); if (state.sort === 'relevance') state.sort = 'featured'; }
    sortEl.value = state.sort;
    buildFilters();
    writeUrl();
  }

  /* ---- events --------------------------------------------------------------------------- */
  form.addEventListener('change', function (e) {
    var t = e.target, n = t.name;
    if (n === 'category' || n === 'collection' || n === 'price') state[n] = t.value;
    else if (n === 'isNew' || n === 'best' || n === 'offer') state[n] = t.checked;
    render();
  });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; render(); });
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-clear]');
    if (c) {
      var k = c.getAttribute('data-clear');
      if (k === 'all') { state.category = state.collection = state.q = state.price = ''; state.isNew = state.best = state.offer = false; }
      else state[k] = (k === 'isNew' || k === 'best' || k === 'offer') ? false : '';
      if (state.sort === 'relevance' && !state.q) state.sort = 'featured';
      render();
    }
    if (e.target.closest('#reset-filters')) {
      state.category = state.collection = state.q = state.price = ''; state.isNew = state.best = state.offer = false; state.sort = 'featured'; render();
    }
  });
  readUrl();
  render();
})(window.LL);

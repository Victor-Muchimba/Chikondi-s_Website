/* ==========================================================================
   LUX & LUSH — STORE
   Catalog lookups, the shopping bag and the wishlist.
   Bag and wishlist are saved in the browser (localStorage), so they survive a
   refresh and are shared between open tabs. Nothing is sent to a server.
   ========================================================================== */
(function (LL) {
  'use strict';

  var CFG = LL.cfg = window.LL_CONFIG || {};
  var MAXQ = CFG.maxQtyPerLine || 10;
  var CART_KEY = 'll.cart.v1';
  var WISH_KEY = 'll.wish.v1';

  /* ---- safe storage (private modes and blocked storage must not break the site) */
  var memory = {};
  var persistent = (function () {
    try { var k = '__ll_test'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); return true; }
    catch (e) { return false; }
  })();
  LL.storage = {
    persistent: persistent,
    get: function (k) { try { return persistent ? window.localStorage.getItem(k) : (k in memory ? memory[k] : null); } catch (e) { return null; } },
    set: function (k, v) { try { if (persistent) window.localStorage.setItem(k, v); else memory[k] = v; } catch (e) { memory[k] = v; } },
    remove: function (k) { try { if (persistent) window.localStorage.removeItem(k); delete memory[k]; } catch (e) { delete memory[k]; } }
  };

  function emit(name, detail) {
    try { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); } catch (e) { /* old browsers */ }
  }

  /* ---- catalog helpers ---------------------------------------------------- */
  var products = LL.products = (window.LL_PRODUCTS || []).filter(function (p) { return p && p.id && p.name; });
  var byId = LL.byId = {};
  products.forEach(function (p) { byId[p.id] = p; });
  LL.categories = window.LL_CATEGORIES || [];
  LL.collections = window.LL_COLLECTIONS || [];

  function nameIn(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name;
    return '';
  }
  LL.categoryName = function (id) { return nameIn(LL.categories, id); };
  LL.collectionName = function (id) { return nameIn(LL.collections, id); };
  LL.needsOption = function (p) { return !!(p && p.options && p.options.values && p.options.values.length); };
  LL.optionOf = function (p, id) {
    if (!LL.needsOption(p)) return null;
    for (var i = 0; i < p.options.values.length; i++) if (p.options.values[i].id === id) return p.options.values[i];
    return null;
  };
  LL.isAvailable = function (p) { return !!p && p.inStock !== false; };
  LL.onSale = function (p) { return !!(p.compareAt && p.compareAt > p.price); };

  LL.money = function (n) {
    n = Number(n) || 0;
    var whole = Math.abs(n - Math.round(n)) < 0.005;
    var s = n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
    return (CFG.currency && CFG.currency.symbol || 'K') + s;
  };

  /* Free-delivery progress for a given subtotal. */
  LL.freeDelivery = function (subtotal) {
    var t = CFG.freeDeliveryThreshold;
    if (t == null || !(t > 0)) return { enabled: false };
    return { enabled: true, threshold: t, reached: subtotal >= t, remaining: Math.max(0, t - subtotal), pct: Math.min(100, Math.round(subtotal / t * 100)) };
  };

  /* ---- bag ----------------------------------------------------------------- */
  var lines = [];
  function keyOf(id, opt) { return id + '|' + (opt || ''); }
  function find(key) { for (var i = 0; i < lines.length; i++) if (keyOf(lines[i].id, lines[i].opt) === key) return lines[i]; return null; }
  function clampQty(q) { return Math.max(1, Math.min(MAXQ, parseInt(q, 10) || 1)); }

  function loadBag() {
    var out = [];
    try {
      var arr = JSON.parse(LL.storage.get(CART_KEY) || '[]');
      if (Array.isArray(arr)) arr.forEach(function (l) {
        var p = byId[l && l.id];
        if (!p || !LL.isAvailable(p)) return;           // product was removed from the catalog
        var opt = l.opt || '';
        if (LL.needsOption(p)) { if (!LL.optionOf(p, opt)) return; } else { opt = ''; }
        var k = keyOf(p.id, opt), dup = null;
        out.forEach(function (x) { if (keyOf(x.id, x.opt) === k) dup = x; });
        if (dup) dup.qty = clampQty(dup.qty + clampQty(l.qty)); else out.push({ id: p.id, opt: opt, qty: clampQty(l.qty) });
      });
    } catch (e) { out = []; }
    lines = out;
  }
  function saveBag() { LL.storage.set(CART_KEY, JSON.stringify(lines)); }

  LL.cart = {
    max: MAXQ,
    /* Bag lines with the product, chosen option and prices worked out. */
    lines: function () {
      return lines.map(function (l) {
        var p = byId[l.id];
        return { key: keyOf(l.id, l.opt), id: l.id, opt: l.opt, qty: l.qty, product: p, option: LL.optionOf(p, l.opt), unit: p.price, total: p.price * l.qty };
      });
    },
    count: function () { return lines.reduce(function (n, l) { return n + l.qty; }, 0); },
    subtotal: function () { return lines.reduce(function (s, l) { return s + byId[l.id].price * l.qty; }, 0); },
    isEmpty: function () { return lines.length === 0; },
    /* Returns { ok, reason?, line? } */
    add: function (id, opt, qty) {
      var p = byId[id];
      if (!p) return { ok: false, reason: 'missing' };
      if (!LL.isAvailable(p)) return { ok: false, reason: 'unavailable' };
      opt = opt || '';
      if (LL.needsOption(p)) { if (!LL.optionOf(p, opt)) return { ok: false, reason: 'option' }; } else { opt = ''; }
      qty = clampQty(qty || 1);
      var line = find(keyOf(id, opt)), capped = false;
      if (line) {
        if (line.qty + qty > MAXQ) { capped = true; line.qty = MAXQ; } else { line.qty += qty; }
      } else {
        lines.push(line = { id: id, opt: opt, qty: qty });
      }
      saveBag();
      emit('ll:cart', { type: 'add', key: keyOf(id, opt), id: id });
      return { ok: true, capped: capped, line: line };
    },
    setQty: function (key, qty) {
      var line = find(key);
      if (!line) return;
      line.qty = clampQty(qty);
      saveBag();
      emit('ll:cart', { type: 'qty', key: key });
    },
    remove: function (key) {
      var before = lines.length;
      lines = lines.filter(function (l) { return keyOf(l.id, l.opt) !== key; });
      if (lines.length !== before) { saveBag(); emit('ll:cart', { type: 'remove', key: key }); }
    },
    clear: function () { lines = []; saveBag(); emit('ll:cart', { type: 'clear' }); }
  };

  /* ---- wishlist ------------------------------------------------------------ */
  var wished = [];
  function loadWish() {
    try {
      var arr = JSON.parse(LL.storage.get(WISH_KEY) || '[]');
      wished = Array.isArray(arr) ? arr.filter(function (id, i) { return byId[id] && arr.indexOf(id) === i; }) : [];
    } catch (e) { wished = []; }
  }
  function saveWish() { LL.storage.set(WISH_KEY, JSON.stringify(wished)); }

  LL.wish = {
    ids: function () { return wished.slice(); },
    count: function () { return wished.length; },
    has: function (id) { return wished.indexOf(id) !== -1; },
    toggle: function (id) {
      if (!byId[id]) return false;
      var i = wished.indexOf(id), now;
      if (i === -1) { wished.unshift(id); now = true; } else { wished.splice(i, 1); now = false; }
      saveWish();
      emit('ll:wish', { id: id, saved: now });
      return now;
    },
    remove: function (id) { if (this.has(id)) this.toggle(id); }
  };

  /* ---- search: every word must match somewhere; name matches rank highest ---- */
  LL.search = function (q) {
    var terms = String(q || '').toLowerCase().replace(/[^a-z0-9&'\s-]/g, ' ').split(/\s+/).filter(Boolean).map(function (t) {
      return t.length > 3 ? t.replace(/(es|s)$/, '') : t;
    });
    if (!terms.length) return [];
    var out = [];
    products.forEach(function (p, order) {
      var name = p.name.toLowerCase(),
          cat = LL.categoryName(p.category).toLowerCase(),
          cols = (p.collections || []).map(LL.collectionName).join(' ').toLowerCase(),
          tags = (p.tags || []).join(' ').toLowerCase() + ' ' + (LL.needsOption(p) ? p.options.values.map(function (v) { return v.label; }).join(' ').toLowerCase() : ''),
          rest = ((p.short || '') + ' ' + (p.description || '')).toLowerCase(),
          score = 0, ok = true;
      terms.forEach(function (t) {
        var s = 0;
        if (name.indexOf(t) === 0) s = 10;
        else if (name.indexOf(' ' + t) > -1) s = 8;
        else if (name.indexOf(t) > -1) s = 6;
        else if (tags.indexOf(t) > -1) s = 5;
        else if (cat.indexOf(t) > -1) s = 4;
        else if (cols.indexOf(t) > -1) s = 3;
        else if (rest.indexOf(t) > -1) s = 1;
        if (!s) ok = false;
        score += s;
      });
      if (ok) out.push({ p: p, score: score, order: order });
    });
    out.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    return out.map(function (r) { return r.p; });
  };

  /* ---- keep tabs in step ---------------------------------------------------- */
  window.addEventListener('storage', function (e) {
    if (e.key === CART_KEY) { loadBag(); emit('ll:cart', { type: 'sync' }); }
    if (e.key === WISH_KEY) { loadWish(); emit('ll:wish', { type: 'sync' }); }
  });

  loadBag();
  loadWish();
})(window.LL = window.LL || {});

/* ==========================================================================
   LUX & LUSH — CHECKOUT
   Collects delivery details and opens WhatsApp with the order written out.
   NO payment is taken here and nothing is saved on a server: the order is only
   placed when the customer presses Send in WhatsApp and the shop confirms it.
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, CFG = LL.cfg, esc = UI.esc, host = document.getElementById('checkout-root');
  var SAVED = 'll.customer.v1';
  var lastText = '', lastUrl = '';

  /* ---- helpers ---------------------------------------------------------------------- */
  function normalisePhone(raw) {
    var s = String(raw || '').trim(), plus = s.charAt(0) === '+', d = s.replace(/\D/g, '');
    if (!d) return null;
    if (!plus && d.indexOf('00') === 0) { d = d.slice(2); plus = true; }
    if (plus || d.indexOf('260') === 0) {
      if (d.indexOf('260') === 0) { var n = d.slice(3); return /^[579]\d{8}$/.test(n) ? '+260 ' + n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6) : null; }
      return d.length >= 8 && d.length <= 15 ? '+' + d : null;                  // overseas number
    }
    if (d.charAt(0) === '0' && d.length === 10 && /[579]/.test(d.charAt(1))) d = d.slice(1);
    return /^[579]\d{8}$/.test(d) ? '+260 ' + d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6) : null;
  }
  function orderRef() {
    var d = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; }, abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += abc.charAt(Math.floor(Math.random() * abc.length));
    return 'LL-' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + r;
  }
  function loadSaved() { try { return JSON.parse(LL.storage.get(SAVED) || 'null'); } catch (e) { return null; } }

  function buildMessage(v, ref) {
    var lines = LL.cart.lines(), sub = LL.cart.subtotal(), f = LL.freeDelivery(sub);
    var items = lines.map(function (l, i) {
      return (i + 1) + '. ' + l.product.name + (l.option ? ' (' + l.option.label + ')' : '') + ' x' + l.qty + ' - ' + LL.money(l.total);
    }).join('\n');
    var pay = (CFG.paymentMethods || []).filter(function (m) { return m.id === v.payment; })[0];
    return [
      'Hello ' + CFG.brand.name + ', I would like to place an order.',
      '',
      '*Order ' + ref + '*',
      items,
      '',
      'Subtotal: ' + LL.money(sub),
      'Delivery: ' + (f.enabled && f.reached ? 'Free (order over ' + LL.money(f.threshold) + ')' : 'to be confirmed'),
      '',
      '*My details*',
      'Name: ' + v.name,
      'Phone: ' + v.phone,
      'Town: ' + v.town,
      'Address: ' + v.address,
      v.delivery ? 'Delivery notes: ' + v.delivery : null,
      pay ? 'Preferred payment: ' + pay.label : null,
      v.note ? 'Order notes: ' + v.note : null,
      '',
      'Please confirm availability, the delivery fee and how to pay. Thank you!'
    ].filter(function (x) { return x !== null; }).join('\n');
  }

  /* ---- markup ----------------------------------------------------------------------- */
  function field(id, label, control, hint) {
    return '<div class="field"><label for="' + id + '">' + label + '</label>' + control + (hint ? '<p class="hint" id="' + id + '-hint">' + hint + '</p>' : '') + '<div id="' + id + '-err" aria-live="polite"></div></div>';
  }
  function render() {
    var lines = LL.cart.lines(), sub = LL.cart.subtotal();
    if (!lines.length) {
      host.innerHTML = '<div class="cart-layout" style="display:block">' + UI.emptyBagHtml() + '</div>';
      return;
    }
    var saved = loadSaved() || {};
    var towns = (CFG.deliveryTowns || []).map(function (t) { return '<option' + (saved.town === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('');
    var methods = (CFG.paymentMethods || []).map(function (m, i) {
      return '<label class="choice"><input type="radio" name="payment" value="' + esc(m.id) + '"' + (i === 0 ? ' checked' : '') + '><span class="choice-card"><span><b>' + esc(m.label) + '</b><small>' + esc(m.hint || '') + '</small></span></span></label>';
    }).join('');
    host.innerHTML = '<div class="checkout-layout" id="co-layout">' +
      '<form id="co-form" novalidate>' +
        '<fieldset class="form-block"><legend>Your details</legend><div class="form-row form-row--2">' +
          field('co-name', 'Full name', '<input class="input" id="co-name" name="name" autocomplete="name" required value="' + esc(saved.name || '') + '">') +
          field('co-phone', 'Phone number', '<input class="input" id="co-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="0977 123 456" aria-describedby="co-phone-hint" value="' + esc(saved.phone || '') + '">', 'We will contact you on this number about your order.') +
        '</div></fieldset>' +
        '<fieldset class="form-block"><legend>Delivery</legend><div class="form-row form-row--2">' +
          field('co-town', 'Town or city', '<select class="select" id="co-town" name="town" required><option value="">Choose your town</option>' + towns + '<option value="Other"' + (saved.town === 'Other' ? ' selected' : '') + '>Somewhere else (we will confirm)</option></select>') +
          '<div></div></div>' +
          field('co-address', 'Delivery address', '<textarea class="textarea" id="co-address" name="address" rows="3" autocomplete="street-address" required placeholder="House or plot number, street, area">' + esc(saved.address || '') + '</textarea>') +
          field('co-delivery', 'Delivery notes (optional)', '<input class="input" id="co-delivery" name="delivery" placeholder="Landmark, gate colour, best time to call">') +
        '</fieldset>' +
        '<fieldset class="form-block"><legend>How would you like to pay?</legend><div class="choice-list" role="radiogroup">' + methods + '</div>' +
          '<p class="honest-note">' + UI.icon('info') + '<span><strong>No payment is taken on this website.</strong> This only tells us your preference. We confirm the total, the delivery fee and the payment details with you on WhatsApp.</span></p></fieldset>' +
        '<fieldset class="form-block"><legend>Anything else?</legend>' + field('co-note', 'Order notes (optional)', '<textarea class="textarea" id="co-note" name="note" rows="3" placeholder="Gift message, shade questions, preferred delivery day"></textarea>') +
          '<label class="check"><input type="checkbox" id="co-remember" name="remember"' + (loadSaved() ? ' checked' : '') + '><span>Remember my name, phone and address on this device for next time.</span></label></fieldset>' +
        '<button class="btn btn--primary btn--block" type="submit" id="co-send">' + UI.icon('whatsapp') + ' Send order on WhatsApp</button>' +
        '<p class="muted small" style="margin-top:12px">' + (UI.waReady() ? 'This opens WhatsApp with your order ready to send.' : 'Demo mode: no shop WhatsApp number is set yet, so WhatsApp will let you choose who to send to.') + ' Your order is only placed once you press Send there and we confirm it.</p>' +
      '</form>' +
      '<aside class="summary-card" aria-label="Order summary"><h2>Order summary</h2><ul class="summary-lines">' + lines.map(function (l) { return UI.lineHtml(l, { summary: true }); }).join('') + '</ul>' +
        UI.meterHtml(sub) + UI.totalsHtml(sub) + '<a class="link-more" style="justify-self:start" href="cart.html">Edit bag</a></aside></div>';
    bind();
  }

  /* ---- validation ------------------------------------------------------------------------ */
  function err(id, msg) {
    var box = document.getElementById(id + '-err'), input = document.getElementById(id);
    box.innerHTML = msg ? '<p class="field-error">' + esc(msg) + '</p>' : '';
    if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    return !msg;
  }
  function validate(v) {
    var firstBad = null, ok = true;
    function check(id, msg) { var good = err(id, msg); if (!good && !firstBad) firstBad = id; ok = ok && good; }
    check('co-name', v.name.trim().length < 2 ? 'Please enter your full name.' : '');
    check('co-phone', v.phoneNorm ? '' : 'Enter a phone number we can reach, for example 0977 123 456.');
    check('co-town', v.town ? '' : 'Please choose your town.');
    check('co-address', v.address.trim().length < 5 ? 'Please enter your delivery address so we can find you.' : '');
    if (firstBad) document.getElementById(firstBad).focus();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); } document.body.removeChild(ta);
    });
  }

  function showSent(ref) {
    host.innerHTML = '<div class="sent-panel" role="status"><span class="tick">' + UI.icon('check') + '</span>' +
      '<h2>Your order is ready to send</h2>' +
      '<p>WhatsApp should have opened with your order written out. <strong>Press Send there to place it.</strong> We will reply to confirm availability, delivery and how to pay.</p>' +
      '<p class="muted">Order reference: <strong>' + esc(ref) + '</strong></p>' +
      (UI.waReady() ? '' : '<p class="honest-note">' + UI.icon('info') + '<span>Demo mode: this site has no shop WhatsApp number yet, so you chose the recipient yourself.</span></p>') +
      '<div class="row"><a class="btn btn--primary" id="sent-open" href="' + esc(lastUrl) + '" target="_blank" rel="noopener">' + UI.icon('whatsapp') + ' Open WhatsApp again</a>' +
      '<button class="btn" type="button" id="sent-copy">' + UI.icon('copy') + ' Copy order text</button></div>' +
      '<details class="acc" style="width:100%;text-align:left"><summary>See the message</summary><div class="acc-body"><pre>' + esc(lastText) + '</pre></div></details>' +
      '<p class="muted small">Sent it? Clear your bag so it is ready for next time.</p>' +
      '<div class="row"><button class="btn" type="button" id="sent-clear">I have sent it, clear my bag</button><a class="btn" href="shop.html">Keep shopping</a></div></div>';
    document.getElementById('sent-copy').addEventListener('click', function () {
      copyText(lastText).then(function () { UI.toast('Order text copied'); }, function () { UI.toast('Could not copy. Please select the text in "See the message".'); });
    });
    document.getElementById('sent-clear').addEventListener('click', function () {
      LL.cart.clear(); render(); UI.toast('Your bag is clear. Thank you!');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('sent-open').focus({ preventScroll: true });
  }

  function bind() {
    var form = document.getElementById('co-form');
    ['co-name', 'co-phone', 'co-town', 'co-address'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) err(id, ''); });
      el.addEventListener('change', function () { if (el.getAttribute('aria-invalid')) err(id, ''); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var v = { name: fd.get('name') || '', phone: fd.get('phone') || '', town: fd.get('town') || '', address: fd.get('address') || '', delivery: String(fd.get('delivery') || '').trim(),
                payment: fd.get('payment') || '', note: String(fd.get('note') || '').trim() };
      v.phoneNorm = normalisePhone(v.phone);
      if (!validate(v)) return;
      v.name = v.name.trim(); v.address = v.address.trim(); v.phone = v.phoneNorm;
      if (fd.get('remember')) LL.storage.set(SAVED, JSON.stringify({ name: v.name, phone: v.phone, town: v.town, address: v.address })); else LL.storage.remove(SAVED);
      var ref = orderRef();
      lastText = buildMessage(v, ref);
      lastUrl = UI.waUrl(lastText);
      var w = window.open(lastUrl, '_blank', 'noopener');
      showSent(ref);
      if (!w) UI.toast('If WhatsApp did not open, press "Open WhatsApp again".');
    });
  }

  document.addEventListener('ll:cart', function () { if (document.getElementById('co-form')) render(); });
  render();
})(window.LL);

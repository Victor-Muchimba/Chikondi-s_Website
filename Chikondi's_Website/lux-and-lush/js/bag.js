/* ==========================================================================
   LUX & LUSH — BAG PAGE
   ========================================================================== */
(function (LL) {
  'use strict';
  var UI = LL.ui, esc = UI.esc, root = document.getElementById('cart-root');

  function render() {
    var lines = LL.cart.lines(), sub = LL.cart.subtotal(), n = LL.cart.count();
    document.getElementById('bag-sub').textContent = n ? n + (n === 1 ? ' item' : ' items') + ' in your bag.' : 'Nothing here yet.';
    if (!lines.length) { root.innerHTML = '<div class="cart-layout" style="display:block">' + UI.emptyBagHtml() + '</div>'; return; }
    root.innerHTML = '<div class="cart-layout">' +
      '<div><ul class="lines cart-lines">' + lines.map(function (l) { return UI.lineHtml(l); }).join('') + '</ul>' +
        '<p style="margin-top:28px"><a class="link-more" href="shop.html">Continue shopping</a></p></div>' +
      '<aside class="summary-card" aria-label="Order summary"><h2>Order summary</h2>' + UI.meterHtml(sub) + UI.totalsHtml(sub) +
        '<p class="honest-note">' + UI.icon('info') + '<span>No payment is taken on this website. You confirm your order, delivery and how to pay with us on WhatsApp.</span></p>' +
        '<a class="btn btn--primary btn--block" href="checkout.html">Checkout</a></aside></div>';
  }
  document.addEventListener('ll:cart', render);
  render();
})(window.LL);

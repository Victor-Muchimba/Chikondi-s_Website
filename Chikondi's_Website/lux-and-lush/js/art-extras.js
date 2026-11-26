/* ==========================================================================
   LUX & LUSH — PRODUCT ART: jewelry, beauty tools and gift box
   ========================================================================== */
(function (LL) {
  'use strict';
  var A = LL.art, O = A.objects;
  var L = A.lighten, D = A.darken;

  /* ----- Pearl drop earrings (floating pair) ------------------------------ */
  O.pearls = function (ctx) {
    var pearl = ctx.rad('pearl', [[0, '#FFFFFF'], [.45, '#F7EFE4'], [1, '#D8C5AC']], .35, .3, .75);
    function one(cx) {
      return '<circle cx="' + cx + '" cy="130" r="13" fill="' + pearl + '"/>' +
        '<rect x="' + (cx - 2.5) + '" y="140" width="5" height="44" rx="2.5" fill="#CDA663"/>' +
        '<circle cx="' + cx + '" cy="190" r="7" fill="' + ctx.goldR() + '"/>' +
        '<circle cx="' + cx + '" cy="238" r="34" fill="' + pearl + '"/>' +
        '<ellipse cx="' + (cx - 11) + '" cy="225" rx="10" ry="6" fill="#fff" opacity=".85" transform="rotate(-32 ' + (cx - 11) + ' 225)"/>' +
        '<ellipse cx="' + (cx + 8) + '" cy="260" rx="14" ry="5" fill="#B99B78" opacity=".18"/>';
    }
    return ctx.shadow(152, 40, 404, 6, .2) + ctx.shadow(248, 40, 404, 6, .2) + one(152) + one(248);
  };

  /* ----- Gold hoop earrings ----------------------------------------------- */
  O.hoops = function (ctx) {
    var gold = ctx.lin('hoopg', [[0, '#F6E6BC'], [.35, '#D9B876'], [.65, '#A98040'], [1, '#EBD19A']], 0, 0, 1, 1);
    return ctx.shadow(165, 70, 404, 7, .2) + ctx.shadow(262, 52, 404, 6, .2) +
      '<circle cx="165" cy="250" r="86" fill="none" stroke="' + gold + '" stroke-width="18"/>' +
      '<path d="M108 206 A74 74 0 0 1 170 168" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="262" cy="292" r="58" fill="none" stroke="' + gold + '" stroke-width="14"/>' +
      '<path d="M222 262 A50 50 0 0 1 264 242" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>';
  };

  /* ----- Brush set in a cup ------------------------------------------------ */
  O.brushes = function (ctx) {
    var set = [
      { a: -24, len: 120, handle: '#E7D3BD', tip: '#E8B9A8', kind: 'dome', w: 15 },
      { a: -12, len: 150, handle: '#C9967F', tip: '#F2E0D2', kind: 'flat', w: 15 },
      { a: 12,  len: 138, handle: '#C9967F', tip: '#F2E0D2', kind: 'point', w: 12 },
      { a: 24,  len: 108, handle: '#E7D3BD', tip: '#D9A894', kind: 'flat', w: 16 },
      { a: 0,   len: 166, handle: '#E7D3BD', tip: '#EFC9B8', kind: 'dome', w: 19 }
    ];
    var out = ctx.shadow(200, 78);
    set.forEach(function (b) {
      var yH = 340 - b.len, yF = yH - 28, w = b.w, shape;
      if (b.kind === 'flat') shape = '<path d="M' + (200 - w) + ' ' + yF + ' L' + (200 - w - 2) + ' ' + (yF - 26) + ' Q200 ' + (yF - 40) + ' ' + (200 + w + 2) + ' ' + (yF - 26) + ' L' + (200 + w) + ' ' + yF + ' Z"';
      else if (b.kind === 'point') shape = '<path d="M' + (200 - w) + ' ' + yF + ' C' + (200 - w - 3) + ' ' + (yF - 22) + ' 196 ' + (yF - 38) + ' 200 ' + (yF - 52) + ' C204 ' + (yF - 38) + ' ' + (200 + w + 3) + ' ' + (yF - 22) + ' ' + (200 + w) + ' ' + yF + ' Z"';
      else shape = '<path d="M' + (200 - w) + ' ' + yF + ' C' + (200 - w - 5) + ' ' + (yF - 30) + ' ' + (200 - w + 4) + ' ' + (yF - 48) + ' 200 ' + (yF - 48) + ' C' + (200 + w - 4) + ' ' + (yF - 48) + ' ' + (200 + w + 5) + ' ' + (yF - 30) + ' ' + (200 + w) + ' ' + yF + ' Z"';
      out += '<g transform="rotate(' + b.a + ' 200 340)">' +
        '<rect x="196" y="' + yH + '" width="8" height="' + (b.len + 12) + '" rx="4" fill="' + b.handle + '"/>' +
        '<rect x="196.5" y="' + yH + '" width="2" height="' + (b.len) + '" fill="#fff" opacity=".4"/>' +
        '<rect x="' + (200 - w + 2) + '" y="' + yF + '" width="' + (w * 2 - 4) + '" height="30" rx="3" fill="' + ctx.gold() + '"/>' +
        shape + ' fill="' + b.tip + '"/>' +
        shape + ' fill="#FBF3EA" opacity=".5" transform="translate(0 0)"/>' +
        '</g>';
    });
    out += '<rect x="138" y="328" width="124" height="72" rx="10" fill="' + ctx.ivory() + '"/>' +
      '<rect x="144" y="338" width="6" height="54" rx="3" fill="#fff" opacity=".7"/>' +
      '<rect x="134" y="320" width="132" height="14" rx="6" fill="' + ctx.gold() + '"/>' +
      ctx.text(200, 370, 'LUX &amp; LUSH', 8, '#8C6B35', .16) +
      '<rect x="182" y="376" width="36" height=".8" fill="#B8924E"/>';
    return out;
  };

  /* ----- Blending sponge duo ---------------------------------------------- */
  O.sponge = function (ctx) {
    function egg(cx, cy, s, rot, c, seed) {
      var g = ctx.rad('sp' + seed, [[0, L(c, .45)], [.6, c], [1, D(c, .18)]], .35, .3, .8);
      var rnd = A.rng(seed), dots = '';
      for (var i = 0; i < 46; i++) {
        var a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * .9;
        dots += '<circle cx="' + (Math.cos(a) * r * 48).toFixed(1) + '" cy="' + (8 + Math.sin(a) * r * 58).toFixed(1) + '" r="' + (.8 + rnd() * 1.4).toFixed(1) + '" fill="' + D(c, .3) + '" opacity="' + (.12 + rnd() * .18).toFixed(2) + '"/>';
      }
      return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ') scale(' + s + ')">' +
        '<path d="M0 -66 C36 -66 54 -22 54 18 C54 56 30 72 0 72 C-30 72 -54 56 -54 18 C-54 -22 -36 -66 0 -66 Z" fill="' + g + '"/>' + dots +
        '<ellipse cx="-18" cy="-16" rx="13" ry="22" fill="#fff" opacity=".28" transform="rotate(-18 -18 -16)"/></g>';
    }
    return ctx.shadow(148, 58) + ctx.shadow(262, 54) + egg(148, 330, 1, -14, '#F2B3B0', 21) + egg(262, 336, .92, 16, '#F7CFB2', 22);
  };

  /* ----- Handheld mirror -------------------------------------------------- */
  O.mirror = function (ctx) {
    var glass = ctx.lin('mg', [[0, '#FFFFFF'], [.42, '#E8EEF1'], [.55, '#CCD7DC'], [1, '#F3F6F8']], 0, 0, 1, 1);
    var clip = ctx.add('clipg', '<clipPath id="__ID__"><circle cx="200" cy="196" r="84"/></clipPath>');
    return ctx.shadow(200, 40) +
      '<rect x="184" y="278" width="32" height="122" rx="16" fill="' + ctx.gold() + '"/>' +
      '<rect x="191" y="300" width="4" height="86" rx="2" fill="#fff" opacity=".45"/>' +
      '<circle cx="200" cy="196" r="98" fill="' + ctx.goldR() + '"/>' +
      '<circle cx="200" cy="196" r="84" fill="' + glass + '"/>' +
      '<g clip-path="' + clip + '"><path d="M120 252 L210 108 L254 108 L162 272 Z" fill="#fff" opacity=".6"/></g>' +
      '<circle cx="200" cy="196" r="84" fill="none" stroke="#8C6A31" stroke-opacity=".5" stroke-width="2"/>' +
      '<circle cx="200" cy="196" r="93" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>';
  };

  /* ----- Satin makeup pouch ----------------------------------------------- */
  O.pouch = function (ctx, p) {
    var c = p.color || '#E8B7A5';
    var sat = ctx.lin('sat', [[0, D(c, .22)], [.22, L(c, .28)], [.5, c], [.78, L(c, .38)], [1, D(c, .25)]]);
    var teeth = '';
    for (var i = 0; i < 26; i++) teeth += '<line x1="' + (106 + i * 7.4).toFixed(1) + '" y1="244" x2="' + (106 + i * 7.4).toFixed(1) + '" y2="252" stroke="#7A5A28" stroke-opacity=".45" stroke-width="1.6"/>';
    return ctx.shadow(200, 124) +
      '<path d="M92 400 Q86 400 87 390 L96 268 Q98 252 114 252 L286 252 Q302 252 304 268 L313 390 Q314 400 308 400 Z" fill="' + sat + '"/>' +
      '<path d="M118 262 C150 300 160 350 150 396 L176 396 C186 350 178 296 148 262 Z" fill="#fff" opacity=".18"/>' +
      '<path d="M232 262 C250 310 270 350 276 396 L292 396 C284 346 262 300 246 262 Z" fill="#fff" opacity=".12"/>' +
      '<rect x="92" y="238" width="216" height="20" rx="6" fill="' + ctx.gold() + '"/>' + teeth +
      '<rect x="92" y="238" width="216" height="4" rx="2" fill="#fff" opacity=".4"/>' +
      '<rect x="290" y="236" width="18" height="26" rx="5" fill="' + ctx.goldV() + '"/>' +
      '<circle cx="299" cy="272" r="6" fill="none" stroke="#B8924E" stroke-width="2.5"/>' +
      '<rect x="234" y="350" width="54" height="30" rx="2" fill="#FFF9F0"/>' +
      ctx.text(261, 368, 'LUX &amp; LUSH', 6.4, '#8C6B35', .14);
  };

  /* ----- Ribboned gift box ------------------------------------------------ */
  O.giftbox = function (ctx) {
    var rib = ctx.lin('rib', [[0, '#B98E47'], [.5, '#EBD2A0'], [1, '#B98E47']]);
    var bodyG = ctx.lin('bx', [[0, '#EADCC8'], [.3, '#FFFAF1'], [1, '#E4D2B8']]);
    var lidG = ctx.lin('lid', [[0, '#F6E7D6'], [.3, '#FFFFFF'], [1, '#EFDFCB']]);
    return ctx.shadow(200, 124) +
      '<rect x="94" y="288" width="212" height="112" rx="4" fill="' + bodyG + '"/>' +
      '<rect x="86" y="246" width="228" height="46" rx="4" fill="' + lidG + '"/>' +
      '<rect x="86" y="288" width="228" height="5" fill="#7A5A28" opacity=".16"/>' +
      '<rect x="184" y="246" width="32" height="154" fill="' + rib + '"/>' +
      '<path d="M200 246 C150 192 108 216 126 246 C140 264 186 254 200 246 Z" fill="' + rib + '"/>' +
      '<path d="M200 246 C250 192 292 216 274 246 C260 264 214 254 200 246 Z" fill="' + rib + '"/>' +
      '<path d="M196 238 C174 222 150 224 140 238" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>' +
      '<path d="M192 252 L166 304 L184 296 L194 312 Z" fill="' + rib + '"/>' +
      '<path d="M208 252 L234 304 L216 296 L206 312 Z" fill="' + rib + '"/>' +
      '<rect x="187" y="234" width="26" height="24" rx="7" fill="' + ctx.gold() + '"/>' +
      '<path d="M326 150 L331 166 L347 171 L331 176 L326 192 L321 176 L305 171 L321 166 Z" fill="#fff" opacity=".9"/>' +
      '<path d="M92 128 L95 138 L105 141 L95 144 L92 154 L89 144 L79 141 L89 138 Z" fill="#fff" opacity=".8"/>' +
      ctx.text(110, 270, 'LUX &amp; LUSH', 7, '#8C6B35', .16);
  };
})(window.LL = window.LL || {});

/* ==========================================================================
   LUX & LUSH — PRODUCT ART (core)
   Draws soft studio-style packshot illustrations as inline SVG. Used for demo
   products that do not have a photo yet. When a product gets an `image`, the
   photo is used instead and this is ignored.
   Canvas: 400 x 500, objects stand on y = 400 and are centred on x = 200.
   ========================================================================== */
(function (LL) {
  'use strict';

  var A = LL.art = LL.art || {};
  A.objects = {};
  var counter = 0;

  /* ---- colour helpers -------------------------------------------------- */
  function toRgb(hex) {
    hex = String(hex).replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
    var v = parseInt(hex, 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }
  function toHex(r, g, b) {
    return '#' + [r, g, b].map(function (x) {
      return Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0');
    }).join('');
  }
  function mix(a, b, t) {
    var x = toRgb(a), y = toRgb(b);
    return toHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
  }
  A.mix = mix;
  A.lighten = function (c, t) { return mix(c, '#ffffff', t); };
  A.darken = function (c, t) { return mix(c, '#2a1710', t); };

  /* Small deterministic random generator so art never changes between loads. */
  A.rng = function (seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /* ---- drawing context (unique ids per svg) ---------------------------- */
  function makeCtx() {
    var base = 'll' + (++counter);
    var defs = [];
    var memo = {};
    var ctx = {
      defs: defs,
      ref: function (name) { return 'url(#' + base + '-' + name + ')'; },
      add: function (name, xml) { defs.push(xml.replace('__ID__', base + '-' + name)); return ctx.ref(name); },
      stops: function (list) {
        return list.map(function (s) {
          return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>';
        }).join('');
      },
      lin: function (name, list, x1, y1, x2, y2) {
        if (memo[name]) return memo[name];
        return (memo[name] = ctx.add(name, '<linearGradient id="__ID__" x1="' + (x1 || 0) + '" y1="' + (y1 || 0) + '" x2="' + (x2 == null ? 1 : x2) + '" y2="' + (y2 || 0) + '">' + ctx.stops(list) + '</linearGradient>'));
      },
      rad: function (name, list, cx, cy, r) {
        if (memo[name]) return memo[name];
        return (memo[name] = ctx.add(name, '<radialGradient id="__ID__" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .5 : cy) + '" r="' + (r == null ? .5 : r) + '">' + ctx.stops(list) + '</radialGradient>'));
      },
      /* Metallic gradients shared by all gold parts */
      gold: function () {
        return ctx.lin('gold', [[0, '#F6E6BC'], [.22, '#DDBD80'], [.5, '#A98040'], [.78, '#E8CD93'], [1, '#B38C4A']]);
      },
      goldV: function () {
        return ctx.lin('goldv', [[0, '#F3DFAE'], [.45, '#C9A15C'], [1, '#9C7439']], 0, 0, 0, 1);
      },
      goldR: function () {
        return ctx.rad('goldr', [[0, '#F9EBC6'], [.55, '#D2AE69'], [1, '#98712F']], .35, .3, .75);
      },
      ivory: function () {
        return ctx.lin('ivory', [[0, '#EADCC8'], [.22, '#FFFAF1'], [.6, '#F6EBDC'], [1, '#DECBB1']]);
      },
      blur: function (std) {
        var k = 'blur' + std;
        if (memo[k]) return memo[k];
        return (memo[k] = ctx.add(k, '<filter id="__ID__" x="-40%" y="-150%" width="180%" height="400%"><feGaussianBlur stdDeviation="' + std + '"/></filter>'));
      },
      /* Soft contact shadow under an object. */
      shadow: function (cx, rx, cy, ry, o) {
        cy = cy == null ? 402 : cy; ry = ry == null ? 9 : ry; o = o == null ? .3 : o;
        return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#5b3a25" opacity="' + o + '" filter="' + ctx.blur(5) + '"/>' +
               '<ellipse cx="' + cx + '" cy="' + (cy - 1) + '" rx="' + (rx * .72) + '" ry="' + (ry * .38) + '" fill="#3b2418" opacity=".28" filter="' + ctx.blur(2) + '"/>';
      },
      /* Tiny serif label printed on packaging. */
      text: function (x, y, str, size, color, spacing, weight) {
        return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + color + '" style="font:' + (weight || 500) + ' ' + size + 'px/1 var(--font-display,Georgia,serif);letter-spacing:' + (spacing == null ? .14 : spacing) + 'em">' + str + '</text>';
      }
    };
    return ctx;
  }
  A.makeCtx = makeCtx;

  /* ---- backdrops -------------------------------------------------------- */
  var BG = {
    peach: ['#FDECE0', '#F6CFB8'],
    blush: ['#FCEAE5', '#F2CDC6'],
    cream: ['#FDF7EC', '#EFDFC7'],
    sand:  ['#F6E9D9', '#E5CEB1'],
    ivory: ['#FFFBF4', '#F3E6D5']
  };
  A.backgrounds = Object.keys(BG);

  function backdrop(ctx, name) {
    var c = BG[name] || BG.peach;
    var fill = ctx.lin('bg', [[0, c[0]], [1, c[1]]], 0, 0, 0, 1);
    var glow = ctx.rad('glow', [[0, '#ffffff', .8], [1, '#ffffff', 0]], .5, .5, .5);
    var floor = ctx.lin('floor', [[0, '#ffffff', 0], [1, '#8b5e3c', .12]], 0, 0, 0, 1);
    return '<rect width="400" height="500" fill="' + fill + '"/>' +
           '<ellipse cx="200" cy="236" rx="200" ry="215" fill="' + glow + '"/>' +
           '<rect y="398" width="400" height="102" fill="' + floor + '"/>' +
           '<rect y="397" width="400" height="1.4" fill="#ffffff" opacity=".6"/>';
  }

  /* ---- public: render one product --------------------------------------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  A.render = function (spec, opt) {
    opt = opt || {};
    var ctx = makeCtx();
    var gen = A.objects[spec.type] || A.objects.jar;
    var body = backdrop(ctx, spec.bg) + gen(ctx, spec);
    var a11y = opt.label
      ? 'role="img" aria-label="' + esc(opt.label) + '"'
      : 'aria-hidden="true" focusable="false"';
    return '<svg class="art ' + (opt.cls || '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" ' + a11y + '>' +
           '<defs>' + ctx.defs.join('') + '</defs>' + body + '</svg>';
  };

  /* Convenience: render art for a catalog product (or null if it has none). */
  A.forProduct = function (p, opt) {
    return p && p.art ? A.render(p.art, opt) : '';
  };
})(window.LL = window.LL || {});

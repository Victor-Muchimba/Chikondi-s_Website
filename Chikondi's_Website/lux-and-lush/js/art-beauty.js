/* ==========================================================================
   LUX & LUSH — PRODUCT ART: makeup, skincare and fragrance packaging
   Each generator draws one object centred on x=200 and standing on y=400.
   ========================================================================== */
(function (LL) {
  'use strict';
  var A = LL.art, O = A.objects;
  var L = A.lighten, D = A.darken;

  function glassOverlay(ctx) {
    return ctx.lin('glass', [[0, '#fff', .6], [.1, '#fff', .12], [.55, '#fff', .02], [.9, '#fff', .14], [1, '#fff', .5]]);
  }
  function cream(ctx) {
    return ctx.lin('cream', [[0, '#EBDDC9'], [.5, '#FFFAF2'], [1, '#E2D0B8']]);
  }
  function labelPlate(ctx, x, y, w, h, top, bottom) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#FFF9F0" opacity=".96"/>' +
           '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="1" fill="none" stroke="' + ctx.gold() + '" stroke-width=".8"/>' +
           ctx.text(x + w / 2, y + h * .42, top, 7.5, '#8C6B35', .16) +
           '<rect x="' + (x + w / 2 - 14) + '" y="' + (y + h * .52) + '" width="28" height=".8" fill="#B8924E"/>' +
           ctx.text(x + w / 2, y + h * .72, bottom, 5.5, '#8C6B35', .2, 400);
  }

  /* ----- Foundation (pump bottle) ----------------------------------------- */
  O.pump = function (ctx, p) {
    var c = p.color || '#D5A67E';
    var liquid = ctx.lin('liq', [[0, L(c, .25)], [.45, c], [1, D(c, .18)]]);
    return ctx.shadow(200, 68) +
      '<rect x="148" y="262" width="104" height="138" rx="16" fill="' + L(c, .8) + '" opacity=".5"/>' +
      '<rect x="154" y="292" width="92" height="102" rx="11" fill="' + liquid + '"/>' +
      '<ellipse cx="200" cy="292" rx="46" ry="3.2" fill="' + L(c, .45) + '" opacity=".8"/>' +
      '<rect x="148" y="262" width="104" height="138" rx="16" fill="' + glassOverlay(ctx) + '"/>' +
      '<rect x="158" y="272" width="6" height="116" rx="3" fill="#fff" opacity=".5"/>' +
      '<rect x="184" y="246" width="32" height="18" rx="3" fill="' + L(c, .7) + '" opacity=".7"/>' +
      '<rect x="176" y="224" width="48" height="24" rx="3" fill="' + ctx.gold() + '"/>' +
      '<rect x="176" y="224" width="48" height="4" rx="2" fill="#fff" opacity=".35"/>' +
      '<rect x="192" y="194" width="16" height="32" fill="' + cream(ctx) + '"/>' +
      '<rect x="172" y="168" width="58" height="28" rx="9" fill="' + cream(ctx) + '"/>' +
      '<rect x="224" y="174" width="34" height="11" rx="5" fill="' + cream(ctx) + '"/>' +
      '<rect x="178" y="172" width="40" height="4" rx="2" fill="#fff" opacity=".6"/>' +
      labelPlate(ctx, 168, 324, 64, 52, 'LUX &amp; LUSH', p.label || 'FOUNDATION');
  };

  /* ----- Blush compact (flat lay, open) ----------------------------------- */
  O.compact = function (ctx, p) {
    var c = p.color || '#E58C96';
    var pan = ctx.rad('pan', [[0, L(c, .32)], [.65, c], [1, D(c, .2)]], .4, .35, .75);
    var mirror = ctx.lin('mir', [[0, '#FFFFFF'], [.4, '#E6EDF0'], [.55, '#CFD9DE'], [1, '#F2F6F7']], 0, 0, 1, 1);
    var clip = ctx.add('clipm', '<clipPath id="__ID__"><circle cx="200" cy="150" r="86"/></clipPath>');
    return '<ellipse cx="207" cy="160" rx="96" ry="96" fill="#5b3a25" opacity=".18" filter="' + ctx.blur(7) + '"/>' +
      '<ellipse cx="208" cy="316" rx="104" ry="104" fill="#5b3a25" opacity=".24" filter="' + ctx.blur(8) + '"/>' +
      '<circle cx="200" cy="150" r="98" fill="' + ctx.goldR() + '"/>' +
      '<circle cx="200" cy="150" r="86" fill="' + mirror + '"/>' +
      '<g clip-path="' + clip + '"><path d="M118 130 L205 52 L232 72 L142 160 Z" fill="#fff" opacity=".5"/></g>' +
      '<circle cx="200" cy="150" r="86" fill="none" stroke="#8C6A31" stroke-opacity=".5" stroke-width="1.5"/>' +
      '<rect x="184" y="190" width="32" height="18" rx="5" fill="' + ctx.goldV() + '"/>' +
      '<circle cx="200" cy="300" r="104" fill="' + ctx.goldR() + '"/>' +
      '<circle cx="200" cy="300" r="93" fill="#8C6A31" opacity=".55"/>' +
      '<circle cx="200" cy="300" r="88" fill="' + D(c, .28) + '"/>' +
      '<circle cx="200" cy="300" r="84" fill="' + pan + '"/>' +
      '<circle cx="200" cy="300" r="62" fill="none" stroke="' + L(c, .5) + '" stroke-opacity=".55" stroke-width="1.6"/>' +
      '<circle cx="200" cy="300" r="40" fill="none" stroke="' + L(c, .5) + '" stroke-opacity=".5" stroke-width="1.6"/>' +
      '<circle cx="200" cy="300" r="5" fill="' + L(c, .55) + '" opacity=".6"/>' +
      '<path d="M120 252 A92 92 0 0 1 188 208" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>';
  };

  /* ----- Eyeshadow palette (flat lay, open) ------------------------------- */
  O.palette = function (ctx, p) {
    var cols = p.colors || ['#F3DCC6', '#E7C3A0', '#D6A279', '#C08357', '#9C5E3F', '#6E3F2B', '#F0D2C2', '#E2AE98', '#CE8C79', '#E6C27A', '#C79A47', '#8B5A3C'];
    var mirror = ctx.lin('mir', [[0, '#FFFFFF'], [.4, '#E6EDF0'], [.55, '#CFD9DE'], [1, '#F2F6F7']], 0, 0, 1, 1);
    var clip = ctx.add('clipp', '<clipPath id="__ID__"><rect x="86" y="96" width="228" height="132" rx="5"/></clipPath>');
    var rnd = A.rng(7);
    var pans = '';
    for (var r = 0; r < 2; r++) {
      for (var k = 0; k < 6; k++) {
        var i = r * 6 + k, x = 91 + k * 37.2, y = 259 + r * 64, col = cols[i % cols.length];
        pans += '<rect x="' + x + '" y="' + y + '" width="32" height="58" rx="4" fill="' + col + '"/>' +
                '<rect x="' + x + '" y="' + y + '" width="32" height="26" rx="4" fill="#fff" opacity=".16"/>';
        if (i >= 9) {
          for (var s = 0; s < 9; s++) {
            pans += '<circle cx="' + (x + 4 + rnd() * 24).toFixed(1) + '" cy="' + (y + 4 + rnd() * 50).toFixed(1) + '" r="' + (.7 + rnd() * .9).toFixed(1) + '" fill="#fff" opacity="' + (.35 + rnd() * .4).toFixed(2) + '"/>';
          }
        }
      }
    }
    return '<g transform="rotate(-4 200 260)">' +
      '<rect x="76" y="86" width="248" height="316" rx="14" fill="#5b3a25" opacity=".24" filter="' + ctx.blur(8) + '" transform="translate(5 10)"/>' +
      '<rect x="76" y="86" width="248" height="152" rx="10" fill="' + ctx.goldV() + '"/>' +
      '<rect x="86" y="96" width="228" height="132" rx="5" fill="' + mirror + '"/>' +
      '<g clip-path="' + clip + '"><path d="M120 228 L210 90 L246 90 L156 228 Z" fill="#fff" opacity=".5"/></g>' +
      '<rect x="150" y="234" width="100" height="14" rx="4" fill="' + ctx.gold() + '"/>' +
      '<rect x="76" y="244" width="248" height="152" rx="10" fill="' + ctx.goldV() + '"/>' +
      '<rect x="86" y="254" width="228" height="132" rx="5" fill="#6F4E36"/>' +
      pans + '</g>';
  };

  /* ----- Mascara (tube standing, wand lying in front) ---------------------- */
  O.mascara = function (ctx, p) {
    var rnd = A.rng(11), bristles = '';
    for (var i = 0; i < 20; i++) {
      var x = 118 + i * 2.7, a = (rnd() - .5) * .5, len = 9 - Math.abs(i - 10) * .12;
      bristles += '<line x1="' + x.toFixed(1) + '" y1="' + (-len).toFixed(1) + '" x2="' + (x + a * 6).toFixed(1) + '" y2="' + len.toFixed(1) + '" stroke="#2A1D17" stroke-width="1.5" stroke-linecap="round"/>';
    }
    return ctx.shadow(160, 52) +
      '<rect x="131" y="296" width="58" height="104" rx="6" fill="' + ctx.ivory() + '"/>' +
      '<rect x="131" y="290" width="58" height="9" rx="2" fill="' + ctx.gold() + '"/>' +
      '<rect x="131" y="170" width="58" height="124" rx="9" fill="' + ctx.gold() + '"/>' +
      '<rect x="139" y="180" width="5" height="104" rx="2.5" fill="#fff" opacity=".4"/>' +
      ctx.text(160, 344, 'LUX &amp; LUSH', 6.5, '#8C6B35', .14) +
      '<rect x="148" y="350" width="24" height=".8" fill="#B8924E"/>' +
      ctx.text(160, 362, p.label || 'MASCARA', 5.6, '#8C6B35', .2, 400) +
      '<g transform="translate(206 444) rotate(-7)">' +
        '<ellipse cx="60" cy="9" rx="70" ry="5" fill="#5b3a25" opacity=".22" filter="' + ctx.blur(3) + '"/>' +
        '<rect x="0" y="-4" width="118" height="8" rx="4" fill="' + ctx.gold() + '"/>' +
        '<line x1="116" y1="0" x2="172" y2="0" stroke="#3A2A22" stroke-width="2"/>' + bristles +
      '</g>';
  };

  /* ----- Lip oil / gloss -------------------------------------------------- */
  O.gloss = function (ctx, p) {
    var c = p.color || '#F1A58F';
    var liquid = ctx.lin('liq', [[0, L(c, .3)], [.5, c], [1, D(c, .15)]]);
    return ctx.shadow(200, 46) +
      '<rect x="176" y="232" width="48" height="168" rx="12" fill="' + L(c, .85) + '" opacity=".55"/>' +
      '<rect x="181" y="268" width="38" height="126" rx="9" fill="' + liquid + '"/>' +
      '<rect x="176" y="232" width="48" height="168" rx="12" fill="' + glassOverlay(ctx) + '"/>' +
      '<rect x="184" y="276" width="5" height="100" rx="2.5" fill="#fff" opacity=".6"/>' +
      '<rect x="170" y="150" width="60" height="88" rx="9" fill="' + ctx.gold() + '"/>' +
      '<rect x="170" y="176" width="60" height="3" fill="#fff" opacity=".3"/>' +
      '<rect x="170" y="212" width="60" height="3" fill="#7A5A28" opacity=".3"/>' +
      '<rect x="178" y="158" width="5" height="72" rx="2.5" fill="#fff" opacity=".4"/>' +
      '<path d="M238 430 C252 418 288 420 302 430 C306 438 282 444 264 442 C246 440 234 438 238 430 Z" fill="' + c + '" opacity=".85"/>' +
      '<ellipse cx="268" cy="428" rx="20" ry="3.5" fill="#fff" opacity=".55"/>';
  };

  /* ----- Serum dropper bottle --------------------------------------------- */
  O.dropper = function (ctx, p) {
    var c = p.color || '#E9B96E';
    var amber = ctx.lin('amber', [[0, D(c, .25)], [.2, L(c, .15)], [.5, c], [.85, D(c, .3)], [1, D(c, .45)]]);
    return ctx.shadow(200, 70) +
      '<rect x="146" y="232" width="108" height="168" rx="22" fill="' + amber + '"/>' +
      '<rect x="178" y="212" width="44" height="26" rx="4" fill="' + D(c, .35) + '"/>' +
      '<rect x="156" y="244" width="7" height="140" rx="3.5" fill="#fff" opacity=".5"/>' +
      '<rect x="146" y="232" width="108" height="168" rx="22" fill="' + glassOverlay(ctx) + '" opacity=".6"/>' +
      '<rect x="170" y="188" width="60" height="28" rx="4" fill="' + ctx.gold() + '"/>' +
      '<g stroke="#7A5A28" stroke-opacity=".28" stroke-width="1"><line x1="178" y1="190" x2="178" y2="214"/><line x1="186" y1="190" x2="186" y2="214"/><line x1="194" y1="190" x2="194" y2="214"/><line x1="202" y1="190" x2="202" y2="214"/><line x1="210" y1="190" x2="210" y2="214"/><line x1="218" y1="190" x2="218" y2="214"/></g>' +
      '<rect x="182" y="120" width="36" height="72" rx="18" fill="' + cream(ctx) + '"/>' +
      '<rect x="188" y="132" width="5" height="44" rx="2.5" fill="#fff" opacity=".7"/>' +
      labelPlate(ctx, 162, 292, 76, 84, 'LUX &amp; LUSH', p.label || 'FACE SERUM');
  };

  /* ----- Cream jar -------------------------------------------------------- */
  O.jar = function (ctx, p) {
    var rnd = A.rng(3), swirl = '';
    swirl += '<ellipse cx="318" cy="396" rx="34" ry="9" fill="#FFFDF8"/>' +
             '<ellipse cx="318" cy="388" rx="27" ry="8" fill="#FFFBF2"/>' +
             '<ellipse cx="318" cy="380" rx="19" ry="7" fill="#FFFDF8"/>' +
             '<path d="M318 366 C324 372 322 377 318 378 C314 377 312 372 318 366 Z" fill="#FFFFFF"/>' +
             '<ellipse cx="312" cy="383" rx="8" ry="2" fill="#E9DBC6" opacity=".5"/>';
    return ctx.shadow(176, 94) + ctx.shadow(318, 38, 402, 6, .2) + swirl +
      '<rect x="94" y="308" width="164" height="92" rx="16" fill="' + ctx.ivory() + '"/>' +
      '<rect x="102" y="318" width="6" height="72" rx="3" fill="#fff" opacity=".7"/>' +
      '<rect x="90" y="258" width="172" height="54" rx="9" fill="' + ctx.gold() + '"/>' +
      '<rect x="90" y="258" width="172" height="5" rx="2.5" fill="#fff" opacity=".4"/>' +
      '<rect x="90" y="304" width="172" height="5" fill="#7A5A28" opacity=".3"/>' +
      '<rect x="100" y="268" width="5" height="36" rx="2.5" fill="#fff" opacity=".4"/>' +
      '<g>' + labelPlate(ctx, 126, 322, 100, 66, 'LUX &amp; LUSH', p.label || 'CLOUD CREAM') + '</g>';
  };

  /* ----- Squeeze tube (stands on its cap) --------------------------------- */
  O.tube = function (ctx, p) {
    var c = p.color || '#F6E6D4', acc = p.accent || '#C99B5B';
    var body = ctx.lin('tubeb', [[0, D(c, .12)], [.2, L(c, .5)], [.55, c], [1, D(c, .16)]]);
    var ridges = '';
    for (var i = 0; i < 9; i++) ridges += '<line x1="152" y1="' + (143 + i * 2.4) + '" x2="248" y2="' + (143 + i * 2.4) + '" stroke="' + D(c, .35) + '" stroke-opacity=".35" stroke-width=".9"/>';
    return ctx.shadow(200, 64) +
      '<path d="M172 364 C168 346 152 340 152 320 L152 164 L248 164 L248 320 C248 340 232 346 228 364 Z" fill="' + body + '"/>' +
      '<rect x="150" y="140" width="100" height="26" rx="3" fill="' + D(c, .1) + '"/>' + ridges +
      '<rect x="172" y="362" width="56" height="38" rx="6" fill="' + ctx.gold() + '"/>' +
      '<rect x="172" y="362" width="56" height="4" fill="#fff" opacity=".35"/>' +
      '<rect x="162" y="182" width="6" height="140" rx="3" fill="#fff" opacity=".5"/>' +
      '<path d="M200 214 C194 224 194 232 200 238 C206 232 206 224 200 214 Z" fill="' + acc + '" opacity=".85"/>' +
      ctx.text(200, 266, 'LUX &amp; LUSH', 10, D(acc, .15), .16) +
      '<rect x="178" y="274" width="44" height="1" fill="' + acc + '"/>' +
      ctx.text(200, 292, p.label || 'CLEANSING GEL', 6.5, D(acc, .15), .2, 400);
  };

  /* ----- Spray bottle (face mist / body mist) ----------------------------- */
  O.mist = function (ctx, p) {
    var c = p.color || '#F2C3BF', w = p.wide ? 58 : 48;
    var x0 = 200 - w, x1 = 200 + w;
    var liquid = ctx.lin('liq', [[0, D(c, .1)], [.18, L(c, .4)], [.55, c], [1, D(c, .22)]]);
    var dots = '';
    var rnd = A.rng(5);
    for (var i = 0; i < 14; i++) dots += '<circle cx="' + (150 - rnd() * 46).toFixed(1) + '" cy="' + (140 + (rnd() - .5) * 38).toFixed(1) + '" r="' + (.8 + rnd() * 1.6).toFixed(1) + '" fill="#fff" opacity="' + (.35 + rnd() * .4).toFixed(2) + '"/>';
    return ctx.shadow(200, w + 18) +
      '<path d="M' + x0 + ' 240 Q' + x0 + ' 214 ' + (x0 + 24) + ' 212 L' + (x1 - 24) + ' 212 Q' + x1 + ' 214 ' + x1 + ' 240 L' + x1 + ' 390 Q' + x1 + ' 400 ' + (x1 - 10) + ' 400 L' + (x0 + 10) + ' 400 Q' + x0 + ' 400 ' + x0 + ' 390 Z" fill="' + liquid + '"/>' +
      '<rect x="' + (x0 + 10) + '" y="228" width="6" height="150" rx="3" fill="#fff" opacity=".55"/>' +
      '<path d="M' + x0 + ' 240 Q' + x0 + ' 214 ' + (x0 + 24) + ' 212 L' + (x1 - 24) + ' 212 Q' + x1 + ' 214 ' + x1 + ' 240 L' + x1 + ' 390 Q' + x1 + ' 400 ' + (x1 - 10) + ' 400 L' + (x0 + 10) + ' 400 Q' + x0 + ' 400 ' + x0 + ' 390 Z" fill="' + glassOverlay(ctx) + '"/>' +
      '<rect x="176" y="186" width="48" height="30" rx="4" fill="' + ctx.gold() + '"/>' +
      '<rect x="176" y="186" width="48" height="4" rx="2" fill="#fff" opacity=".35"/>' +
      '<rect x="186" y="152" width="28" height="38" rx="3" fill="' + cream(ctx) + '"/>' +
      '<rect x="178" y="138" width="44" height="18" rx="6" fill="' + cream(ctx) + '"/>' +
      '<rect x="168" y="143" width="14" height="7" rx="3" fill="' + ctx.gold() + '"/>' + dots +
      labelPlate(ctx, 200 - 36, 268, 72, 86, 'LUX &amp; LUSH', p.label || (p.wide ? 'BODY MIST' : 'FACE MIST'));
  };

  /* ----- Perfume: rectangular bottle with box, or round bottle ------------ */
  O.perfume = function (ctx, p) {
    var c = p.color || '#E1A09B';
    var liquid = ctx.lin('liq', [[0, L(c, .3)], [.5, c], [1, D(c, .2)]]);
    var box = ctx.lin('box', [[0, '#EADCC8'], [.3, '#FFFAF1'], [1, '#E4D2B8']]);
    if (p.shape === 'round') {
      return ctx.shadow(200, 92) +
        '<circle cx="200" cy="316" r="86" fill="' + L(c, .8) + '" opacity=".55"/>' +
        '<circle cx="200" cy="320" r="78" fill="' + liquid + '"/>' +
        '<circle cx="200" cy="316" r="86" fill="' + ctx.rad('sph', [[0, '#fff', .55], [.35, '#fff', .05], [.8, '#fff', .02], [1, '#fff', .45]], .32, .28, .8) + '"/>' +
        '<path d="M142 270 A70 70 0 0 1 188 240" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="184" y="224" width="32" height="22" fill="' + L(c, .7) + '" opacity=".7"/>' +
        '<rect x="176" y="208" width="48" height="18" rx="3" fill="' + ctx.gold() + '"/>' +
        '<rect x="170" y="144" width="60" height="68" rx="12" fill="' + ctx.gold() + '"/>' +
        '<rect x="178" y="152" width="6" height="52" rx="3" fill="#fff" opacity=".45"/>' +
        '<ellipse cx="200" cy="322" rx="38" ry="30" fill="#FFF9F0" opacity=".95"/>' +
        '<ellipse cx="200" cy="322" rx="33" ry="25" fill="none" stroke="' + ctx.gold() + '" stroke-width=".8"/>' +
        ctx.text(200, 320, 'LUX &amp; LUSH', 7.5, '#8C6B35', .14) +
        ctx.text(200, 334, p.label || 'EAU DE PARFUM', 4.6, '#8C6B35', .18, 400);
    }
    return ctx.shadow(262, 50, 402, 8, .22) + ctx.shadow(176, 82) +
      '<rect x="232" y="206" width="92" height="194" rx="3" fill="' + box + '"/>' +
      '<rect x="232" y="206" width="92" height="5" fill="' + ctx.gold() + '"/>' +
      '<rect x="240" y="226" width="4" height="150" fill="#fff" opacity=".6"/>' +
      '<text x="288" y="360" transform="rotate(-90 288 360)" fill="#8C6B35" style="font:500 11px/1 var(--font-display,Georgia,serif);letter-spacing:.3em">LUX &amp; LUSH</text>' +
      '<rect x="116" y="252" width="120" height="148" rx="8" fill="' + L(c, .8) + '" opacity=".55"/>' +
      '<rect x="124" y="262" width="104" height="122" rx="4" fill="' + liquid + '"/>' +
      '<rect x="116" y="382" width="120" height="18" rx="5" fill="#fff" opacity=".6"/>' +
      '<rect x="116" y="252" width="120" height="148" rx="8" fill="' + glassOverlay(ctx) + '"/>' +
      '<rect x="128" y="266" width="6" height="104" rx="3" fill="#fff" opacity=".6"/>' +
      '<rect x="162" y="240" width="28" height="16" fill="' + L(c, .7) + '" opacity=".75"/>' +
      '<rect x="146" y="188" width="60" height="58" rx="5" fill="' + ctx.gold() + '"/>' +
      '<rect x="152" y="194" width="5" height="46" rx="2.5" fill="#fff" opacity=".45"/>' +
      '<rect x="146" y="188" width="60" height="4" rx="2" fill="#fff" opacity=".4"/>' +
      '<rect x="144" y="304" width="64" height="46" rx="2" fill="#FFF9F0" opacity=".96"/>' +
      '<rect x="148" y="308" width="56" height="38" rx="1" fill="none" stroke="' + ctx.gold() + '" stroke-width=".8"/>' +
      ctx.text(176, 324, 'LUX &amp; LUSH', 6.6, '#8C6B35', .14) +
      '<rect x="162" y="329" width="28" height=".8" fill="#B8924E"/>' +
      ctx.text(176, 339, p.label || 'EAU DE PARFUM', 4.6, '#8C6B35', .18, 400);
  };
})(window.LL = window.LL || {});

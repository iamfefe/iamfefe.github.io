/* 數應花園：共用美術（全部是自己畫的 SVG）、花語卡、音效。index.html 與 battle.html 共用。 */
(function () {
  'use strict';
  var A = window.GArt = {};

  /* ---------- 花的資料 ----------
     c: [亮, 主色, 深/描邊]；畫法參考「數應的花園系統風格」資料夾：多層花瓣、柔和漸層、深色描邊、葉脈，全部自己畫 */
  A.FLOWERS = {
    tulip:     { name: '鬱金香', rare: '普通', value: 30,  c: ['#ffd1d6', '#ff6b7d', '#c8384d'], core: '#ffd36b' },
    sunflower: { name: '向日葵', rare: '普通', value: 30,  c: ['#fff3a8', '#ffc531', '#c98410'], core: '#8a4b1f' },
    daisy:     { name: '雛菊',   rare: '普通', value: 30,  c: ['#ffffff', '#fff4f8', '#e3b9c8'], core: '#ffc531' },
    violet:    { name: '紫菀',   rare: '普通', value: 30,  c: ['#efe0ff', '#b07cf2', '#7340c0'], core: '#ffd34f' },
    carnation: { name: '康乃馨', rare: '普通', value: 30,  c: ['#ffe3ef', '#ff92c1', '#d0508c'], core: '#ff6fa8' },
    rose:      { name: '玫瑰',   rare: '稀有', value: 80,  c: ['#ff9aa8', '#e8304a', '#8f1426'], core: '#b0172f' },
    hydrangea: { name: '繡球花', rare: '稀有', value: 80,  c: ['#e6e4ff', '#8f97ff', '#5a5fc8'], core: '#ffffff' },
    rainbow:   { name: '彩虹花', rare: '傳說', value: 200, c: ['#fff', '#ff8a8a', '#c94f8a'], core: '#fff3a6' }
  };
  Object.keys(A.FLOWERS).forEach(function (k) { var F = A.FLOWERS[k]; F.petal = F.c[1]; F.petal2 = F.c[0]; });
  A.ORDER = ['tulip', 'sunflower', 'daisy', 'violet', 'carnation', 'rose', 'hydrangea', 'rainbow'];
  var RAINBOW = [['#ffd0d0', '#ff6b6b'], ['#ffe2c2', '#ff9f43'], ['#fff4b8', '#ffcf2e'], ['#d7f7d8', '#4fc96a'],
                 ['#d4ecff', '#3fa2f5'], ['#e6dcff', '#8a6cf7'], ['#ffd9ec', '#f26aa8'], ['#ffe0c7', '#ff8a3d']];

  /* 所有 SVG 共用的漸層，放在頁面上一個看不見的 <svg> 裡（url(#gd-…) 在同一頁都能用） */
  (function defs() {
    var g = '';
    function rad(id, a, b, c) {
      g += '<radialGradient id="' + id + '" cx="50%" cy="85%" r="85%"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>';
    }
    Object.keys(A.FLOWERS).forEach(function (k) { var c = A.FLOWERS[k].c; rad('gd-' + k, c[0], c[1], c[2]); });
    RAINBOW.forEach(function (c, i) { rad('gd-rb' + i, '#ffffff', c[0], c[1]); });
    g += '<linearGradient id="gd-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be07a"/><stop offset=".6" stop-color="#4fb548"/><stop offset="1" stop-color="#2f8a36"/></linearGradient>' +
      '<linearGradient id="gd-leaf2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcf63"/><stop offset="1" stop-color="#2b7d33"/></linearGradient>' +
      '<radialGradient id="gd-sun" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#b8743a"/><stop offset=".6" stop-color="#7a3f17"/><stop offset="1" stop-color="#4a230c"/></radialGradient>' +
      '<radialGradient id="gd-gold" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffd84a"/><stop offset="1" stop-color="#e09a12"/></radialGradient>' +
      '<linearGradient id="gd-weed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3df6a"/><stop offset=".55" stop-color="#6aa636"/><stop offset="1" stop-color="#3d6e22"/></linearGradient>' +
      '<linearGradient id="gd-weed2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fcf55"/><stop offset="1" stop-color="#355f1f"/></linearGradient>' +
      '<linearGradient id="gd-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a676"/><stop offset="1" stop-color="#a8623a"/></linearGradient>' +
      '<linearGradient id="gd-post" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e5aa7b"/><stop offset=".55" stop-color="#c47e50"/><stop offset="1" stop-color="#94532d"/></linearGradient>' +
      '<radialGradient id="gd-glow"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></radialGradient>';
    function put() {
      if (document.getElementById('gd-defs')) return;
      var d = document.createElement('div');
      d.innerHTML = '<svg id="gd-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + g + '</defs></svg>';
      document.body.insertBefore(d.firstChild, document.body.firstChild);
    }
    if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
  })();

  function n(x) { return Math.round(x * 10) / 10; }
  /* 尖頭花瓣：從 (cx,cy) 往 angle 方向長 len、寬 w */
  function petal(cx, cy, len, w, angle, fill, stroke, sw, round) {
    var t = round ? .75 : .95;
    var d = 'M0 0 C' + n(w * .9) + ' ' + n(-len * .25) + ' ' + n(w * .75) + ' ' + n(-len * t) + ' 0 ' + n(-len) +
      ' C' + n(-w * .75) + ' ' + n(-len * t) + ' ' + n(-w * .9) + ' ' + n(-len * .25) + ' 0 0Z';
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || .8) + '" stroke-linejoin="round" transform="translate(' + n(cx) + ' ' + n(cy) + ') rotate(' + n(angle) + ')"/>';
  }
  function ring(cx, cy, cnt, len, w, rot0, fill, stroke, sw, round) {
    var s = '';
    for (var i = 0; i < cnt; i++) s += petal(cx, cy, len, w, rot0 + i * 360 / cnt, typeof fill === 'function' ? fill(i) : fill, stroke, sw, round);
    return s;
  }
  function dots(cx, cy, r, cnt, col) {   // 花心的小點點
    var s = '';
    for (var i = 0; i < cnt; i++) { var a = i * 2.4, d = r * Math.sqrt((i + .5) / cnt); s += '<circle cx="' + n(cx + Math.cos(a) * d) + '" cy="' + n(cy + Math.sin(a) * d) + '" r="' + n(r * .1) + '" fill="' + col + '"/>'; }
    return s;
  }
  /* 一朵花頭，中心 (cx, cy)，大小 r */
  A.head = function (k, cx, cy, r) {
    var F = A.FLOWERS[k] || A.FLOWERS.tulip, G = 'url(#gd-' + k + ')', O = F.c[2], s = '', i, a;
    if (k === 'tulip') {   // 三片杯狀花瓣，前片最高
      var cup = function (dx, h, w, rot, op) {
        return '<path d="M' + n(cx + dx - w) + ' ' + n(cy - h * .15) + ' C' + n(cx + dx - w * 1.05) + ' ' + n(cy + r * .75) + ' ' + n(cx + dx + w * 1.05) + ' ' + n(cy + r * .75) + ' ' + n(cx + dx + w) + ' ' + n(cy - h * .15) +
          ' C' + n(cx + dx + w * .8) + ' ' + n(cy - h * .6) + ' ' + n(cx + dx + w * .3) + ' ' + n(cy - h) + ' ' + n(cx + dx) + ' ' + n(cy - h) +
          ' C' + n(cx + dx - w * .3) + ' ' + n(cy - h) + ' ' + n(cx + dx - w * .8) + ' ' + n(cy - h * .6) + ' ' + n(cx + dx - w) + ' ' + n(cy - h * .15) + 'Z" fill="' + G + '" stroke="' + O + '" stroke-width="1" transform="rotate(' + rot + ' ' + n(cx) + ' ' + n(cy + r * .6) + ')"' + (op ? ' opacity="' + op + '"' : '') + '/>';
      };
      s += cup(-r * .38, r * .85, r * .5, -14, .92) + cup(r * .38, r * .85, r * .5, 14, .92) + cup(0, r * 1.05, r * .55, 0);
      s += '<path d="M' + n(cx) + ' ' + n(cy - r * .85) + ' Q' + n(cx - r * .08) + ' ' + n(cy) + ' ' + n(cx) + ' ' + n(cy + r * .5) + '" stroke="#fff" stroke-width="' + n(r * .07) + '" fill="none" opacity=".55" stroke-linecap="round"/>';
      return s;
    }
    if (k === 'sunflower') {
      s += ring(cx, cy, 16, r * 1.05, r * .2, 11, G, O, .8);
      s += ring(cx, cy, 16, r * .9, r * .19, 0, 'url(#gd-sunflower)', O, .8);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .46) + '" fill="url(#gd-sun)" stroke="#4a230c" stroke-width="1"/>' + dots(cx, cy, r * .4, 18, '#d9a05b');
      return s;
    }
    if (k === 'daisy') {
      s += ring(cx, cy, 18, r, r * .14, 10, 'url(#gd-daisy)', O, .7, true);
      s += ring(cx, cy, 14, r * .82, r * .13, 0, '#fff', O, .7, true);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .32) + '" fill="url(#gd-gold)" stroke="#d08a10" stroke-width="1"/>' + dots(cx, cy, r * .28, 10, '#e39a1b');
      return s;
    }
    if (k === 'violet') {
      s += ring(cx, cy, 20, r, r * .1, 9, G, O, .6);
      s += ring(cx, cy, 14, r * .72, r * .11, 0, 'url(#gd-violet)', O, .6);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .25) + '" fill="url(#gd-gold)" stroke="#c98410" stroke-width=".8"/>' + dots(cx, cy, r * .22, 8, '#c98410');
      return s;
    }
    if (k === 'carnation') {   // 一圈圈鋸齒邊的皺褶花瓣
      [[1, 0], [.78, 15], [.56, 30], [.34, 8]].forEach(function (L) {
        var R = r * L[0], d = '';
        for (i = 0; i <= 28; i++) {
          a = (i / 28) * Math.PI * 2 + L[1] / 57.3; var rr = R * (i % 2 ? .86 : 1);
          d += (i ? ' L' : 'M') + n(cx + Math.cos(a) * rr) + ' ' + n(cy + Math.sin(a) * rr * .92);
        }
        s += '<path d="' + d + 'Z" fill="' + G + '" stroke="' + O + '" stroke-width=".8" stroke-linejoin="round"/>';
      });
      return s;
    }
    if (k === 'rose') {   // 外圈五瓣 + 中間捲起來的花心
      s += ring(cx, cy, 5, r * .95, r * .62, 0, G, O, 1, true);
      s += ring(cx, cy, 5, r * .7, r * .5, 36, G, O, 1, true);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .42) + '" fill="url(#gd-rose)" stroke="' + O + '" stroke-width="1"/>';
      s += '<path d="M' + n(cx - r * .3) + ' ' + n(cy + r * .05) + ' C' + n(cx - r * .3) + ' ' + n(cy - r * .35) + ' ' + n(cx + r * .32) + ' ' + n(cy - r * .3) + ' ' + n(cx + r * .25) + ' ' + n(cy + r * .05) +
        ' C' + n(cx + r * .2) + ' ' + n(cy + r * .28) + ' ' + n(cx - r * .12) + ' ' + n(cy + r * .22) + ' ' + n(cx - r * .1) + ' ' + n(cy) +
        ' C' + n(cx - r * .08) + ' ' + n(cy - r * .14) + ' ' + n(cx + r * .1) + ' ' + n(cy - r * .12) + ' ' + n(cx + r * .08) + ' ' + n(cy + r * .04) + '" fill="none" stroke="' + O + '" stroke-width="' + n(r * .07) + '" stroke-linecap="round"/>';
      return s;
    }
    if (k === 'hydrangea') {   // 很多四瓣小花擠成一球
      var pts = [[0, 0], [-.48, -.28], [.48, -.28], [-.55, .25], [.55, .25], [0, -.58], [0, .55], [-.25, .3], [.25, .3], [-.25, -.32], [.25, -.32], [-.75, 0], [.75, 0]];
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .9) + '" fill="' + F.c[2] + '" opacity=".35"/>';
      pts.forEach(function (p, j) {
        var x = cx + p[0] * r, y = cy + p[1] * r, q = r * .3;
        s += ring(x, y, 4, q, q * .55, j * 20, j % 3 ? G : 'url(#gd-violet)', O, .6, true) + '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(q * .16) + '" fill="#fff"/>';
      });
      return s;
    }
    /* rainbow：八色花瓣 + 金色星星花心 + 光暈 */
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * 1.35) + '" fill="url(#gd-glow)"/>';
    s += ring(cx, cy, 8, r, r * .42, 0, function (j) { return 'url(#gd-rb' + j + ')'; }, '#fff', 1, true);
    s += ring(cx, cy, 8, r * .66, r * .3, 22.5, function (j) { return 'url(#gd-rb' + ((j + 3) % 8) + ')'; }, '#fff', .8, true);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n(r * .3) + '" fill="url(#gd-gold)" stroke="#e09a12" stroke-width="1"/>' + star(cx, cy, r * .2, '#fff');
    return s;
  };
  function star(x, y, r, col, cls, delay) {   // 四角星（晶亮）
    var d = 'M' + n(x) + ' ' + n(y - r) + ' Q' + n(x + r * .18) + ' ' + n(y - r * .18) + ' ' + n(x + r) + ' ' + n(y) + ' Q' + n(x + r * .18) + ' ' + n(y + r * .18) + ' ' + n(x) + ' ' + n(y + r) +
      ' Q' + n(x - r * .18) + ' ' + n(y + r * .18) + ' ' + n(x - r) + ' ' + n(y) + ' Q' + n(x - r * .18) + ' ' + n(y - r * .18) + ' ' + n(x) + ' ' + n(y - r) + 'Z';
    return '<path d="' + d + '" fill="' + col + '"' + (cls ? ' class="' + cls + '" style="animation-delay:' + delay + 's"' : '') + '/>';
  }
  /* 有葉脈的葉子：從 (x,y) 長出去，長 len、寬 w、角度 rot（0 = 向右） */
  function leaf(x, y, len, w, rot, alt) {
    var d = 'M0 0 C' + n(len * .25) + ' ' + n(-w) + ' ' + n(len * .75) + ' ' + n(-w * .9) + ' ' + n(len) + ' 0 C' + n(len * .7) + ' ' + n(w * .8) + ' ' + n(len * .25) + ' ' + n(w * .7) + ' 0 0Z';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(rot) + ')"><path d="' + d + '" fill="url(#gd-' + (alt ? 'leaf2' : 'leaf') + ')" stroke="#2a6e2f" stroke-width=".8" stroke-linejoin="round"/>' +
      '<path d="M1 0 Q' + n(len * .5) + ' ' + n(-w * .12) + ' ' + n(len * .9) + ' 0" stroke="#c9f0b0" stroke-width=".9" fill="none" opacity=".8"/></g>';
  }
  function stem(x0, y0, x1, y1, bend, wd) {
    return '<path d="M' + x0 + ' ' + y0 + ' Q' + n((x0 + x1) / 2 + bend) + ' ' + n((y0 + y1) / 2) + ' ' + x1 + ' ' + y1 + '" stroke="#3a8f3a" stroke-width="' + (wd || 3) + '" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + x0 + ' ' + y0 + ' Q' + n((x0 + x1) / 2 + bend) + ' ' + n((y0 + y1) / 2) + ' ' + x1 + ' ' + y1 + '" stroke="#8fd873" stroke-width="' + n((wd || 3) * .3) + '" fill="none" stroke-linecap="round" opacity=".7" transform="translate(-.6 0)"/>';
  }
  function bud(x, y, k) {
    var F = A.FLOWERS[k];
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="4.2" ry="6.5" fill="url(#gd-' + k + ')" stroke="' + F.c[2] + '" stroke-width=".8"/>' +
      '<path d="M' + n(x - 4.5) + ' ' + n(y + 1) + ' Q' + x + ' ' + n(y + 9) + ' ' + n(x + 4.5) + ' ' + n(y + 1) + ' L' + n(x + 2) + ' ' + n(y + 3.5) + ' L' + x + ' ' + n(y + 1) + ' L' + n(x - 2) + ' ' + n(y + 3.5) + 'Z" fill="url(#gd-leaf)" stroke="#2a6e2f" stroke-width=".6"/>';
  }
  /* 晶亮：開花後在花旁邊一閃一閃；稀有花更多、金色 */
  function glints(k, spots) {
    var rare = A.FLOWERS[k].rare !== '普通', s = '';
    spots.slice(0, rare ? spots.length : 3).forEach(function (p, i) {
      s += star(p[0], p[1], p[2] * (rare ? 1.25 : 1), rare ? '#fff6b0' : '#ffffff', 'gl', n(i * .55 + (p[0] % 7) * .1));
    });
    return s;
  }
  /* 一株植物，viewBox 0 0 100 110，地面在 y≈98。stage 1 種子、2 發芽、3 花苞、4 開花
     每根莖是一個 .sw 群組，以莖的根部為中心各自搖曳（CSS），.gl 是晶亮星星 */
  A.plant = function (k, stage) {
    var F = A.FLOWERS[k] || A.FLOWERS.tulip, s = '<svg viewBox="0 0 100 110" class="plant st' + stage + (F.rare !== '普通' ? ' rare' : '') + '" aria-hidden="true">';
    if (stage <= 1) {
      s += '<ellipse cx="50" cy="96" rx="22" ry="7" fill="#7a4524"/><ellipse cx="50" cy="93" rx="16" ry="5" fill="#9a5b30"/>' +
        '<ellipse cx="50" cy="90" rx="5" ry="3.4" fill="#f3d27a" stroke="#b9852c" stroke-width="1"/>' +
        '<g class="sw" style="transform-origin:50px 89px">' + stem(50, 89, 55, 80, 0, 2) + leaf(55, 80, 8, 3.5, -40) + '</g>';
    } else if (stage === 2) {
      s += '<ellipse cx="50" cy="97" rx="18" ry="5" fill="#7a4524" opacity=".55"/>' +
        '<g class="sw" style="transform-origin:50px 97px">' + stem(50, 97, 50, 70, -2, 3.2) + leaf(50, 76, 20, 7, -25) + leaf(50, 80, 20, 7, 205, true) + leaf(50, 71, 10, 4, -80) + '</g>';
    } else if (stage === 3) {
      s += '<ellipse cx="50" cy="97" rx="22" ry="5" fill="#7a4524" opacity=".55"/>' +
        leaf(50, 95, 26, 8, -20) + leaf(50, 95, 26, 8, 200, true) +
        '<g class="sw" style="transform-origin:50px 97px">' + stem(50, 97, 50, 46, -3, 3.4) + leaf(50, 74, 18, 6, -35) + leaf(50, 66, 16, 5, 215, true) +
        '<g transform="translate(50 40) scale(1.5) translate(-50 -40)">' + bud(50, 40, k === 'rainbow' ? 'sunflower' : k) + '</g></g>' +
        '<g class="sw b" style="transform-origin:50px 97px">' + stem(50, 97, 34, 62, 4, 2.4) + bud(34, 58, k === 'rainbow' ? 'sunflower' : k) + '</g>';
    } else {
      var big = k === 'hydrangea' || k === 'rose' ? .92 : 1;
      s += '<ellipse cx="50" cy="98" rx="32" ry="6" fill="#5a3418" opacity=".3"/>' +
        leaf(50, 96, 30, 9, -18) + leaf(50, 96, 30, 9, 198, true) + leaf(50, 94, 22, 7, -48, true) + leaf(50, 94, 22, 7, 228);
      s += '<g class="sw b" style="transform-origin:50px 96px">' + stem(50, 96, 26, 60, 6, 2.6) + leaf(38, 80, 12, 4.5, 200, true) + A.head(k, 26, 58, 15 * big) + '</g>';
      s += '<g class="sw c" style="transform-origin:50px 96px">' + stem(50, 96, 75, 57, -6, 2.6) + leaf(63, 76, 12, 4.5, -25) + bud(84, 72, k === 'rainbow' ? 'sunflower' : k) + A.head(k, 75, 55, 15 * big) + '</g>';
      s += '<g class="sw" style="transform-origin:50px 96px">' + stem(50, 96, 50, 42, -3, 3.2) + leaf(50, 70, 14, 5, -30) + A.head(k, 50, 38, 19 * big) + '</g>';
      s += glints(k, [[16, 40, 5], [86, 36, 4.5], [62, 18, 4], [36, 20, 3.5], [92, 60, 3.5]]);
    }
    return s + '</svg>';
  };
  /* 單朵花的小圖示（倉庫、種子包、分組對抗的花圃） */
  A.icon = function (k, size) {
    var F = A.FLOWERS[k] || A.FLOWERS.tulip;
    return '<svg viewBox="0 0 60 60" class="ficon' + (F.rare !== '普通' ? ' rare' : '') + '" width="' + (size || 40) + '" height="' + (size || 40) + '" aria-hidden="true">' +
      stem(30, 58, 30, 36, -1, 3) + leaf(30, 52, 13, 4.5, -25) + leaf(30, 54, 12, 4, 205, true) +
      A.head(k, 30, 26, 18) + (F.rare !== '普通' ? star(50, 10, 4.5, '#fff6b0', 'gl', 0) + star(9, 20, 3.5, '#fff6b0', 'gl', .8) : '') + '</svg>';
  };
  A.seedBag = function (k) {
    return '<svg viewBox="0 0 80 96" class="bag" aria-hidden="true">' +
      '<path d="M10 14 L70 14 L74 90 Q40 96 6 90Z" fill="#f4dcae" stroke="#b9853f" stroke-width="2.5"/>' +
      '<path d="M10 14 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8" fill="#f4dcae" stroke="#b9853f" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="16" y="26" width="48" height="44" rx="10" fill="#fffaf0" stroke="#e2c48e" stroke-width="2"/>' +
      (k ? '<g transform="translate(17 26) scale(.77)">' + A.head(k, 30, 28, 20) + '</g>' : '<text x="40" y="58" text-anchor="middle" font-size="30" font-weight="900" fill="#c58a3c">?</text>') +
      '<path d="M22 80 h36" stroke="#d8b679" stroke-width="2.5" stroke-linecap="round"/></svg>';
  };
  A.coin = function (size) {
    return '<svg viewBox="0 0 40 40" width="' + (size || 22) + '" height="' + (size || 22) + '" class="coin" aria-hidden="true">' +
      '<circle cx="20" cy="20" r="17" fill="#ffc93c" stroke="#d99a0f" stroke-width="3"/>' +
      '<circle cx="20" cy="20" r="11" fill="none" stroke="#fff1b8" stroke-width="2"/>' + A.head('daisy', 20, 20, 7).replace(/#ffffff|#ffd9e6/g, '#fff7d6') + '</svg>';
  };
  /* 雜草：寬葉子 + 細長草葉，整叢微微搖（畫法參考資料夾的「欄杆與雜草」，自己畫） */
  A.weed = function () {
    var s = '<svg viewBox="0 0 60 50" class="weed" aria-hidden="true"><g class="wsw">';
    [[30, 46, 24, 12, '#4f9a33'], [30, 46, 38, 6, '#6fb83f'], [31, 47, 30, -8, '#3f8a2c'], [29, 47, 33, -18, '#8fd060'], [32, 47, 26, 22, '#5aa83a'], [28, 47, 20, -28, '#6fb83f'], [33, 47, 32, 15, '#7cc24a'], [27, 47, 27, -4, '#5aa83a'], [34, 47, 18, 30, '#8fd060']].forEach(function (b) {
      var x = b[0], y = b[1], h = b[2], lean = b[3];
      s += '<path d="M' + (x - 3) + ' ' + y + ' Q' + n(x - 1 + lean * .3) + ' ' + n(y - h * .6) + ' ' + n(x + lean) + ' ' + n(y - h) + ' Q' + n(x + 1 + lean * .4) + ' ' + n(y - h * .55) + ' ' + (x + 3) + ' ' + y + 'Z" fill="' + b[4] + '" stroke="#2d5e22" stroke-width=".6" stroke-linejoin="round"/>';
    });
    [[30, 47, 21, 10, 200], [30, 47, 22, 10, -20], [30, 46, 17, 8, -100], [31, 47, 16, 7, 235], [29, 47, 15, 7, -55]].forEach(function (L, k) {
      var len = L[2], w = L[3];
      s += '<g transform="translate(' + L[0] + ' ' + L[1] + ') rotate(' + L[4] + ')"><path d="M0 0 C' + n(len * .2) + ' ' + n(-w) + ' ' + n(len * .85) + ' ' + n(-w * 1.05) + ' ' + len + ' 0 C' + n(len * .8) + ' ' + n(w * .9) + ' ' + n(len * .2) + ' ' + n(w * .8) + ' 0 0Z" fill="url(#gd-weed' + (k % 2 ? '2' : '') + ')" stroke="#2d5e22" stroke-width=".8"/>' +
        '<path d="M1 0 Q' + n(len * .5) + ' ' + n(-w * .1) + ' ' + n(len * .9) + ' 0" stroke="#d8f0a0" stroke-width=".8" fill="none" opacity=".7"/></g>';
    });
    return s + '</g></svg>';
  };
  /* 等角木頭欄杆一段（左邊那段；右邊用 CSS 左右翻轉）。地面線從 (6,29) 往右下斜 0.5 */
  A.FENCE = (function () {
    function g(x) { return 29 + .5 * (x - 6); }
    var s = '<svg viewBox="0 0 100 80" class="fence-svg" aria-hidden="true">';
    [9, 50, 91].forEach(function (x) { s += '<path d="M' + (x - 7) + ' ' + n(g(x) + 2) + ' q7 -5 14 0" stroke="#4f9a33" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'; });
    [24, 11].forEach(function (h) {
      var a = 3.8;
      s += '<path d="M4 ' + n(g(4) - h - a) + ' L96 ' + n(g(96) - h - a) + ' L96 ' + n(g(96) - h + a) + ' L4 ' + n(g(4) - h + a) + 'Z" fill="url(#gd-wood)" stroke="#6b3a1f" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M5 ' + n(g(5) - h - a + 1.3) + ' L95 ' + n(g(95) - h - a + 1.3) + '" stroke="#f6cfa2" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>';
    });
    [9, 50, 91].forEach(function (x) {
      var y = g(x), w = 5.6;
      s += '<path d="M' + n(x - w) + ' ' + n(y + 3) + ' L' + n(x - w) + ' ' + n(y - 31) + ' Q' + n(x - w) + ' ' + n(y - 38) + ' ' + x + ' ' + n(y - 38.5) + ' Q' + n(x + w) + ' ' + n(y - 38) + ' ' + n(x + w) + ' ' + n(y - 31) + ' L' + n(x + w) + ' ' + n(y + 3) + ' Z" fill="url(#gd-post)" stroke="#6b3a1f" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M' + n(x - w + 1.8) + ' ' + n(y - 31) + ' L' + n(x - w + 1.8) + ' ' + n(y + 1) + '" stroke="#f6cfa2" stroke-width="1.3" stroke-linecap="round" opacity=".85"/>' +
        '<ellipse cx="' + x + '" cy="' + n(y - 33) + '" rx="3" ry="1.6" fill="#f6cfa2" opacity=".7"/>';
    });
    return s + '</svg>';
  })();
  A.bug = function () {
    return '<svg viewBox="0 0 60 60" aria-hidden="true"><ellipse cx="30" cy="34" rx="16" ry="18" fill="#e03131"/><path d="M30 16 V52" stroke="#3b1d1d" stroke-width="2.5"/>' +
      '<circle cx="23" cy="30" r="3.5" fill="#3b1d1d"/><circle cx="37" cy="38" r="3.5" fill="#3b1d1d"/><circle cx="24" cy="43" r="2.8" fill="#3b1d1d"/><circle cx="36" cy="26" r="2.8" fill="#3b1d1d"/>' +
      '<circle cx="30" cy="15" r="8" fill="#3b1d1d"/><circle cx="27" cy="13" r="2" fill="#fff"/><circle cx="33" cy="13" r="2" fill="#fff"/><path d="M26 8 L21 2 M34 8 L39 2" stroke="#3b1d1d" stroke-width="2" stroke-linecap="round"/></svg>';
  };
  A.snail = function () {
    return '<svg viewBox="0 0 70 50" aria-hidden="true"><path d="M6 44 Q30 48 62 44 Q64 36 56 34 L18 34 Q8 34 6 44Z" fill="#ffd8a8"/>' +
      '<circle cx="34" cy="24" r="15" fill="#c98a4b" stroke="#8a5228" stroke-width="2.5"/><path d="M34 24 m-8 0 a8 8 0 1 0 8 -8 a5 5 0 1 1 -3 5" stroke="#8a5228" stroke-width="2.5" fill="none"/>' +
      '<path d="M56 34 L60 22 M62 35 L67 25" stroke="#ffd8a8" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="21" r="2.5" fill="#333"/><circle cx="67" cy="24" r="2.5" fill="#333"/>' +
      '<text x="20" y="14" font-size="10" fill="#8a5228">z z</text></svg>';
  };
  A.butterfly = function () {
    return '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M30 25 Q14 0 6 12 Q2 24 30 25Z" fill="#ff8fbf"/><path d="M30 25 Q46 0 54 12 Q58 24 30 25Z" fill="#ff8fbf"/>' +
      '<path d="M30 26 Q14 46 10 36 Q8 28 30 26Z" fill="#ffc531"/><path d="M30 26 Q46 46 50 36 Q52 28 30 26Z" fill="#ffc531"/>' +
      '<rect x="28" y="14" width="4" height="26" rx="2" fill="#5a3418"/><path d="M29 15 Q24 6 22 4 M31 15 Q36 6 38 4" stroke="#5a3418" stroke-width="1.6" fill="none"/></svg>';
  };
  A.fert = function () {
    return '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 10 H48 L52 54 H8Z" fill="#8bc34a" stroke="#55802a" stroke-width="2.5"/>' +
      '<path d="M12 10 H48 V18 H12Z" fill="#6a9f37"/><circle cx="30" cy="36" r="10" fill="#fff8e1"/>' +
      '<path d="M30 44 Q29 38 30 32 M30 38 q6 -6 9 -4 q-2 6 -9 4 M30 36 q-6 -6 -9 -4 q2 6 9 4" stroke="#3f9e3a" stroke-width="2" fill="#5cc24a"/></svg>';
  };
  A.bee = function () {
    return '<svg viewBox="0 0 60 50" aria-hidden="true"><ellipse cx="22" cy="12" rx="10" ry="8" fill="#e3f2fd" stroke="#90caf9" stroke-width="1.5"/><ellipse cx="36" cy="12" rx="10" ry="8" fill="#e3f2fd" stroke="#90caf9" stroke-width="1.5"/>' +
      '<ellipse cx="30" cy="30" rx="18" ry="13" fill="#ffc531"/><path d="M24 18 V42 M33 18 V43" stroke="#3b2a14" stroke-width="5"/><circle cx="46" cy="27" r="2.3" fill="#3b2a14"/><path d="M12 30 L6 31" stroke="#3b2a14" stroke-width="3" stroke-linecap="round"/></svg>';
  };
  A.swap = function () {
    return '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M10 18 H44 l-8 -8 M50 32 H16 l8 8" stroke="#8a5228" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  };
  /* 等角花圃的一塊土（viewBox 0 0 100 62） */
  A.TILE = '<svg viewBox="0 0 100 62" class="tile" aria-hidden="true" preserveAspectRatio="none">' +
    '<path d="M0 25 L50 0 L100 25 L100 35 L50 60 L0 35Z" fill="#8a4f2a"/>' +
    '<path d="M0 25 L50 0 L100 25 L50 50Z" fill="#b66d3d"/>' +
    '<path d="M8 25 L50 4 L92 25 L50 46Z" fill="#c47c48"/>' +
    '<path d="M22 22 h10 M40 30 h12 M60 18 h9 M66 30 h8 M30 32 h7" stroke="#a5602f" stroke-width="2" stroke-linecap="round"/></svg>';
  A.TILE_LOCK = '<svg viewBox="0 0 100 62" class="tile" aria-hidden="true" preserveAspectRatio="none">' +
    '<path d="M0 25 L50 0 L100 25 L100 35 L50 60 L0 35Z" fill="#6aa84f" opacity=".55"/>' +
    '<path d="M0 25 L50 0 L100 25 L50 50Z" fill="#9ccc65" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/></svg>';

  /* ---------- 花語卡：第 8 章重點（收成一朵花解鎖一張） ---------- */
  A.CARDS = [
    { s: 1, t: '轉場 vs 動畫', x: '轉場效果＝投影片「換頁」時的特效；自訂動畫＝投影片裡「個別物件」的動態。' },
    { s: 1, t: '轉場套用到哪一張', x: '轉場效果套用在選取的那一張，切換到這一張時播放；要每張都有，按「全部套用」。' },
    { s: 1, t: '轉場也能有聲音', x: '轉場標籤可以設定換頁時的聲音（例如鼓掌），還能設定效果的持續時間。' },
    { s: 1, t: '自動換頁', x: '轉場標籤勾選「每隔 ○ 秒」，投影片就會自動換頁；單按滑鼠換頁則要按才換。' },
    { s: 1, t: '動畫的編號', x: '物件旁的 1、2、3 是動畫播放的先後順序，可以在動畫窗格拖曳調整。' },
    { s: 1, t: '三種播放時機', x: '按一下：按滑鼠才播；與前動畫同時：一起播；接續前動畫：前一個播完接著播。要晚幾秒用「延遲」。' },
    { s: 1, t: '一個物件多種動畫', x: '用「新增動畫」讓同一個物件擁有多種效果；直接再選樣式會取代原本的動畫。' },
    { s: 1, t: '效果選項', x: 'SmartArt、條列文字套用動畫後，可用「效果選項」設定整體或一個接一個播放。' },
    { s: 1, t: '移動路徑', x: '物件沿著軌跡移動：可用內建路徑或自己手繪。綠色箭頭是起點、紅色箭頭是終點。' },
    { s: 1, t: '縮圖旁的星星', x: '投影片設有動畫或轉場效果時，縮圖旁會出現星星圖示，按它可以預覽。' },
    { s: 2, t: '內嵌 vs 連結', x: '內嵌：影音存進簡報，檔案變大但不怕來源被移動。連結：只記位置，來源不能移動或改名。' },
    { s: 2, t: '連結式影片播不出來', x: '連結的影片被搬走、改名或刪除，放映時就無法播放；帶去別台電腦要連同影片一起複製。' },
    { s: 2, t: '背景音樂兩個勾', x: '勾選「跨投影片播放」＋「循環播放，直到停止」，音樂才會成為整份簡報的背景音樂。' },
    { s: 2, t: '喇叭圖示', x: '插入聲音後投影片上會有喇叭圖示；刪除它就移除聲音；「放映時隱藏」只是藏起圖示。' },
    { s: 2, t: '修剪視訊', x: '用綠色、紅色滑桿設定開始與結束位置，只播放影片中間的一段。' },
    { s: 2, t: '壓縮媒體', x: '內嵌太多影音讓檔案太大時，用「檔案／資訊」的壓縮媒體替簡報瘦身。' },
    { s: 3, t: '超連結', x: '文字或圖片都能設超連結，可連到某張投影片、網址或電腦中的檔案。引用網路資料用連結比複製安全。' },
    { s: 3, t: '動作按鈕', x: '動作按鈕可以模擬按鈕：按下後切換投影片、開啟網址或檔案；右鍵「編輯連結」可改設定。' },
    { s: 3, t: '動作按鈕預設功能', x: '往前＝前一頁、往後＝下一頁、移至起點／首頁＝第一頁、移至終點＝最後一頁、返回＝上次檢視的頁面、文件＝執行程式。' },
    { s: 4, t: 'F5 和 Shift＋F5', x: 'F5 從第一張開始放映；Shift＋F5 從目前這一張開始放映；Esc 結束放映。' },
    { s: 4, t: '放映時換頁', x: '滑鼠左鍵、方向鍵、Page Up（上一張）、Page Down（下一張）；Home 第一張、End 最後一張。' },
    { s: 4, t: '隱藏投影片', x: '隱藏的投影片放映時會跳過，編號會畫上斜線；要臨時播放，按右鍵「查看所有投影片」。' },
    { s: 4, t: '排練計時', x: '先排練並記錄每張投影片的放映時間，之後就能依照記錄的時間自動換頁。' },
    { s: 4, t: '自訂放映', x: '同一份簡報挑出不同的投影片組合和順序，原本的簡報不用刪改。要從「自訂投影片放映」播放。' },
    { s: 4, t: '在資訊站瀏覽', x: '放映方式設成「在資訊站瀏覽（全螢幕）」：自動重複播放、觀眾不能操作，按 Esc 才停止。' },
    { s: 4, t: '錄製旁白', x: '講者不能到場時，用「錄製投影片放映」先錄好旁白和畫筆，簡報照樣進行。' },
    { s: 4, t: '放映快速鍵', x: 'B：螢幕變黑、W：螢幕變白（再按一次還原）、E：清除畫筆筆跡。' },
    { s: 5, t: '四種列印模式', x: '全頁投影片：一頁一張；講義：一頁多張（1、2、3、4、6、9）；備忘稿：投影片＋講稿；大綱：只印文字。' },
    { s: 5, t: '列印範圍', x: '連續用「-」、分開用「,」：輸入 1-3,5 就是印第 1、2、3、5 張。' },
    { s: 5, t: '封面不要頁碼', x: '頁首及頁尾勾「標題投影片中不顯示」，再到「投影片大小」把編號起始值設為 0。頁尾字型要到母片改。' },
    { c: 9, s: 1, t: '電子試算表軟體', x: 'Excel（Microsoft，付費）、Calc（LibreOffice，自由軟體）、Numbers（Apple iWork）、Google 試算表（免費線上、可共編）。' },
    { c: 9, s: 1, t: '活頁簿與工作表', x: '一個 Excel 檔＝一本活頁簿，預設 1 張工作表，至少要留 1 張；工作表像活頁簿裡的活頁紙。' },
    { c: 9, s: 1, t: '欄名的順序', x: 'A…Z 之後是 AA、AB…AZ，再來是 BA。Excel 2007 以後每張工作表 16,384 欄 × 1,048,576 列。' },
    { c: 9, s: 1, t: '儲存格位址', x: '欄名在前、列號在後：D7＝第 D 欄第 7 列。' },
    { c: 9, s: 1, t: '視窗看哪裡', x: '標題列＝檔名；名稱方塊＝目前位址；資料編輯列＝儲存格內容；工作表標籤列＝有哪些工作表。' },
    { c: 9, s: 1, t: '範圍的寫法', x: '冒號「:」＝連續範圍（A2:B3 共 4 格）；逗號「,」＝再加上另一塊。' },
    { c: 9, s: 2, t: '選取的按鍵', x: '拖曳或 Shift＝連續範圍；Ctrl＝加選不相鄰的範圍；左上角全選鈕＝整張工作表。' },
    { c: 9, s: 2, t: '文字 vs 數值', x: '文字預設靠左；數值、日期、時間預設靠右；垂直方向預設都置中。' },
    { c: 9, s: 2, t: '數字當文字', x: '前面加單引號：\'0072 會完整顯示 0072；文字和數字混在一起就是文字資料。' },
    { c: 9, s: 2, t: '換行兩種', x: '自動換列：依欄寬自動折行；Alt＋Enter：在想要的位置強迫換列。' },
    { c: 9, s: 2, t: '一次填同樣的字', x: '先選好多個儲存格，輸入後按 Ctrl＋Enter，全部填入相同資料。' },
    { c: 9, s: 3, t: '填滿控點：一格', x: '單一數值直接拖＝複製；按住 Ctrl 拖＝每格加 1（往上、往左拖會減 1）。' },
    { c: 9, s: 3, t: '填滿控點：兩格', x: '先輸入 2、4 兩格一起拖，依間距建立等差數列：2、4、6、8……' },
    { c: 9, s: 3, t: '自動填滿選項', x: '拖完右下角的選項鈕：「僅以格式填滿」只複製格式；「填滿但不填入格式」只填資料。' },
    { c: 9, s: 3, t: '搬移 vs 複製', x: '拖曳粗框線＝搬移；按住 Ctrl 拖曳＝複製。快速鍵：Ctrl＋X / C，再 Ctrl＋V。' },
    { c: 9, s: 3, t: '清除', x: 'Delete 鍵只清資料；常用→清除→清除格式，只把格式恢復預設、資料保留。' },
    { c: 9, s: 3, t: '插入欄列', x: '插入欄：原本的欄往右移；插入列：原本的列往下移。' },
    { c: 9, s: 3, t: '工作表管理', x: '在工作表標籤按右鍵：插入、刪除、重新命名、移動或複製、索引標籤色彩。雙按標籤也能改名。' },
    { c: 9, s: 3, t: '註解', x: '儲存格按右鍵「插入註解」，右上角出現紅色三角形；右鍵也能編輯、刪除註解。' },
    { c: 9, s: 4, t: '#### 是什麼', x: '數值顯示成一串 #＝欄寬不夠，把欄拉寬就好。' },
    { c: 9, s: 4, t: '調整欄寬列高', x: '拖曳欄名右框線（列號下框線）手動調；雙按＝最適欄寬（列高）。' },
    { c: 9, s: 4, t: '隱藏與取消隱藏', x: '只能隱藏整欄或整列；取消隱藏要選被隱藏欄的前後兩欄，再按右鍵「取消隱藏」。' },
    { c: 9, s: 4, t: '合併與跨欄置中', x: '合併只留最左上那一格的資料；跨欄置中＝合併＋置中一次完成。' },
    { c: 9, s: 4, t: '數值區的按鈕', x: '會計數字格式 $ 1,800.00；千分位 12,345.00；百分比 0.05→5%；增減小數位數會四捨五入。' },
    { c: 9, s: 4, t: '百分比的陷阱', x: '先輸入 25 再按百分比樣式會變成 2500%；先設格式再輸入，或輸入 0.25。' },
    { c: 9, s: 4, t: '自訂格式符號', x: '#：只顯示有的位數；0：不足補 0；?：不足補空白；*：用後面的字元填滿欄寬；""：原樣顯示文字。' },
    { c: 9, s: 4, t: '自訂格式三區段', x: '用分號隔開：正數;負數;零。例如 "賺"0;"賠"0;"平盤"。' },
    { c: 9, s: 5, t: '設定儲存格格式', x: '右鍵「儲存格格式」（Ctrl＋1）：數值、對齊方式、字型、外框、填滿等標籤。' },
    { c: 9, s: 5, t: '設定格式化的條件', x: '自動替符合條件的儲存格換格式（例如低於 60 變紅字），也能用資料橫條、色階、圖示集表示大小。' },
    { c: 9, s: 5, t: '凍結窗格', x: '檢視→凍結窗格：選要固定的欄列「下一列、右一欄」的那一格，例如凍結第 1 列和 A 欄就選 B2。' },
    { c: 10, s: 1, t: '公式以等號開頭', x: '一定要先打 =，Excel 才會計算；沒有 = 就只是一般文字。' },
    { c: 10, s: 1, t: '結果與公式', x: '儲存格顯示運算結果；資料編輯列顯示公式本身。參照的格子一改，結果自動更新。' },
    { c: 10, s: 1, t: '運算優先順序', x: '括號 → 負號 → % → ^ → * / → + - → & → 比較（= < > <>）。' },
    { c: 10, s: 1, t: '負號比次方先', x: '=-3^2 在 Excel 是 (-3)²＝9；=2024/8/4 是除法，得 63.25。' },
    { c: 10, s: 1, t: '字串連接 &', x: '把資料接起來：=A1&"元"。+ 比 & 先算：100+10&"人"＝110人。' },
    { c: 10, s: 1, t: '#VALUE! 與 ######', x: '#VALUE!：拿文字去做運算；######：欄寬太窄放不下。' },
    { c: 10, s: 2, t: '相對參照 A1', x: '複製公式時跟著位移改變，像考卷「往前傳」。' },
    { c: 10, s: 2, t: '絕對參照 $A$1', x: '複製公式也不會變，像班費都交給固定的總務股長。' },
    { c: 10, s: 2, t: '混合參照', x: '$A1 固定欄、列會變；A$1 固定列、欄會變。$ 加在誰前面就固定誰。' },
    { c: 10, s: 2, t: 'F4 切換參照', x: 'A1 → $A$1 → A$1 → $A1 → A1，按一次換一種。' },
    { c: 10, s: 2, t: '複製公式怎麼算', x: '先看位移：右移幾欄、下移幾列，沒有 $ 的部分跟著加，有 $ 的不動。' },
    { c: 10, s: 2, t: '參照別的工作表', x: '工作表!位址，例如 =一月!A1；別的活頁簿：=\'[檔名.xlsx]工作表1\'!$A$1。' },
    { c: 10, s: 3, t: '函數的組成', x: '函數名稱＋小括號＋引數，引數用逗號分開，例如 =SUM(A1,A3,A5)。' },
    { c: 10, s: 3, t: '自動加總', x: 'Σ 鈕：加總、平均值、計數、最大值、最小值。快速鍵 Alt＋= 輸入 SUM。' },
    { c: 10, s: 3, t: '自動計算', x: '選取範圍看狀態列，平均、個數、加總馬上出現，不用打公式。' },
    { c: 10, s: 3, t: 'COUNT / COUNTA', x: 'COUNT 只數數值；COUNTA 數有資料的格子（文字也算，空白不算）。' },
    { c: 10, s: 3, t: 'COUNTIF', x: '數符合條件的格數：=COUNTIF(C2:C40,"<60") 算不及格人數。' },
    { c: 10, s: 3, t: 'RANK 排名', x: '=RANK(F3,$F$3:$F$7)，比較範圍要絕對參照；第三個引數省略或 0＝大的排前面。' },
    { c: 10, s: 4, t: 'ROUND 三兄弟', x: 'ROUND 四捨五入、ROUNDUP 無條件進位、ROUNDDOWN 無條件捨去；位數 -1＝取到十位。' },
    { c: 10, s: 4, t: 'INT 最大整數', x: '取「小於或等於」的最大整數：INT(7.9)＝7，INT(-7.2)＝-8。' },
    { c: 10, s: 4, t: 'SUMIF', x: '條件加總：=SUMIF(F2:F7,"是",E2:E7) 在 F 欄找「是」，加總 E 欄。' },
    { c: 10, s: 4, t: 'SUMPRODUCT', x: '對應相乘再加總：單價×數量的總金額一個函數算完。' },
    { c: 10, s: 4, t: 'NOT / AND / OR', x: 'NOT 反轉；AND 全部成立才 TRUE；OR 任一成立就 TRUE。' },
    { c: 10, s: 4, t: 'IF 與巢狀 IF', x: '=IF(條件, 成立時, 不成立時)；IF 裡再放 IF，就能分三種以上的情況。' },
    { c: 10, s: 5, t: 'VLOOKUP', x: '=VLOOKUP(找什麼, 範圍, 第幾欄, FALSE)：在第一欄往下找，傳回同一列第 N 欄。' },
    { c: 10, s: 5, t: 'HLOOKUP', x: '在範圍的第一列往右找，傳回同一欄第 N 列；FALSE＝完全相符。' },
    { c: 10, s: 5, t: 'MID 擷取文字', x: '=MID(A2,2,1) 從第 2 個字取 1 個字，身分證第 2 碼判斷性別再配 IF。' },
    { c: 10, s: 5, t: 'TODAY 與快速鍵', x: '=TODAY() 每天自動更新；Ctrl＋; 輸入今天日期、Ctrl＋Shift＋; 輸入時間。' },
    { c: 10, s: 5, t: 'DATEDIF', x: '=DATEDIF(較早日期, 較晚日期, "Y")，Y 年、M 月、D 天；插入函數交談窗裡找不到。' },
    { c: 10, s: 5, t: '選擇性貼上', x: '只要結果不要公式：選擇性貼上→值；只貼樣子：選擇性貼上→格式。' }
  ];

  /* ---------- 音效（Web Audio，很短） ---------- */
  var AC = null, muted = false;
  try { muted = localStorage.getItem('garden-mute') === '1'; } catch (e) {}
  function ac() { if (muted) return null; if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, d, type, vol, at, slide) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .18, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05);
  }
  A.sfx = {
    ok: function () { tone(784, .12, 'triangle', .2); tone(1175, .2, 'triangle', .2, .09); },
    bad: function () { tone(220, .25, 'sawtooth', .08, 0, 150); },
    pop: function () { tone(520, .08, 'square', .1, 0, 900); },
    coin: function () { tone(1320, .08, 'square', .08); tone(1760, .14, 'square', .08, .06); },
    grow: function () { tone(523, .1, 'sine', .15); tone(659, .1, 'sine', .15, .07); tone(784, .16, 'sine', .15, .14); },
    tap: function () { tone(660, .05, 'triangle', .1); },
    sad: function () { tone(392, .18, 'triangle', .14); tone(330, .25, 'triangle', .14, .15); }
  };
  /* 花園店長貓咪：拿澆花器、會眨眼、微微晃動。cat-blink.png 是閉眼的小補丁，眨眼時蓋在眼睛上 */
  A.cat = function (cls, alt) {
    return '<span class="catbox ' + (cls || '') + '"' + (alt ? ' role="img" aria-label="' + alt + '"' : ' aria-hidden="true"') +
      '><img src="cat.png?v=3" alt=""><img class="lid" src="cat-blink.png?v=3" alt=""></span>';
  };
  function blink() {
    var cats = document.querySelectorAll('.catbox');
    cats.forEach(function (c) { c.classList.add('blink'); });
    setTimeout(function () { cats.forEach(function (c) { c.classList.remove('blink'); }); }, 140);
  }
  (function loop() {
    setTimeout(function () { blink(); if (Math.random() < .3) setTimeout(blink, 300); loop(); }, 2400 + Math.random() * 3200);
  })();
  A.muted = function () { return muted; };
  A.setMuted = function (m) { muted = m; try { localStorage.setItem('garden-mute', m ? '1' : '0'); } catch (e) {} };
})();

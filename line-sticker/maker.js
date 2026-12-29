/* 貼圖工具：全部在瀏覽器裡處理，圖片不上傳。原圖存在 IndexedDB，設定存在 localStorage。 */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, KEY = 'lineSticker.maker.v1', W = 370, H = 320, PAD = 10;
  var COL = [['#24302b', '黑'], ['#ffffff', '白'], ['#d62f45', '紅'], ['#f27a1a', '橘'], ['#0b7d52', '綠'], ['#1f5fd1', '藍'], ['#6a4fc9', '紫'], ['#e0528c', '粉紅']];
  var S = { n: 8, sel: 0, bg: '0', font: 'Huninn', ol: 6, cover: 0, it: [] }, src = [], cut = [], demo = [], timer, words = ['早安', '謝謝', 'OK', '哈哈哈', '拜託', '辛苦了', '收到', '晚安'];
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  try { var f = (JSON.parse(localStorage.getItem('lineSticker.v1') || '{}').f || {}).words, w = (f || '').split(/[、,，\s]+/).filter(Boolean); if (w.length) words = w; } catch (e) {}   // 教學頁填的常用語直接帶過來
  function item(i) { return S.it[i] || (S.it[i] = { t: (words[i] || '').slice(0, 16), pos: 'b', ts: 60, c: COL[0][0], z: 100, x: 0, y: 0, cut: 36 }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function msg(t, bad) { $('msg').textContent = t || ''; $('msg').className = bad ? 'bad' : ''; }
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  /* ---------- 存圖 ---------- */
  var dbp = new Promise(function (ok) { try { var r = indexedDB.open('lineSticker', 1); r.onupgradeneeded = function () { r.result.createObjectStore('img'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ok(null); }; } catch (e) { ok(null); } });
  function idb(mode, fn) { return dbp.then(function (d) { return d && new Promise(function (ok) { try { var q = fn(d.transaction('img', mode).objectStore('img')); q.onsuccess = function () { ok(q.result); }; q.onerror = function () { ok(null); }; } catch (e) { ok(null); } }); }); }

  /* ---------- 讀圖、去背、裁掉空白 ---------- */
  function load(blob) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(blob), m = new Image();
      m.onload = function () { var k = Math.min(1, 900 / Math.max(m.naturalWidth, m.naturalHeight)), c = cv(Math.max(1, Math.round(m.naturalWidth * k)), Math.max(1, Math.round(m.naturalHeight * k))); c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c); };
      m.onerror = function () { URL.revokeObjectURL(u); no(); }; m.src = u;
    });
  }
  function process(i) {   // 從四邊往內找跟邊緣同色的範圍，變成透明；角色裡面的白色不會被挖掉
    var c0 = src[i]; if (!c0) { cut[i] = null; return; }
    var w = c0.width, h = c0.height, c = cv(w, h), g = c.getContext('2d'), tol = item(i).cut; g.drawImage(c0, 0, 0);
    var im = g.getImageData(0, 0, w, h), d = im.data, n = w * h, x, y, p;
    if (tol > 0) {
      var cor = [0, w - 1, (h - 1) * w, n - 1], solid = cor.filter(function (q) { return d[q * 4 + 3] > 200; });
      if (solid.length >= 3) {
        var ref = solid.map(function (q) { return [d[q * 4], d[q * 4 + 1], d[q * 4 + 2]]; }), seen = new Uint8Array(n), st = new Int32Array(n), top = 0;
        var dist = function (q) { var b = 1e9, a = q * 4; for (var k = 0; k < ref.length; k++) { var r = ref[k], v = Math.max(Math.abs(d[a] - r[0]), Math.abs(d[a + 1] - r[1]), Math.abs(d[a + 2] - r[2])); if (v < b) b = v; } return b; };
        var push = function (q) { if (!seen[q] && dist(q) <= tol) { seen[q] = 1; st[top++] = q; } };
        for (x = 0; x < w; x++) { push(x); push((h - 1) * w + x); } for (y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
        while (top) { p = st[--top]; x = p % w; if (x) push(p - 1); if (x < w - 1) push(p + 1); if (p >= w) push(p - w); if (p < n - w) push(p + w); }
        for (p = 0; p < n; p++) {
          if (seen[p]) { d[p * 4 + 3] = 0; continue; }
          x = p % w; if ((x && seen[p - 1]) || (x < w - 1 && seen[p + 1]) || (p >= w && seen[p - w]) || (p < n - w && seen[p + w])) { var e = dist(p); if (e < tol * 2) d[p * 4 + 3] = Math.round(d[p * 4 + 3] * Math.max(.15, (e - tol) / tol)); }   // 邊緣殘色淡掉
        }
        g.putImageData(im, 0, 0);
      }
    }
    var x0 = w, y0 = h, x1 = -1, y1 = -1; for (p = 0; p < n; p++) if (d[p * 4 + 3] > 24) { x = p % w; y = (p - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) { cut[i] = null; return; }
    var o = cv(x1 - x0 + 1, y1 - y0 + 1); o.getContext('2d').drawImage(c, -x0, -y0); o.full = x0 === 0 && y0 === 0 && x1 === w - 1 && y1 === h - 1; cut[i] = o;
  }

  /* ---------- 畫一張 ---------- */
  function outline(g, layer, k) {   // 圖案外圍描一圈白邊
    if (k > 0) { var s = cv(layer.width, layer.height), q = s.getContext('2d'); q.drawImage(layer, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff'; q.fillRect(0, 0, s.width, s.height); for (var a = 0; a < 24; a++) g.drawImage(s, k * Math.cos(a * Math.PI / 12), k * Math.sin(a * Math.PI / 12)); }
    g.drawImage(layer, 0, 0);
  }
  function put(q, m, bx, by, bw, bh, it) { var k = Math.min(bw / m.width, bh / m.height) * (it ? it.z / 100 : 1), w = m.width * k, h = m.height * k; q.imageSmoothingQuality = 'high'; q.drawImage(m, bx + (bw - w) / 2 + (it ? it.x : 0), by + (bh - h) / 2 + (it ? it.y : 0), w, h); }
  function paint(c, i) {
    c.width = W; c.height = H; var g = c.getContext('2d'), it = item(i), m = cut[i] || demo[i % 8], e = PAD + +S.ol, t = it.pos === 'n' ? '' : it.t.trim(), size = 0;
    if (t) { size = it.ts; g.font = '900 ' + size + 'px "' + S.font + '","Microsoft JhengHei",sans-serif'; var tw = g.measureText(t).width; if (tw > W - 2 * e - 10) size = Math.floor(size * (W - 2 * e - 10) / tw); }
    var th = t ? size * 1.12 : 0, layer = cv(W, H), q = layer.getContext('2d');
    if (m) { q.save(); q.beginPath(); q.rect(e, e, W - 2 * e, H - 2 * e); q.clip(); put(q, m, e, e + (it.pos === 't' ? th * .86 : 0), W - 2 * e, H - 2 * e - th * .86, it); q.restore(); outline(g, layer, +S.ol); }
    if (t) {
      var y = it.pos === 't' ? e + size * .56 : H - e - size * .54, lw = Math.max(6, size * .2);
      g.font = '900 ' + size + 'px "' + S.font + '","Microsoft JhengHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      g.lineWidth = lw; g.strokeStyle = it.c === '#ffffff' ? '#24302b' : '#fff'; g.strokeText(t, W / 2, y); g.fillStyle = it.c; g.fillText(t, W / 2, y);
    }
  }
  function small(w, h, pad, ol) { var c = cv(w, h), m = cut[S.cover]; if (m) { var l = cv(w, h), e = pad + ol; put(l.getContext('2d'), m, e, e, w - 2 * e, h - 2 * e); outline(c.getContext('2d'), l, ol); } return c; }

  /* ---------- 畫面 ---------- */
  var cards = [];
  function build() {
    var L = $('list'), i; L.textContent = ''; cards = []; $('cover').textContent = '';
    for (i = 0; i < S.n; i++) (function (i) {
      var b = document.createElement('button'), c = cv(W, H), s = document.createElement('span'), o = document.createElement('option'); b.type = 'button'; b.className = 'it'; b.append(c, s); b.onclick = function () { S.sel = i; save(); pick(); }; L.append(b); cards.push([b, c, s]);
      o.value = i; o.textContent = '第 ' + (i + 1) + ' 張'; $('cover').append(o);
    })(i);
    if (S.sel >= S.n) S.sel = 0; if (S.cover >= S.n) S.cover = 0; $('cover').value = S.cover; all(); pick();
  }
  function one(i) { if (!cards[i]) return; paint(cards[i][1], i); cards[i][2].textContent = (i + 1) + '. ' + (cut[i] ? (item(i).pos === 'n' ? '沒有文字' : item(i).t || '沒有文字') : '範例'); if (i === S.sel) paint($('big'), i); }
  function all() { for (var i = 0; i < S.n; i++) one(i); report(); }
  function pick() {
    var it = item(S.sel); cards.forEach(function (c, i) { c[0].setAttribute('aria-pressed', i === S.sel ? 'true' : 'false'); });
    $('eh').textContent = '第 ' + (S.sel + 1) + ' 張'; $('tx').value = it.t; $('pos').value = it.pos; $('ts').value = it.ts; $('zm').value = it.z; $('cut').value = it.cut; $('del').disabled = !src[S.sel];
    [].forEach.call($('sw').children, function (b) { b.setAttribute('aria-pressed', b.dataset.c === it.c ? 'true' : 'false'); }); paint($('big'), S.sel);
  }
  function report() {
    var no = [], nb = [], i, L = [], add = function (ok, t) { L.push([ok, t]); };
    for (i = 0; i < S.n; i++) { if (!cut[i]) no.push(i + 1); else if (cut[i].full) nb.push(i + 1); }
    add(!no.length, no.length ? '還缺圖片：第 ' + no.join('、') + ' 張' : S.n + ' 張都有圖片');
    if (no.length < S.n) add(!nb.length, nb.length ? '背景可能沒去掉：第 ' + nb.join('、') + ' 張，把「去背強度」往右拉' : '背景是透明的');
    add(!!cut[S.cover], cut[S.cover] ? '封面和標籤圖片用第 ' + (S.cover + 1) + ' 張' : '封面那一張還沒有圖片');
    add(true, '尺寸 370×320、四周留白 10px，下載時自動處理');
    $('rep').textContent = ''; L.forEach(function (x) { var li = document.createElement('li'); if (!x[0]) li.className = 'bad'; li.textContent = x[1]; $('rep').append(li); }); $('zip').disabled = no.length === +S.n;
  }
  function changed() { one(S.sel); report(); clearTimeout(timer); timer = setTimeout(save, 200); }
  function fonts() { var t = S.it.map(function (x) { return x ? x.t : ''; }).join('') || '貼'; return document.fonts ? Promise.race([document.fonts.load('900 60px "' + S.font + '"', t).catch(function () {}), new Promise(function (r) { setTimeout(r, 4000); })]) : Promise.resolve(); }

  function take(files, at) {
    var a = [].filter.call(files, function (f) { return /^image\/(png|jpeg|webp)$/.test(f.type); }), left = 0, bad = 0, seq = Promise.resolve(), done = 0;
    if (!a.length) return msg('請選 PNG、JPG 或 WebP 圖片', 1);
    msg('正在處理 ' + a.length + ' 張圖片…');
    a.forEach(function (f, k) { seq = seq.then(function () {
      var i = at != null ? at + k : -1; if (at == null) for (var j = 0; j < S.n; j++) if (!src[j]) { i = j; break; }
      if (i < 0 || i >= S.n) { left++; return; }
      return load(f).then(function (c) { src[i] = c; var it = item(i); it.x = it.y = 0; it.z = 100; process(i); one(i); done++; return idb('readwrite', function (s) { return s.put(new Blob([f], { type: f.type }), i); }); }, function () { bad++; });
    }); });
    seq.then(function () { save(); pick(); report(); msg('放好 ' + done + ' 張' + (left ? '，另外 ' + left + ' 張沒有空位，可以增加張數' : '') + (bad ? '，' + bad + ' 張讀不到' : ''), left || bad); });
  }

  COL.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.dataset.c = c[0]; b.style.background = c[0]; b.title = c[1]; b.setAttribute('aria-label', c[1]); b.onclick = function () { item(S.sel).c = c[0]; pick(); changed(); }; $('sw').append(b); });
  $('files').onchange = function () { take(this.files); this.value = ''; };
  $('one').onchange = function () { if (this.files[0]) take([this.files[0]], S.sel); this.value = ''; };
  $('del').onclick = function () { var i = S.sel; src[i] = cut[i] = null; idb('readwrite', function (s) { return s.delete(i); }); one(i); pick(); report(); };
  $('count').value = S.n; $('count').onchange = function () { S.n = +this.value; save(); build(); };
  function bg() { $('list').className = 'list bg' + S.bg; $('big').className = 'bg' + S.bg; } $('bg').value = S.bg; $('bg').onchange = function () { S.bg = this.value; bg(); save(); }; bg();
  $('reset').onclick = function () { if (!confirm('要清掉這台電腦上所有的貼圖圖片和文字嗎？清掉就救不回來了。')) return; idb('readwrite', function (s) { return s.clear(); }); src = []; cut = []; S.it = []; S.sel = S.cover = 0; save(); build(); msg('已經清空'); };
  $('tx').oninput = function () { item(S.sel).t = this.value; changed(); fonts().then(function () { one(S.sel); }); };
  $('pos').onchange = function () { item(S.sel).pos = this.value; changed(); };
  $('ts').oninput = function () { item(S.sel).ts = +this.value; changed(); };
  $('zm').oninput = function () { item(S.sel).z = +this.value; changed(); };
  var ct; $('cut').oninput = function () { var i = S.sel; item(i).cut = +this.value; clearTimeout(ct); ct = setTimeout(function () { process(i); one(i); report(); save(); }, 90); };
  $('font').value = S.font; $('font').onchange = function () { S.font = this.value; save(); fonts().then(all); };
  $('ol').value = S.ol; $('ol').oninput = function () { S.ol = +this.value; all(); save(); };
  $('cover').onchange = function () { S.cover = +this.value; save(); report(); };
  var dr; $('big').onpointerdown = function (e) { if (!cut[S.sel]) return; var it = item(S.sel); dr = [e.clientX, e.clientY, it.x, it.y, W / this.clientWidth]; this.setPointerCapture(e.pointerId); };
  $('big').onpointermove = function (e) { if (!dr) return; var it = item(S.sel); it.x = Math.round(dr[2] + (e.clientX - dr[0]) * dr[4]); it.y = Math.round(dr[3] + (e.clientY - dr[1]) * dr[4]); changed(); };
  $('big').onpointerup = $('big').onpointercancel = function () { dr = null; };
  addEventListener('dragover', function (e) { e.preventDefault(); document.body.classList.add('drag'); }); addEventListener('dragleave', function (e) { if (!e.relatedTarget) document.body.classList.remove('drag'); });
  addEventListener('drop', function (e) { e.preventDefault(); document.body.classList.remove('drag'); if (e.dataTransfer.files.length) take(e.dataTransfer.files); });

  /* ---------- ZIP（不壓縮，PNG 本來就壓過） ---------- */
  var T = new Uint32Array(256).map(function (_, n) { for (var k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  function crc(a) { var c = -1; for (var i = 0; i < a.length; i++) c = T[(c ^ a[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
  function zip(list) {
    var parts = [], cen = [], off = 0, size = 0;
    list.forEach(function (f) {
      var nm = new TextEncoder().encode(f[0]), a = f[1], v = new DataView(new ArrayBuffer(26)), h = new DataView(new ArrayBuffer(4)), z = new DataView(new ArrayBuffer(46));
      v.setUint16(0, 20, true); v.setUint16(8, 0x5C21, true); v.setUint32(10, crc(a), true); v.setUint32(14, a.length, true); v.setUint32(18, a.length, true); v.setUint16(22, nm.length, true);
      h.setUint32(0, 0x04034b50, true); parts.push(h.buffer, v.buffer, nm, a);
      z.setUint32(0, 0x02014b50, true); z.setUint16(4, 20, true); new Uint8Array(z.buffer).set(new Uint8Array(v.buffer), 6); z.setUint32(42, off, true); cen.push(z.buffer, nm); size += 46 + nm.length; off += 30 + nm.length + a.length;
    });
    var e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, list.length, true); e.setUint16(10, list.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(cen, [e.buffer]), { type: 'application/zip' });
  }
  function bytes(c) { return new Promise(function (ok) { c.toBlob(function (b) { b.arrayBuffer().then(function (x) { ok(new Uint8Array(x)); }); }, 'image/png'); }); }
  function pack() {
    return fonts().then(function () {
      var jobs = [], i; for (i = 0; i < S.n; i++) if (cut[i]) (function (i) { var c = cv(W, H); paint(c, i); jobs.push(bytes(c).then(function (b) { return [('0' + (i + 1)).slice(-2) + '.png', b]; })); })(i);
      if (cut[S.cover]) { jobs.push(bytes(small(240, 240, 8, 5)).then(function (b) { return ['main.png', b]; }), bytes(small(96, 74, 2, 2)).then(function (b) { return ['tab.png', b]; })); }
      return Promise.all(jobs);
    });
  }
  window.MAKER = { pack: pack, zip: zip };
  $('zip').onclick = function () {
    var b = this; b.disabled = true; pack().then(function (l) {
      var big = l.filter(function (f) { return f[1].length > 1e6; }), a = document.createElement('a'); a.href = URL.createObjectURL(zip(l)); a.download = 'my-stickers.zip'; document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
      msg(big.length ? '已下載，但是 ' + big.map(function (f) { return f[0]; }).join('、') + ' 超過 1MB' : '已下載 ZIP，裡面有 ' + l.length + ' 個檔案', big.length);
    }).catch(function () { msg('下載失敗，請再按一次', 1); }).then(function () { b.disabled = false; });
  };

  /* 還沒放圖的格子：用花園的貓當範例（左右翻、歪頭、大頭、閉眼），不會進 ZIP */
  function pic(u) { return new Promise(function (ok) { var m = new Image(); m.onload = function () { ok(m); }; m.onerror = function () { ok(null); }; m.src = u; }); }
  Promise.all([pic('cat.png'), pic('cat-blink.png')]).then(function (p) {
    if (!p[0]) return;
    [[0, 0, 0, 0], [1, 0, 0, 1], [0, 1, -6, 0], [1, 1, 10, 1], [0, 1, 8, 0], [1, 0, 6, 0], [0, 0, -8, 0], [0, 1, 4, 1]].forEach(function (v, i) {   // [左右翻, 只要頭, 轉幾度, 閉眼]
      var a = cv(300, v[1] ? 214 : 460), g = a.getContext('2d'); g.drawImage(p[0], 0, 0); if (v[3] && p[1]) g.drawImage(p[1], 116, 112);
      var r = v[2] * Math.PI / 180, w = Math.ceil(a.width * Math.cos(r) + a.height * Math.abs(Math.sin(r))), h = Math.ceil(a.height * Math.cos(r) + a.width * Math.abs(Math.sin(r))), o = cv(w, h), q = o.getContext('2d');
      q.translate(w / 2, h / 2); q.rotate(r); if (v[0]) q.scale(-1, 1); q.drawImage(a, -a.width / 2, -a.height / 2); demo[i] = o;
    }); all();
  });

  build(); fonts().then(all);
  (function next(i) { if (i >= 40) { all(); pick(); return; } idb('readonly', function (s) { return s.get(i); }).then(function (b) { return b && load(b).then(function (c) { src[i] = c; process(i); one(i); }, function () {}); }).then(function () { next(i + 1); }); })(0);
})();

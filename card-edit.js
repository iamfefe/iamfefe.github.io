// 圖卡編輯系統的畫面（使用者 2026-12-31）：只有老師登入後按「新增圖卡、編輯、刪除、類別管理」才會載入。
// index.html 的 cardEdit() 把需要的東西放在 window.fefeSite；資料存在 k-server /api/site（fefe-stats/site_edit.py）。
(() => {
  const S = window.fefeSite, { esc, byId, cats, items } = S;
  const KEEP = ['da', 'mm', 'proj', 'misc'];   // 登入和班級權限綁在一起，不能刪（伺服器也會擋）
  const SUBS = ['數概＋數應', '數概', '數應', '多媒體', '打字', '班級經營', '個人'];
  const COLORS = ['#ffc533', '#ff7a3d', '#e8453c', '#f36fa8', '#c98be0', '#8b6cf0', '#7fb5f5', '#20b2aa', '#3fb36b', '#a5cc4a', '#d9a066', '#d9d2c5'];

  document.head.insertAdjacentHTML('beforeend', `<style>
.ed-bg{position:fixed;inset:0;z-index:100;background:rgba(30,24,20,.5);display:grid;place-items:center;padding:14px}
.ed-box{background:#fbf7ee;color:#222;border:2px solid #222;border-radius:18px;padding:20px 22px;width:min(780px,100%);max-height:calc(100dvh - 28px);overflow:auto;box-shadow:6px 6px 0 #222;font-size:15px}
.ed-box h3{margin:0 0 12px;font-size:21px}.ed-box h4{margin:20px 0 8px;font-size:17px}
.ed-cols{display:grid;grid-template-columns:minmax(0,1fr) 200px;gap:22px;align-items:start}
.ed-box label,.ed-box .fl{display:block;margin:0 0 11px;font-weight:700}
.ed-box label small,.ed-box .fl small{font-weight:400;color:#6b6257}
.ed-box input[type=text],.ed-box input[type=url],.ed-box select,.ed-box textarea{display:block;width:100%;box-sizing:border-box;margin-top:3px;font:inherit;font-weight:400;padding:8px 10px;border:2px solid #d6cbb5;border-radius:10px;background:#fff;color:#222}
.ed-box textarea{min-height:60px;resize:vertical}
.ed-box :is(input,select,textarea):focus{border-color:#1f5fd1;outline:0}
.ed-box [hidden]{display:none!important}
.ed-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ed-box .opt{display:flex;gap:8px;align-items:baseline;font-weight:400;margin:4px 0}
.ed-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}
.ed-box button{font:inherit;font-weight:700;padding:7px 16px;border:2px solid #222;border-radius:999px;background:#fff;color:#222;cursor:pointer}
.ed-box button.pri{background:#1f5fd1;border-color:#1f5fd1;color:#fff}
.ed-box button.sm{padding:3px 11px;border-width:1px;font-size:14px}
.ed-box button:disabled{opacity:.4;cursor:default}
.ed-err{color:#c22f2f;font-weight:700}
.ed-pv{pointer-events:none}.ed-pv>small{display:block;margin-bottom:8px;color:#6b6257}
.ed-pv .card{text-decoration:none;color:inherit}
.ed-pv .tile{width:100%;min-height:230px;border:0}
.ed-li{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 0;border-top:1px dashed #d6cbb5}
.ed-li .sw{flex:none;width:32px;height:32px;border-radius:8px;display:grid;place-items:center;font-weight:900;font-size:17px;color:#222}
.ed-li .nm{flex:1;min-width:130px;word-break:break-word}.ed-li .nm small{color:#6b6257}
.ed-pick{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}
.ed-box .ed-pick button{width:42px;height:42px;padding:3px;border:2px solid transparent;border-radius:10px;display:grid;place-items:center}
.ed-box .ed-pick button.on{border-color:#222;box-shadow:0 0 0 2px #1f5fd1}
.ed-pick svg,.ed-pick img{width:30px;height:30px}.ed-pick img{border-radius:7px}
@media (max-width:640px){.ed-box{padding:16px}.ed-cols{grid-template-columns:1fr}.ed-pv .card{max-width:190px}.ed-pv .tile{max-width:190px}.ed-two{grid-template-columns:1fr;gap:0}}
</style>`);

  // 一次只開一個視窗；open() 等視窗關掉才算完成
  let bg = null, closed = null;
  function open(html, onReady) {
    const back = document.activeElement;
    if (!bg) { bg = document.createElement('div'); bg.className = 'ed-bg'; document.body.appendChild(bg); }
    bg.innerHTML = `<div class="ed-box" role="dialog" aria-modal="true">${html}</div>`;
    onReady(bg.firstChild);
    if (closed) return closed.p;
    let ok; const p = new Promise(r => ok = r);
    closed = { p, ok: () => { bg.remove(); bg = closed = null; document.removeEventListener('keydown', esc_); ok(); if (back && back.isConnected) back.focus({ preventScroll: true }); } };
    document.addEventListener('keydown', esc_);
    return p;
  }
  const close = () => closed && closed.ok();
  const esc_ = e => { if (e.key === 'Escape') close(); };
  // 按下去存檔：成功才做後面的事，失敗把原因寫出來、內容留著
  async function save(btn, err, patch, then) {
    btn.disabled = true; err.textContent = '儲存中…';
    try { await S.save(patch); } catch (e) { btn.disabled = false; err.textContent = e.message === 'Failed to fetch' ? '連不上伺服器，還沒有儲存' : e.message; return; }
    then();
  }

  // ---- 圖卡 ----
  const fullCard = key => {   // 包含回收桶裡的
    const b = S.BASE_ITEMS.find(p => S.keyOf(p) === key), d = S.site().cards[key];
    return b || d ? { ...b, ...d, id: b ? b.id || b.title : key.slice(6) } : null;
  };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const embeds = p => p.frame !== false;

  // 網站的圖示大小不一，統一做成 128px：方形的大圖裁圓角，其他的放在白底圓角方塊上
  const tile = src => src ? new Promise(ok => {
    const im = new Image(); im.onerror = () => ok(''); im.onload = () => {
      try {
        const w = im.naturalWidth || 128, h = im.naturalHeight || 128, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
        c.width = c.height = 128; if (Math.max(w, h) < 8) return ok('');
        const put = m => { const k = m / Math.max(w, h); x.drawImage(im, 64 - w * k / 2, 64 - h * k / 2, w * k, h * k); };
        x.imageSmoothingQuality = 'high'; put(128);
        const d = x.getImageData(0, 0, 128, 128).data, a = (i, j) => d[(j * 128 + i) * 4 + 3]; let any = 0; for (let i = 3; i < d.length; i += 4) any += d[i] > 20;
        if (!any) return ok('');
        const full = w >= 64 && a(64, 1) > 200 && a(1, 64) > 200 && a(126, 64) > 200 && a(64, 126) > 200;
        x.clearRect(0, 0, 128, 128); x.beginPath(); x.moveTo(28, 0); for (const [p, q, r, s] of [[128, 0, 128, 128], [128, 128, 0, 128], [0, 128, 0, 0], [0, 0, 128, 0]]) x.arcTo(p, q, r, s, 28); x.closePath(); x.clip();
        x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128); put(full ? 128 : w < 24 ? 72 : 96); ok(c.toDataURL('image/png'));
      } catch (_) { ok(''); }
    }; im.src = src;
  }) : '';
  const freePic = () => {   // 新圖卡先挑一個還沒有人用的圖示
    const P = window.CARD_PICS, used = new Set(S.items.filter(p => p.cat === 'misc').map(p => p.pic || P.auto(S.keyOf(p)))), all = Object.keys(P.names);
    return all.find(k => !used.has(k)) || all[0];
  };
  function cardForm(key, back) {
    const old = key ? fullCard(key) : null;
    if (key && !old) return S.msg('找不到這張圖卡，請重新整理');
    const p = old || { cat: S.cur() === 'all' ? cats[0].id : S.cur(), frame: false, title: '', url: '', desc: '', tag: '' };
    const PICS = window.CARD_PICS; let icon = p.icon || '', newIcon = false, pic = PICS.names[p.pic] || p.pic === 'site' && icon ? p.pic : key ? PICS.auto(key) : freePic();
    let picked = !!old;   // 老師自己選過打開方式之後，就不再自動猜
    return open(`<h3>${old ? '編輯圖卡' : '新增圖卡'}</h3><form class="ed-cols" novalidate><div>
      <div class="ed-two"><label>類別<select name="cat">${cats.map(c => `<option value="${c.id}"${c.id === p.cat ? ' selected' : ''}>${esc(c.name)}${c.lock ? '（要登入）' : ''}</option>`).join('')}</select></label>
      <label data-sub>組別<select name="sub"></select></label></div>
      <label>標題<input type="text" name="title" maxlength="80" value="${esc(p.title || '')}"></label>
      <label>超連結 <small>貼上網址</small><input type="text" inputmode="url" name="url" maxlength="1500" value="${esc(p.url || '')}" placeholder="https://"></label>
      <label>大概的內容 <small>圖卡上的一行小字，也搜尋得到</small><textarea name="desc" maxlength="200">${esc(p.desc || '')}</textarea></label>
      <label>關鍵字 <small>圖卡左上角的小標籤，最多 12 個字，例如「速記卡」</small><input type="text" name="tag" maxlength="12" value="${esc(p.tag || '')}"></label>
      <div class="fl" role="radiogroup" aria-label="怎麼打開">怎麼打開
        <label class="opt"><input type="radio" name="how" value="new"${embeds(p) ? '' : ' checked'}><span>開新分頁</span></label>
        <label class="opt"><input type="radio" name="how" value="in"${embeds(p) ? ' checked' : ''}><span>在首頁裡打開 <small>有些網站不允許，例如 Canva、Google</small></span></label></div>
      <div class="fl" data-pics>圖示 <small data-pn aria-live="polite">後台的圖卡用；連到的網站有圖示的話，會自動用它的</small><div class="ed-pick" role="radiogroup" aria-label="圖示"><button type="button" role="radio" data-pic="site" title="網站自己的圖示" aria-label="網站自己的圖示" hidden><img alt=""></button>${Object.entries(PICS.names).map(([k, n]) => `<button type="button" role="radio" data-pic="${k}" title="${n}" aria-label="${n}">${PICS.svg(k)}</button>`).join('')}</div></div>
      <div class="ed-row"><button type="submit" class="pri">${old ? '儲存' : '新增'}</button><button type="button" data-x>取消</button><span class="ed-err" aria-live="polite"></span></div></div>
      <div class="ed-pv" aria-hidden="true"><small>預覽</small><div></div></div></form>`, box => {
      const f = box.querySelector('form'), E = f.elements, err = box.querySelector('.ed-err'), pv = box.querySelector('.ed-pv>div');
      const read = () => {
        let url = E.url.value.trim();
        if (url && url !== p.url && !/^[a-z][a-z0-9+.-]*:/i.test(url) && /^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(url) && !/\.html?([?#]|$)/i.test(url)) url = 'https://' + url;
        const v = { cat: E.cat.value, title: E.title.value.trim(), url, desc: E.desc.value.trim(), tag: E.tag.value.trim(), frame: E.how.value === 'in' };
        const g = S.groupsOf(v.cat)[+E.sub.value]; if (v.cat === 'misc' && g && SUBS.includes(g.n)) v.sub = g.n;
        if (v.cat === 'misc') { v.pic = pic; if (newIcon) v.icon = icon; }
        return v;
      };
      let was = '';   // 圖卡原本在第幾組；選單是那個類別現在有的組別
      const fillGroups = () => {
        const L = S.groupsOf(E.cat.value), i = L.findIndex(g => g.keys.includes(key)); was = String(Math.max(0, i));
        E.sub.innerHTML = L.map((g, n) => `<option value="${n}">${esc(n ? g.n || '（沒有名稱的線）' : '最上面（沒有分組）')}</option>`).join(''); E.sub.value = was;
        box.querySelector('[data-sub]').hidden = L.length < 2;
      };
      E.cat.addEventListener('change', fillGroups); fillGroups();
      box.querySelector('[data-pics]').addEventListener('click', e => { const b = e.target.closest('[data-pic]'); if (b) { pic = b.dataset.pic; byHand = true; paint(); } });
      let byHand = !!old, asked = old ? p.url : '', timer = 0, own = pic;
      const findIcon = async () => {   // 網站有圖示就直接用它的；老師自己選過圖示的不換
        const url = read().url, note = box.querySelector('[data-pn]'); if (E.cat.value !== 'misc' || url === asked || !/^https?:\/\/[^\s/]+\.[^\s/]+/i.test(url)) return;
        asked = url; note.textContent = '正在找這個網站的圖示…';
        let got = ''; try { got = await tile((await S.icon(url)).icon); } catch (_) {}
        if (asked !== url || !box.isConnected) return;
        icon = got; newIcon = true; if (got && !byHand) pic = 'site'; else if (!got && pic === 'site') pic = own === 'site' ? freePic() : own;
        note.textContent = got ? '第一個是這個網站自己的圖示' : '這個網站沒有可以用的圖示，請選一個'; paint();
      };
      E.url.addEventListener('change', findIcon); E.cat.addEventListener('change', findIcon);
      E.url.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(findIcon, 700); });
      const paint = () => {
        box.querySelector('[data-pics]').hidden = E.cat.value !== 'misc';
        const sb = box.querySelector('[data-pic=site]'); sb.hidden = !icon; if (icon) sb.firstChild.src = icon;
        box.querySelectorAll('[data-pic]').forEach(b => { const on = b.dataset.pic === pic; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
        const v = read(); pv.innerHTML = S.card({ ...p, ...v, icon, date: p.date || today(), title: v.title || '標題', desc: v.desc || '大概的內容' });
        pv.querySelector('a').tabIndex = -1;
      };
      f.addEventListener('input', e => {
        if (e.target.name === 'how') picked = true;
        else if (e.target.name === 'url' && !picked) E.how.value = S.ytId(E.url.value) ? 'in' : 'new';   // YouTube 可以在首頁裡播
        paint();
      });
      f.addEventListener('submit', e => {
        e.preventDefault(); const v = read();
        const bad = !v.title ? ['title', '請填標題'] : !v.url ? ['url', '請貼上超連結'] : !/^https?:\/\/[^\s/]+\S*$/i.test(v.url) && !(v.url === p.url) && !/^[^\s:]+$/.test(v.url) ? ['url', '網址不正確，請從瀏覽器的網址列複製'] : null;
        if (bad) { err.textContent = bad[1]; E[bad[0]].focus(); return; }
        let k = key;
        if (!k) {   // 點擊次數的代號＝第一次的標題；同名就加編號
          const used = new Set([...S.BASE_ITEMS.map(S.keyOf), ...Object.keys(S.site().cards)]); let n = 1; k = 'click-' + v.title;
          while (used.has(k)) k = `click-${v.title} (${++n})`;
          v.new = 1; v.date = today();
        }
        v.deleted = 0;
        const to = E.sub.value, name = (S.groupsOf(v.cat)[+to] || {}).n, moved = to !== was || (!old || old.cat !== v.cat) && (to !== '0' || v.cat === 'misc');
        save(f.querySelector('[type=submit]'), err, { cards: { [k]: v } }, async () => {
          if (moved) try { await S.toGroup(k, v.cat, +to, name); } catch (e) { S.msg('圖卡存好了，但組別沒有存成功，請再排一次'); }
          S.msg(old ? '圖卡已儲存' : '圖卡已新增'); if (back) back(); else { close(); if (S.cur() !== v.cat) S.go(v.cat); } });
      });
      box.querySelector('[data-x]').onclick = back || close;
      paint(); (old ? E.title : E.title).focus();
    });
  }

  async function del(key) {
    const p = fullCard(key); if (!p) return;
    if (!confirm(`把「${p.title}」放進資源回收桶？\n首頁不會再顯示這張圖卡，之後可以從「類別管理與資源回收桶」救回來。`)) return;
    try { await S.save({ cards: { [key]: { deleted: 1, cat: p.cat } } }); S.msg('已放進資源回收桶'); }
    catch (e) { S.msg(e.message === 'Failed to fetch' ? '連不上伺服器，沒有刪除' : e.message); }
  }

  // ---- 類別管理與資源回收桶 ----
  const fullCat = id => ({ ...S.BASE_CATS.find(c => c.id === id), ...S.site().cats[id], id });
  function manage() {
    const st = S.site();
    const binC = [...Object.entries(st.cards)].filter(([, d]) => d.deleted).map(([k]) => [k, fullCard(k)]).filter(([k, p]) => p && (p.new || S.BASE_ITEMS.some(b => S.keyOf(b) === k)));
    const binG = Object.entries(st.cats).filter(([, d]) => d.deleted).map(([id]) => fullCat(id));
    const sw = c => `<span class="sw" style="background:${esc(c.color)}">${esc(c.char)}</span>`;
    return open(`<h3>類別管理與資源回收桶</h3>
      <h4>類別</h4>${cats.map((c, i) => `<div class="ed-li" data-id="${c.id}">${sw(c)}<span class="nm">${esc(c.name)} <small>${items.filter(p => p.cat === c.id).length} 張${c.lock ? '・要登入' : ''}</small></span>
        <button type="button" class="sm" data-mv="-1" aria-label="${esc(c.name)}往前"${i ? '' : ' disabled'}>↑</button><button type="button" class="sm" data-mv="1" aria-label="${esc(c.name)}往後"${i < cats.length - 1 ? '' : ' disabled'}>↓</button>
        <button type="button" class="sm" data-ce>編輯</button><button type="button" class="sm" data-cd${KEEP.includes(c.id) ? ' disabled title="和登入權限綁在一起，不能刪除"' : ''}>刪除</button></div>`).join('')}
      <div class="ed-row"><button type="button" class="pri" data-new>＋ 新增類別</button></div>
      <h4>資源回收桶</h4>${binG.map(c => `<div class="ed-li" data-id="${c.id}">${sw(c)}<span class="nm">類別：${esc(c.name)}</span><button type="button" class="sm" data-cr>復原</button></div>`).join('')}
      ${binC.map(([k, p]) => `<div class="ed-li" data-key="${esc(k)}"><span class="nm">${esc(p.title)} <small>${esc(byId[p.cat] ? byId[p.cat].name : '原本的類別已刪除')}</small></span><button type="button" class="sm" data-kr>復原</button></div>`).join('')}
      ${binG.length + binC.length ? '' : '<div>目前是空的。</div>'}
      <div class="ed-row"><button type="button" data-x>關閉</button><span class="ed-err" aria-live="polite"></span></div>`, box => {
      const err = box.querySelector('.ed-err'), y = manage.y || 0; manage.y = 0; box.scrollTop = y;
      const again = () => { manage.y = box.scrollTop; manage(); };
      box.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const li = b.closest('.ed-li'), id = li && li.dataset.id;
        if (b.hasAttribute('data-x')) return close();
        if (b.hasAttribute('data-new')) return catForm();
        if (b.hasAttribute('data-ce')) return catForm(id);
        if (b.hasAttribute('data-cd')) return catDel(id);
        if (b.dataset.mv) {
          const a = cats.map(c => c.id), i = a.indexOf(id), j = i + +b.dataset.mv; [a[i], a[j]] = [a[j], a[i]];
          return save(b, err, { cats: Object.fromEntries(a.map((x, n) => [x, { pos: n }])) }, again);
        }
        if (b.hasAttribute('data-cr')) return save(b, err, { cats: { [id]: { deleted: 0 } } }, again);
        if (b.hasAttribute('data-kr')) {
          const k = li.dataset.key;
          if (!byId[fullCard(k).cat]) return cardForm(k, manage);   // 原本的類別不在了：選新的類別再存
          return save(b, err, { cards: { [k]: { deleted: 0 } } }, again);
        }
      };
    });
  }

  function catForm(id) {
    const c = id ? fullCat(id) : { name: '', desc: '', char: '', en: '', color: COLORS.find(x => !cats.some(k => k.color === x)) || COLORS[0], icon: 'bulb' };
    const v = { color: c.color, icon: c.icon };
    open(`<h3>${id ? '編輯類別' : '新增類別'}</h3><form class="ed-cols" novalidate><div>
      <label>名稱 <small>最多 8 個字</small><input type="text" name="name" maxlength="8" value="${esc(c.name)}"></label>
      <label>一句說明<input type="text" name="desc" maxlength="40" value="${esc(c.desc || '')}"></label>
      <div class="ed-two"><label>圖卡上的大字 <small>1 個字</small><input type="text" name="char" maxlength="2" value="${esc(c.char)}" placeholder="名稱的第一個字"></label>
      <label>英文小字 <small>可以不填</small><input type="text" name="en" maxlength="12" value="${esc(c.en || '')}"></label></div>
      <div class="fl">顏色<div class="ed-pick" data-p="color">${[...new Set([c.color, ...COLORS])].map(x => `<button type="button" data-v="${x}" style="background:${x}" aria-label="顏色 ${x}"></button>`).join('')}</div></div>
      <div class="fl">圖案<div class="ed-pick" data-p="icon">${Object.keys(S.ICONS).map(x => `<button type="button" data-v="${x}" aria-label="圖案 ${x}">${S.ICONS[x]}</button>`).join('')}</div></div>
      <div class="ed-row"><button type="submit" class="pri">${id ? '儲存' : '新增'}</button><button type="button" data-x>取消</button><span class="ed-err" aria-live="polite"></span></div></div>
      <div class="ed-pv" aria-hidden="true"><small>預覽</small><div></div></div></form>`, box => {
      const f = box.querySelector('form'), E = f.elements, err = box.querySelector('.ed-err');
      const read = () => { const name = E.name.value.trim(); return { ...v, name, desc: E.desc.value.trim(), en: E.en.value.trim(), char: [...(E.char.value.trim() || name)][0] || '' }; };
      const paint = () => {
        const d = read();
        box.querySelectorAll('[data-v]').forEach(b => { const on = b.dataset.v === v[b.closest('[data-p]').dataset.p]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        box.querySelector('.ed-pv>div').innerHTML = `<div class="tile" style="background:${d.color}"><span class="char">${esc(d.char || '字')}</span><span class="lab">${esc(d.en)}</span><span class="nm">${esc(d.name || '名稱')}</span><span class="ds">${esc(d.desc)}</span><span class="ic">${S.ICONS[d.icon]}</span></div>`;
      };
      f.addEventListener('input', paint);
      box.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { v[b.closest('[data-p]').dataset.p] = b.dataset.v; paint(); } });
      f.addEventListener('submit', e => {
        e.preventDefault(); const d = read();
        if (!d.name) { err.textContent = '請填名稱'; E.name.focus(); return; }
        if (cats.some(x => x.id !== id && x.name === d.name)) { err.textContent = '已經有同名的類別'; E.name.focus(); return; }
        const patch = {};
        if (id) patch[id] = d;
        else {   // 新類別放在「其他」前面
          const a = cats.map(x => x.id), n = 'c' + Date.now().toString(36); a.splice(a.includes('misc') ? a.indexOf('misc') : a.length, 0, n);
          a.forEach((x, i) => patch[x] = { pos: i }); patch[n] = { ...d, new: 1, pos: a.indexOf(n) };
        }
        save(f.querySelector('[type=submit]'), err, { cats: patch }, () => { S.msg(id ? '類別已儲存' : '類別已新增'); manage(); });
      });
      box.querySelector('[data-x]').onclick = () => manage();
      paint(); E.name.focus();
    });
  }

  function catDel(id) {
    const c = byId[id], mine = items.filter(p => p.cat === id);
    open(`<h3>刪除類別「${esc(c.name)}」</h3><form>
      ${mine.length ? `<label>裡面還有 ${mine.length} 張圖卡，要搬到哪一類？<select name="to"><option value="">請選擇</option>${cats.filter(x => x.id !== id).map(x => `<option value="${x.id}">${esc(x.name)}${x.lock ? '（要登入才看得到）' : ''}</option>`).join('')}</select></label>` : '<p>這個類別是空的。</p>'}
      <p>類別會放進資源回收桶，之後可以救回來${mine.length ? '，但搬走的圖卡不會自動搬回來' : ''}。</p>
      <div class="ed-row"><button type="submit" class="pri">刪除類別</button><button type="button" data-x>取消</button><span class="ed-err" aria-live="polite"></span></div></form>`, box => {
      const f = box.querySelector('form'), err = box.querySelector('.ed-err');
      f.addEventListener('submit', e => {
        e.preventDefault(); const to = mine.length ? f.elements.to.value : '';
        if (mine.length && !to) { err.textContent = '請先選要搬到哪一類'; return; }
        save(f.querySelector('[type=submit]'), err, { cats: { [id]: { deleted: 1 } }, cards: Object.fromEntries(mine.map(p => [S.keyOf(p), { cat: to }])) }, () => { S.msg('類別已放進資源回收桶'); manage(); });
      });
      box.querySelector('[data-x]').onclick = () => manage();
    });
  }

  window.fefeCardEdit = { add: () => cardForm(), edit: key => cardForm(key), del, manage };
})();

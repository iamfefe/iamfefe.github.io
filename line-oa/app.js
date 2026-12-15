// ============================================================
//  LINE 官方帳號｜學生簡單版
//  寫法：S('動作','小提示','截圖檔名')
//  - 動作裡用 [[按鈕名稱]] 標出要按的按鈕（畫面上的字要一模一樣）
//  - 截圖放在 img 資料夾，檔名寫在第三格，例如 '03-1.png'
//    沒放截圖時學生看不到；按右上「老師模式」會顯示「截圖待補」的位置
//  原本的完整版（含 LIFF 程式）放在「進階版」資料夾
// ============================================================
const OA = 'https://manager.line.biz/';
const btn = s => s.replace(/\[\[(.+?)\]\]/g, '<span class="btn">$1</span>');
const S = (act, hint = '', shot = '') => ({ act, hint, shot });
const steps = list => `<ol class="steps">${list.map(s => `<li><p class="act">${btn(s.act)}</p>${s.hint ? `<p class="hint">${btn(s.hint)}</p>` : ''}${s.shot ? shotBox(s.shot) : ''}</li>`).join('')}</ol>`;
const shotBox = f => `<figure class="shot"><img src="img/${f}" alt="" loading="lazy" onerror="this.parentNode.classList.add('missing')"><figcaption>截圖待補：img/${f}</figcaption></figure>`;
const ok = t => `<div class="success"><b>✔ 做到這樣就對了</b>${t}</div>`;
const tip = t => `<div class="note"><b>注意</b>${btn(t)}</div>`;
const teacher = t => `<details class="teacher"><summary>給老師看</summary><p>${t}</p></details>`;
const say = t => `<span class="say">${t}</span>`;
// 參考影片：小綿羊資訊小教室「LINE官方帳號入門教學」播放清單（使用者 2026-12-15 推薦）
const PL = 'https://www.youtube.com/playlist?list=PLSNQWUiY_IE_RQgQsVE6fzK3K3XVVk1NC';
const vids = (list, label = '先看影片') => `<div class="vids"><b>▶ ${label}</b><div class="vgrid">${list.map(([id, t]) => `<a class="vid" href="https://www.youtube.com/watch?v=${id}&list=PLSNQWUiY_IE_RQgQsVE6fzK3K3XVVk1NC" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy"><span>${t}</span></a>`).join('')}</div></div>`;
const checks = list => `<div class="check">${list.map(x => `<label><input type="checkbox">${x}</label>`).join('')}</div>`;

const lessons = [
{ title: '這堂課要做什麼', group: '開始', body: () => `
<div class="hero"><div>
  <div class="kicker">LINE 官方帳號</div>
  <h1>做一個會<br><span style="color:var(--green)">自己回話</span>的 LINE 帳號</h1>
  <p class="lead">跟著步驟，一次做一件事。<br>做完你會有一個自己的 LINE 官方帳號。</p>
  <p><button class="primary" data-go="1">開始</button></p>
</div><div>
  <div class="phone"><div class="phone-head">◉ 校園探索站</div><div class="chat">
    <div class="bubble">歡迎！輸入「介紹」認識我們 👋</div>
    <div class="bubble green">介紹</div>
    <div class="bubble">我們是第 3 組，專題是校園導覽。</div>
  </div><div class="menu-grid"><button>介紹</button><button>時間</button><button>聯絡</button></div></div>
  <p class="caption">示意圖，不是真的 LINE 畫面</p>
</div></div>
<h2>做完會有這 3 個功能</h2>
<div class="cards">
  <div class="card"><strong>1. 打招呼</strong><p>有人加好友，自動說歡迎。</p></div>
  <div class="card"><strong>2. 自動回答</strong><p>有人打「介紹」，自動回答。</p></div>
  <div class="card"><strong>3. 選單按鈕</strong><p>聊天室下面有一排按鈕。</p></div>
</div>
<p class="vlist">📺 每一步上面都有教學影片可以看。整套影片：<a href="${PL}" target="_blank" rel="noopener">LINE官方帳號入門教學（小綿羊資訊小教室）</a></p>` },

{ title: '先認識 7 個詞', group: '開始', sub: '看不懂的時候，回來這裡查。', body: () => `
<div class="words">
  <div><b>官方帳號</b><p>店家、學校用的 LINE 帳號。<br>可以自動回訊息。</p></div>
  <div><b>後台</b><p>用電腦管理帳號的網頁。<br>所有設定都在這裡做。</p></div>
  <div><b>好友</b><p>加入你帳號的人。</p></div>
  <div><b>歡迎訊息</b><p>別人一加好友，<br>就自動收到的訊息。</p></div>
  <div><b>關鍵字</b><p>別人打的字。<br>打對了，帳號就自動回答。</p></div>
  <div><b>圖文選單</b><p>聊天室最下面，<br>那一排大按鈕。</p></div>
  <div><b>群發訊息</b><p>一次傳給所有好友的訊息。<br>上課只傳「測試」。</p></div>
</div>` },

{ title: '上課前準備', group: '開始', sub: '每一項都打勾，再開始。', body: () => checks([
  '手機有 LINE，而且已經登入。',
  '有一台可以上網的電腦。',
  '想好帳號名字，例如：校園探索站－第 3 組。',
  '在紙上寫好 3 個問題和答案：<b>介紹</b>、<b>時間</b>、<b>聯絡</b>。',
]) + `<h2>範例：紙上要寫的東西</h2>
<table><thead><tr><th>別人打</th><th>帳號回答</th></tr></thead><tbody>
<tr><td>介紹</td><td>我們是第 3 組，專題是校園導覽。</td></tr>
<tr><td>時間</td><td>每週三下午可以來找我們。</td></tr>
<tr><td>聯絡</td><td>請找 3 號王小明。</td></tr>
</tbody></table>` + teacher('每組 2–4 人：1 人操作後台、1 人用手機測試、1 人記錄截圖。後台介面偶爾會改版，按鈕名稱以畫面為準。') },

{ title: '建立官方帳號', group: '第 1 步', sub: '用電腦做。', body: () => vids([['HpA_xaEtUFM', '1 官方帳號註冊及好友加入']]) + steps([
  S(`打開後台網頁：<a href="${OA}" target="_blank" rel="noopener">manager.line.biz</a>`, '', '03-1.png'),
  S('按綠色的 [[LINE帳號]]。', '用手機 LINE 掃畫面上的 QR code，就能登入。', '03-2.png'),
  S('在左上角，按 [[建立]]。', '', '03-3.png'),
  S(`「帳號名稱」打：${say('校園探索站－第 3 組')}`, '換成你們的組別。'),
  S('填你的 Email。'),
  S('「業種」選：學校 → 高中／職、國中。'),
  S('按 [[確定]]，再照畫面按完成。', '', '03-4.png'),
]) + ok('後台最上面，看得到你的帳號名稱。') + teacher('首次登入可能要先建立 LINE Business ID 並同意條款，請學生依畫面完成。提醒不要用真實店家或品牌名稱。') },

{ title: '加好友＋歡迎訊息', group: '第 2 步', sub: '讓別人加你，並收到歡迎。', body: () => vids([['HpA_xaEtUFM', '1 官方帳號註冊及好友加入'], ['GHi4jzqa67M', '3 自動回應訊息及加入好友歡迎訊息'], ['fwGdrpGvaiA', '2 聊天功能介紹（延伸）']]) + `<h2>A. 讓手機加你好友</h2>` + steps([
  S('在後台左邊，按 [[增加好友工具]]。', '左邊找不到？先按「增加好友人數」打開。', '04-1.png'),
  S('按 [[建立行動條碼]]。畫面會出現 QR code。', '', '04-2.png'),
  S('拿手機打開 LINE，掃這個 QR code。'),
  S('按 [[加入]]。'),
]) + `<h2>B. 改歡迎訊息</h2>` + steps([
  S('在後台左邊，按 [[加入好友的歡迎訊息]]。', '', '04-3.png'),
  S(`把文字改成：${say('歡迎來到校園探索站！打「介紹」認識我們。')}`),
  S('按 [[儲存變更]]，跳出視窗再按 [[儲存]]。'),
  S('請同學用手機掃 QR code 加你好友。'),
]) + ok('同學一加好友，就收到你寫的歡迎訊息。') },

{ title: '自動回答', group: '第 3 步', sub: '別人打「介紹」，帳號自動回答。', body: () => vids([['GHi4jzqa67M', '3 自動回應訊息設定及加入好友歡迎訊息']]) + `<h2>A. 先打開開關</h2>` + steps([
  S('在後台左邊，按 [[自動回應訊息]]。看上面寫「自動回應訊息：關閉」嗎？', '寫「開啟」的話，直接跳到 B。', '05-0.png'),
  S('按右上角 [[設定]] → 左邊 [[回應設定]]，把「自動回應訊息」打開（變綠色）。', '', '05-0b.png'),
]) + `<h2>B. 做一個自動回答</h2>` + steps([
  S('回到 [[自動回應訊息]]，按右上角 [[建立]]。', '', '05-1.png'),
  S(`「標題」打：${say('介紹')}`, '標題只有你看得到。'),
  S(`「關鍵字」打：${say('介紹')}，再按 Enter。`, '下面出現「介紹」的小框框，才算加好。', '05-2.png'),
  S('往下滑，在訊息框打你紙上寫的答案。'),
  S('按 [[啟用]]。', '', '05-3.png'),
  S('回到清單，看到「介紹」那一行，開關是綠色。', '', '05-4.png'),
  S('拿手機，在聊天室打：介紹'),
]).replace('<ol class="steps">', '<ol class="steps" start="3" style="counter-reset:step 2">') + ok('手機收到你寫的答案。') + `<h2>再做 2 次</h2><p>照 B 的步驟，再做「<b>時間</b>」和「<b>聯絡</b>」。</p>` + tip('要打一模一樣的字。打「介紹一下」不會回答。') },

{ title: '圖文選單', group: '第 4 步', sub: '在聊天室下面，做一排按鈕。', body: () => vids([['MYIm-6Zj-_A', '5-1 圖文選單'], ['MLtdljI-PLA', '5-2 圖文選單'], ['jRHzCyxjh70', '5-3 圖文選單']]) + steps([
  S('在後台左邊，按 [[圖文選單]]，再按右上角 [[建立]]。', '', '06-1.png'),
  S(`「標題」打：${say('主選單')}`, '', '06-2.png'),
  S('「使用期間」：點日期，選今天；第二格選到學期結束。', '一定要自己點選日期，不然存不了。', '06-9.png'),
  S('「版型」按 [[選擇]]，選「小」的 3 格，按 [[套用]]。', '', '06-3.png'),
  S('「圖片」按 [[選擇]]。', '', '06-4.png'),
  S('選 [[編輯圖片後套用]]。', '有畫好的圖，也可以選「上傳圖片並套用」。', '06-5.png'),
  S('點一格，按 [[T]] 打字：介紹、時間、聯絡。打完按右上角 [[套用]]，再按一次 [[套用]]。', '', '06-6.png'),
  S('下面的「動作」，照下表設定 A、B、C 三格。', '', '06-7.png'),
]) + `<table><thead><tr><th>格子</th><th>類型</th><th>內容打</th></tr></thead><tbody>
<tr><td>A</td><td>文字</td><td>介紹</td></tr>
<tr><td>B</td><td>文字</td><td>時間</td></tr>
<tr><td>C</td><td>文字</td><td>聯絡</td></tr>
</tbody></table>` + steps([
  S('捲回最上面，按右上角 [[儲存]]。', '', '06-8.png'),
  S('「目前顯示的選單」出現你的 3 格，就成功了。', '', '06-10.png'),
  S('手機關掉聊天室，再打開，點下面的按鈕試試看。'),
]) .replace('<ol class="steps">', '<ol class="steps" start="9" style="counter-reset:step 8">') + ok('點「介紹」，就收到第 3 步寫的答案。') + tip('按鈕沒出現？等 1 分鐘，再重開聊天室。') },

{ title: '傳一則測試訊息', group: '第 5 步', sub: '只傳給自己看，不會傳給大家。', body: () => vids([['1A2FZ3iulXs', '4 群發訊息'], ['QiGlfeXipDY', '6 多頁訊息（延伸）']]) + steps([
  S('在後台左邊，按 [[建立新訊息]]（在「群發訊息」下面）。', '', '07-1.png'),
  S(`往下滑，在訊息框打：${say('校園探索活動開始了！')}`, '', '07-2.png'),
  S('捲回上面，按 [[傳送測試訊息]]。', '只有管理員會收到。'),
  S('拿手機看有沒有收到。'),
]) + ok('手機收到測試訊息。') + tip('<b>不要</b>按綠色的 [[傳送]]。那會傳給所有好友。') },

{ title: '集點卡（選做）', group: '加分選做', sub: '做完前面 5 步，才做這個。', body: () => steps([
  S('在後台左邊，按 [[集點卡]]，再按 [[建立集點卡]]。', '', '08-1.png'),
  S(`「名稱」打：${say('校園闖關卡')}`),
  S('「集滿點數」選：3 點。'),
  S(`「獎勵」打：${say('完成證明一張')}`),
  S('按 [[儲存]]。'),
  S('用手機領卡，請老師幫你蓋 1 點。'),
]) + ok('手機的集點卡多了 1 點。') + teacher('集點方式（QR code 集點）在後台集點卡頁面產生，由老師或關主掃描給點。') },

{ title: '優惠券（選做）', group: '加分選做', sub: '做一張「體驗券」。', body: () => steps([
  S('在後台左邊，按 [[優惠券]]，再按 [[建立優惠券]]。', '', '09-1.png'),
  S(`「名稱」打：${say('專題體驗券')}`),
  S('「有效期間」選今天到下週。'),
  S(`「使用說明」打：${say('上課練習用，沒有現金價值。')}`),
  S('按 [[儲存]]。'),
  S('建一則測試訊息，把優惠券放進去，傳給自己。'),
]) + ok('手機收到優惠券，可以按「使用」。') },

{ title: '交作業前檢查', group: '完成', sub: '請同學用他的手機幫你測。', body: () => checks([
  '掃 QR code 能加好友。',
  '加好友後，收到歡迎訊息。',
  '打「介紹」「時間」「聯絡」，都有回答。',
  '點選單的 3 個按鈕，都有回答。',
  '測試訊息有收到。',
]) + `<h2>要交的截圖（手機畫面）</h2><ol class="simple">
<li>歡迎訊息</li><li>打「介紹」後的回答</li><li>聊天室下面的選單</li><li>測試訊息</li></ol>` },

{ title: '卡住了怎麼辦', group: '完成', sub: '點問題，看答案。', body: () => [
  ['打了關鍵字，沒有回答', '1. 字要一模一樣。<br>2. 到後台 [[設定]] → [[回應設定]]，把「自動回應訊息」打開。'],
  ['看不到選單按鈕', '1. 檢查「使用期間」有沒有包含今天。<br>2. 等 1 分鐘，關掉聊天室再打開。'],
  ['同學沒收到歡迎訊息', '確認有按 [[儲存變更]]。已經加過好友的人不會再收到，可以請新同學測試。'],
  ['找不到某個按鈕', '後台左邊的選單可以往下捲。還是找不到，舉手問老師。'],
  ['測試訊息沒收到', '只有「管理員」會收到。請確認你的 LINE 是這個帳號的管理員。'],
].map(([q, a]) => `<details><summary>${q}</summary><p>${btn(a)}</p></details>`).join('') },

{ title: '想挑戰更難的？', group: '完成', sub: '寫程式，讓選單打開你做的網頁。', body: () => `
<p class="lead">進階版會教 LIFF：用 HTML 和 JavaScript，<br>做一個能顯示名字和大頭貼的抽籤網頁。</p>
<p><a class="primary bigbtn" href="進階版/index.html">打開進階版</a></p>
<p class="hint">需要會一點 HTML。先把前面 5 步做完再來。</p>` },
];

let completed = []; try { completed = JSON.parse(localStorage.getItem('line-simple-done') || '[]'); if (!Array.isArray(completed)) completed = []; } catch {}
let current = 0; const $ = id => document.getElementById(id);
function content(i) { const l = lessons[i]; return i === 0 ? l.body() : `<div class="kicker">${l.group}</div><h1>${l.title}</h1>${l.sub ? `<p class="lead">${l.sub}</p>` : ''}${l.body()}`; }
function render() {
  const n = Number(location.hash.slice(1)); current = Number.isInteger(n) && n >= 0 && n < lessons.length ? n : 0;
  let group = '';
  $('nav').innerHTML = lessons.map((l, i) => { const h = l.group !== group ? `<small>${l.group}</small>` : ''; group = l.group; return h + `<a href="#${i}" class="${i === current ? 'active' : ''}" ${i === current ? 'aria-current="page"' : ''}>${completed.includes(i) ? '✓ ' : ''}${l.title}</a>`; }).join('');
  $('main').innerHTML = content(current);
  $('page').textContent = `${current + 1} / ${lessons.length}`;
  $('done').checked = completed.includes(current);
  $('prev').disabled = current === 0; $('next').disabled = current === lessons.length - 1;
  $('progress').max = lessons.length; $('progress').value = completed.length;
  $('progressText').textContent = `完成 ${completed.length} / ${lessons.length}`;
  document.title = lessons[current].title + '｜LINE 官方帳號';
  window.scrollTo(0, 0);
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(Number(b.dataset.go)));
}
function go(n) { location.hash = String(Math.max(0, Math.min(lessons.length - 1, n))); }
$('prev').onclick = () => go(current - 1); $('next').onclick = () => go(current + 1);
$('done').onchange = e => { completed = e.target.checked ? [...new Set([...completed, current])] : completed.filter(x => x !== current); try { localStorage.setItem('line-simple-done', JSON.stringify(completed)); } catch {} render(); };
$('present').onclick = () => { document.body.classList.toggle('present'); $('present').textContent = document.body.classList.contains('present') ? '離開簡報' : '簡報模式'; };
const setTeacher = on => { document.body.classList.toggle('teacher-mode', on); $('teacherBtn').textContent = on ? '離開老師模式' : '老師模式'; try { localStorage.setItem('line-simple-teacher', on ? '1' : ''); } catch {} };
$('teacherBtn').onclick = () => setTeacher(!document.body.classList.contains('teacher-mode'));
try { if (localStorage.getItem('line-simple-teacher')) setTeacher(true); } catch {}
$('print').onclick = () => { $('main').innerHTML = lessons.map((_, i) => `<section class="all-chapter">${content(i)}</section>`).join(''); document.querySelectorAll('details').forEach(d => d.open = true); window.print(); render(); };
window.addEventListener('afterprint', render); window.addEventListener('hashchange', render);
window.addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); } if (e.key === 'Escape') { document.body.classList.remove('present'); $('present').textContent = '簡報模式'; } });
render();

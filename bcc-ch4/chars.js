/* 自動產生（build_ch4.py）：寶箱大冒險 game.html 的角色插圖，不要直接改這個檔。 */
window.ISLAND_CHARS = (function () {
  'use strict';
/* ===== 角色插圖零件 ===== */
  var SK = { a: ['#f3c9a5', '#d9a27c'], b: ['#e3ab7c', '#c2875a'], c: ['#a8673f', '#84502f'] };
  function P_head(k) { var s = SK[k]; return '<rect x="44" y="60" width="12" height="15" fill="' + s[1] + '"/><circle cx="36" cy="51" r="3.4" fill="' + s[0] + '"/><circle cx="64" cy="51" r="3.4" fill="' + s[0] + '"/><circle cx="36" cy="51" r="1.5" fill="' + s[1] + '"/><circle cx="64" cy="51" r="1.5" fill="' + s[1] + '"/><ellipse cx="50" cy="50" rx="14" ry="16" fill="' + s[0] + '"/>'; }
  function P_nose(k) { return '<path d="M50 50 Q47.4 56 50.8 56.6" stroke="' + SK[k][1] + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>'; }
  function P_eyes(brow, lash) {
    return '<g class="eL"><ellipse cx="44" cy="49" rx="2.7" ry="2.4" fill="#fff"/><g class="pu"><circle cx="44.4" cy="49.3" r="1.6" fill="#1b1530"/><circle cx="45" cy="48.6" r=".55" fill="#fff"/></g></g>' +
      '<g class="eR"><ellipse cx="56" cy="49" rx="2.7" ry="2.4" fill="#fff"/><g class="pu"><circle cx="56.4" cy="49.3" r="1.6" fill="#1b1530"/><circle cx="57" cy="48.6" r=".55" fill="#fff"/></g></g>' +
      '<path d="M40.5 45 Q44 42.6 47.2 44.4 M52.8 44.4 Q56 42.6 59.5 45" stroke="' + brow + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
      (lash ? '<path d="M41.4 47.6 L39.8 46.4 M58.6 47.6 L60.2 46.4" stroke="#1b1530" stroke-width="1" stroke-linecap="round"/>' : '');
  }
  function P_patch(brow) {
    return '<g class="eR"><ellipse cx="56" cy="49" rx="2.7" ry="2.4" fill="#fff"/><circle cx="56.4" cy="49.3" r="1.6" fill="#1b1530"/><circle cx="57" cy="48.6" r=".55" fill="#fff"/></g>' +
      '<g class="eL"><ellipse cx="44" cy="49" rx="2.7" ry="2.4" fill="#fff"/><circle cx="44.4" cy="49.3" r="1.6" fill="#1b1530"/><circle cx="45" cy="48.6" r=".55" fill="#fff"/></g>' +
      '<path d="M36 44 L64 39.5" stroke="#1b1530" stroke-width="1.5"/><g class="patch"><ellipse cx="44" cy="49" rx="4.4" ry="4" fill="#1b1530"/><path d="M41.5 47.5 Q43.5 46.2 45.5 47" stroke="#4c4690" stroke-width="1" fill="none"/></g>' +
      '<path d="M52.8 44.4 Q56 42.6 59.5 45" stroke="' + brow + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>';
  }
  function P_smile() { return '<path d="M45.5 59.6 Q50 63.2 54.5 59.6" stroke="#7a2a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'; }
  function P_blush() { return '<circle cx="40.5" cy="56" r="2.3" fill="#f08a7a" opacity=".45"/><circle cx="59.5" cy="56" r="2.3" fill="#f08a7a" opacity=".45"/>'; }
  function P_body(c) { return '<path d="M12 100 Q14 79 34 73 Q50 78 66 73 Q86 79 88 100Z" fill="' + c + '"/>'; }
  function P_coat(c, trim, shirt) {
    return '<path d="M12 100 Q14 79 34 73 L50 83 L66 73 Q86 79 88 100Z" fill="' + c + '"/><path d="M40 73 L50 95 L60 73Z" fill="' + (shirt || '#f3ead8') + '"/>' +
      '<path d="M34 73 L45 100 M66 73 L55 100" stroke="' + trim + '" stroke-width="2.3"/>' +
      '<circle cx="42.5" cy="88" r="1.7" fill="' + trim + '"/><circle cx="57.5" cy="88" r="1.7" fill="' + trim + '"/><circle cx="44.5" cy="95" r="1.7" fill="' + trim + '"/><circle cx="55.5" cy="95" r="1.7" fill="' + trim + '"/>' +
      '<path d="M20 86 L28 84 M80 86 L72 84" stroke="' + trim + '" stroke-width="1.6" opacity=".8"/>';
  }
  function P_stripes(base, line) { return P_body(base) + '<path d="M18 82 H82 M15.5 88 H84.5 M14 94 H86" stroke="' + line + '" stroke-width="2.6"/>'; }
  function P_tricorn(feather) {
    return (feather ? '<path d="M61 32 Q74 11 89 18 Q79 21 66 37Z" fill="' + feather + '"/><path d="M65 31 Q75 19 85 19" stroke="rgba(0,0,0,.25)" stroke-width="1" fill="none"/>' : '') +
      '<path d="M33 39 Q33 22 50 21 Q67 22 67 39Z" fill="#1f1a33"/>' +
      '<path d="M17 42 Q27 29 37 37 Q50 30 63 37 Q73 29 83 42 Q72 39 63 41.5 Q50 37.5 37 41.5 Q28 39 17 42Z" fill="#1f1a33" stroke="#ffc93c" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="29" r="3.5" fill="#f5f2ff"/><circle cx="48.8" cy="28.6" r=".85" fill="#1f1a33"/><circle cx="51.2" cy="28.6" r=".85" fill="#1f1a33"/><path d="M46 33.5 L54 36 M54 33.5 L46 36" stroke="#f5f2ff" stroke-width="1.3" stroke-linecap="round"/>';
  }
  function P_bandana(c, dark, dots) {
    return '<path d="M34 43 Q36 29 50 28 Q64 29 66 43 Q58 37.5 50 37.5 Q42 37.5 34 43Z" fill="' + c + '"/>' +
      (dots ? '<circle cx="42" cy="34" r="1.3" fill="#fff"/><circle cx="50" cy="31" r="1.3" fill="#fff"/><circle cx="58" cy="34" r="1.3" fill="#fff"/><circle cx="46" cy="36" r="1" fill="#fff"/><circle cx="54" cy="36" r="1" fill="#fff"/>' : '') +
      '<circle cx="66" cy="40.5" r="2.6" fill="' + dark + '"/><path d="M66 40 L77 36 L75 43Z M66 41 L74 48 L69 48.5Z" fill="' + dark + '"/>';
  }
  function P_sword(x) {
    return '<path d="M' + x + ' 98 Q' + (x + 10) + ' 78 ' + (x + 22) + ' 58 L' + (x + 24.5) + ' 59.5 Q' + (x + 13) + ' 80 ' + (x + 3) + ' 99Z" fill="#dfe6ef" stroke="#9aa6bd" stroke-width=".8"/>' +
      '<path d="M' + (x - 4) + ' 95.5 L' + (x + 7) + ' 100.5" stroke="#ffc93c" stroke-width="3.2" stroke-linecap="round"/>';
  }
  function P_hoop(x, r) { return '<circle cx="' + x + '" cy="57" r="' + (r || 2.2) + '" fill="none" stroke="#ffc93c" stroke-width="1.3"/>'; }

  /* 海盜船長（也是出題的船長） */
  var C0_BODY = '<circle cx="34" cy="58" r="6.5" fill="#5b3a22"/><circle cx="66" cy="58" r="6.5" fill="#5b3a22"/><circle cx="33" cy="67" r="5.5" fill="#5b3a22"/><circle cx="67" cy="67" r="5.5" fill="#5b3a22"/>' +
    P_coat('#b3262e', '#ffc93c') + P_head('a') +
    '<path d="M45 74 Q50 80 55 74 Q53 85 50 88 Q47 85 45 74Z" fill="#fff" stroke="#d8d2e6" stroke-width=".8"/>' +
    P_eyes('#3a2414') + P_nose('a') +
    '<path d="M37 55 Q38 72 50 74 Q62 72 63 55 Q60 63.5 50 63.5 Q40 63.5 37 55Z" fill="#5b3a22"/>' +
    '<path d="M41 59 Q45.5 55.6 50 58 Q54.5 55.6 59 59 Q54.5 61.6 50 59.8 Q45.5 61.6 41 59Z" fill="#3a2414"/>' +
    '<g class="hat0">' + P_tricorn('#e5484d') + '</g>' + P_hoop(36);
  var C0_MOUTH_HAPPY = '<path class="m-happy" d="M46.5 63.5 Q50 67 53.5 63.5Z" fill="#7a2a1a" stroke="#2a140a" stroke-width="1"/>';
  var C0_MOUTH_SAD = '<path class="m-sad" d="M46.5 66 Q50 63 53.5 66" stroke="#2a140a" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  var CAPTAIN = '<svg class="captain" viewBox="0 0 100 100" aria-hidden="true">' + C0_BODY + C0_MOUTH_HAPPY + C0_MOUTH_SAD + '</svg>';

  /* ===== 十個角色 ===== */
  var CHARS = [
    { name: '海盜船長', d: '<circle cx="50" cy="50" r="50" fill="#3b3170"/>' + C0_BODY + C0_MOUTH_HAPPY +
      '<path class="fx-star" d="M27 22 L28.2 25.2 L31.5 26 L28.2 26.8 L27 30 L25.8 26.8 L22.5 26 L25.8 25.2Z" fill="#fff6c8"/>' },
    { name: '紅巾女海盜', d: '<circle cx="50" cy="50" r="50" fill="#7a2a3a"/>' +
      '<path d="M33 48 Q30 31 50 30 Q70 31 67 48 L71 79 Q63 77 62 64 L38 64 Q37 77 29 79Z" fill="#2a1a14"/>' +
      P_stripes('#f3ead8', '#24406b') + '<path d="M41 73 Q50 81 59 73" stroke="#c0392b" stroke-width="2.6" fill="none"/>' +
      P_head('b') + P_eyes('#2a1a14', true) + P_nose('b') + P_blush() +
      '<path d="M46 60 Q50 63 54 60 Q50 61.2 46 60Z" fill="#c0392b" stroke="#c0392b" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M36 45 Q40 35 50 35 Q60 35 64 45 Q57 39.5 50 41 Q43 39.5 36 45Z" fill="#2a1a14"/>' +
      P_bandana('#1fa9bd', '#16798a', true) + P_hoop(36, 3) +
      '<path class="splat" d="M44.5 55.5 Q46 51.5 50 53.2 Q54 51.5 55.5 55.5 Q55 58.2 52.5 57.6 L52 60 Q51 58.4 50 58.2 Q47.5 58.6 46.5 58 Q44.6 57.6 44.5 55.5Z" fill="#ff8fc0" stroke="#ff5d9c" stroke-width=".6"/>' +
      '<g class="gum"><circle cx="50" cy="63" r="6" fill="#ff8fc0" stroke="#ff5d9c" stroke-width=".7" opacity=".95"/><ellipse cx="47.6" cy="60.8" rx="1.6" ry="1" fill="#fff" opacity=".85"/></g>' },
    { name: '獨眼大副', d: '<circle cx="50" cy="50" r="50" fill="#2e4a6b"/>' +
      P_body('#f3ead8') + '<path d="M34 73 Q21 78 13 100 L42 100Z M66 73 Q79 78 87 100 L58 100Z" fill="#2f7a4a"/><path d="M44 74 L50 84 L56 74" stroke="#c9b48a" stroke-width="1.2" fill="none"/><rect x="12" y="93" width="76" height="5" fill="#5a3418"/><rect x="47" y="92" width="6" height="7" rx="1" fill="#ffc93c"/>' +
      '<g class="swd">' + P_sword(68) + '</g>' + P_head('a') + P_patch('#a2481c') + P_nose('a') +
      '<path d="M38 56 Q40 70 50 71 Q60 70 62 56 Q58 62.5 50 62.5 Q42 62.5 38 56Z" fill="#c0622a"/><path d="M42 59 Q46 56 50 58 Q54 56 58 59 Q54 61 50 59.6 Q46 61 42 59Z" fill="#a2481c"/>' +
      '<path d="M47 63.5 Q50 65.5 53 63.5" stroke="#5a1f10" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M58.5 52.5 L62 58" stroke="#c46a5a" stroke-width="1.3"/>' +
      P_bandana('#f28a2a', '#c96a16', false) },
    { name: '莫霍克砲手', d: '<circle cx="50" cy="50" r="50" fill="#6e2a2a"/>' +
      P_body('#f3c9a5') + '<path d="M34 73 Q21 78 13 100 L40 100 L44 76Z M66 73 Q79 78 87 100 L60 100 L56 76Z" fill="#6b3fa0"/><path d="M41 84 Q46 88 50 84.5 Q54 88 59 84" stroke="#d9a27c" stroke-width="1.2" fill="none"/><rect x="12" y="94" width="76" height="6" fill="#c0392b"/>' +
      '<path d="M26 90 Q28 84 31 90 M28.5 84 V95 M25.5 93 Q28.5 97 31.5 93" stroke="#24406b" stroke-width="1.3" fill="none"/>' +
      P_head('a') + '<path d="M37.5 45 Q38 38 43 35 M62.5 45 Q62 38 57 35" stroke="#d9a27c" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<g class="mhk"><path d="M45 37 Q43.5 23 46.5 14 Q48.6 22 50 11 Q51.4 22 53.5 14 Q56.5 23 55 37Z" fill="#e5622a"/><path d="M48 33 Q48 24 50 18" stroke="#ff9a55" stroke-width="1.2" fill="none"/></g>' +
      P_eyes('#c24a1a') + P_nose('a') +
      '<path d="M40 58.5 Q35.5 56.5 33.5 51.5 Q38 58 44 57 Q47 55.4 50 57.4 Q53 55.4 56 57 Q62 58 66.5 51.5 Q64.5 56.5 60 58.5 Q55 61.2 50 59.6 Q45 61.2 40 58.5Z" fill="#e5622a"/>' +
      '<path d="M45.5 61.5 Q50 65.5 54.5 61.5Z" fill="#fff" stroke="#7a2a1a" stroke-width="1"/>' + P_hoop(36) + P_hoop(64) +
      '<g class="bomb"><circle cx="76" cy="83" r="9.5" fill="#1b1530"/><circle cx="72.8" cy="79.6" r="2.6" fill="#4c4690"/><rect x="73" y="71.5" width="6" height="4.5" rx="1" fill="#3a3560"/>' +
      '<path d="M76 71.5 Q77.5 64.5 84 63" stroke="#c9a46a" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
      '<path class="spark" d="M84.5 58.5 L85.9 61.8 L89.4 62.8 L85.9 63.8 L84.5 67.1 L83.1 63.8 L79.6 62.8 L83.1 61.8Z" fill="#ffd54a"/></g>' +
      '<text class="boom" x="57" y="33" font-size="13" font-weight="900" fill="#ff5d3c" stroke="#fff3b0" stroke-width=".8" font-family="Noto Sans TC, sans-serif">砰！</text>' },
    { name: '鐵盔劍客', d: '<circle cx="50" cy="50" r="50" fill="#2a4a3a"/>' +
      P_body('#c0392b') + '<path d="M22 78 L18 100 M30 75 L28 100 M70 75 L72 100 M78 78 L82 100" stroke="#f3ead8" stroke-width="3"/><rect x="12" y="94" width="76" height="6" fill="#3a2414"/><rect x="47" y="93" width="6" height="7" rx="1" fill="#c3ccdc"/>' +
      P_head('b') +
      '<path d="M37 72 Q40.5 67.5 44 72 Q47 67.5 50 72 Q53 67.5 56 72 Q59.5 67.5 63 72 Q58 78.5 50 78.5 Q42 78.5 37 72Z" fill="#f5f2ff" stroke="#c9c2d8" stroke-width=".8"/>' +
      P_eyes('#1b1530') + P_nose('b') +
      '<g class="stache"><path d="M42.5 58.5 Q47 56 50 58 Q53 56 57.5 58.5" stroke="#1b1530" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M47 62.5 Q50 72 53 62.5Z" fill="#1b1530"/></g>' +
      '<g class="helm"><path d="M44 25 Q50 12 56 25Z" fill="#9aa6bd"/><path d="M33 41 Q33 25 50 24 Q67 25 67 41Z" fill="#c3ccdc"/><path d="M39.5 30 Q43 26.5 47 27" stroke="#fff" stroke-width="1.6" fill="none" opacity=".75"/>' +
      '<path d="M19 45 Q23 35.5 34 40 L66 40 Q77 35.5 81 45 Q66 42 50 42 Q34 42 19 45Z" fill="#9aa6bd" stroke="#7d8794" stroke-width=".8"/></g>' +
      '<path class="sweat" d="M66 41 Q68.6 45.6 66 47.6 Q63.4 45.6 66 41Z" fill="#8fe3f2" stroke="#4fb8cc" stroke-width=".5"/>' },
    { name: '羽毛帽神槍手', d: '<circle cx="50" cy="50" r="50" fill="#1f5a6e"/>' +
      P_coat('#2f5aa8', '#ffc93c') +
      '<g class="gun"><path d="M6 97 L90 49" stroke="#6b3a1a" stroke-width="5" stroke-linecap="round"/><path d="M46 74 L93 47" stroke="#7d8794" stroke-width="2.6" stroke-linecap="round"/><circle cx="30" cy="83" r="2" fill="#ffc93c"/>' +
      '<g class="flower"><path d="M92.5 47 Q93.5 44 92 41.5" stroke="#3ddc97" stroke-width="1.4" fill="none"/><circle cx="92" cy="36.6" r="2.4" fill="#ff7eb6"/><circle cx="95.1" cy="38.9" r="2.4" fill="#ff7eb6"/><circle cx="93.9" cy="42.5" r="2.4" fill="#ff7eb6"/><circle cx="90.1" cy="42.5" r="2.4" fill="#ff7eb6"/><circle cx="88.9" cy="38.9" r="2.4" fill="#ff7eb6"/><circle cx="92" cy="39.8" r="2" fill="#ffd54a"/></g></g>' +
      '<path d="M35 52 Q33 40 38 38 L38.5 57Z M65 52 Q67 40 62 38 L61.5 57Z" fill="#6b4a2a"/>' +
      P_head('a') + P_eyes('#6b4a2a') + P_nose('a') +
      '<path d="M41 58.5 Q38 58 37 55 Q40 58.4 45 57 Q47.5 56 50 57.4 Q52.5 56 55 57 Q60 58.4 63 55 Q62 58 59 58.5 Q54.5 60.5 50 59.2 Q45.5 60.5 41 58.5Z" fill="#6b4a2a"/>' + P_smile() +
      '<path d="M58 34 Q84 12 96 27 Q81 25 64 38Z" fill="#ff7eb6"/><path d="M62 33 Q80 19 92 24" stroke="#d94f8f" stroke-width="1" fill="none"/>' +
      '<path d="M36 39 Q36 23.5 50 23.5 Q64 23.5 64 39Z" fill="#6b3a2a"/><rect x="36" y="33.5" width="28" height="4" fill="#c0392b"/><ellipse cx="50" cy="40" rx="31" ry="5.6" fill="#7d4632"/><path d="M22 40.5 Q50 45 78 40.5" stroke="#5a2e1e" stroke-width="1" fill="none"/>' },
    { name: '骷髏帽刀客', d: '<circle cx="50" cy="50" r="50" fill="#4a2a6e"/>' +
      P_coat('#2f7a4a', '#ffc93c') +
      '<g stroke="#1b1530" stroke-width="4.2" stroke-linecap="round" fill="none"><path d="M35 44 Q30.5 58 33 73"/><path d="M38.5 49 Q36.5 63 38.5 76"/><path d="M65 44 Q69.5 58 67 73"/><path d="M61.5 49 Q63.5 63 61.5 76"/></g>' +
      '<circle cx="33" cy="73" r="1.6" fill="#ffc93c"/><circle cx="67" cy="73" r="1.6" fill="#ffc93c"/>' +
      '<g class="swd2"><path d="M26 98 Q15.5 78 9 56 L11.6 55 Q19.5 76 29 97Z" fill="#dfe6ef" stroke="#9aa6bd" stroke-width=".8"/><path d="M21.5 96 L33 99.5" stroke="#ffc93c" stroke-width="3.2" stroke-linecap="round"/></g>' +
      P_head('c') + P_eyes('#1b1530') + P_nose('c') +
      '<path d="M42.5 58.5 Q47 56 50 58 Q53 56 57.5 58.5" stroke="#1b1530" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M46 62 Q50 75 54 62Z" fill="#1b1530"/><circle cx="50" cy="71" r="1.7" fill="#ffc93c"/>' +
      '<path d="M35 42.5 Q50 36.5 65 42.5 L65 45.5 Q50 40.5 35 45.5Z" fill="#8b4fc9"/>' +
      '<g class="hat6">' + P_tricorn(null) + '</g>' + P_hoop(36) },
    { name: '白鬍子老水手', d: '<circle cx="50" cy="50" r="50" fill="#5a4a2a"/>' +
      P_coat('#24406b', '#ffc93c') + P_head('a') +
      '<path d="M35 51 Q32 40 38.5 37.5 Q36.5 46 38.5 53Z M65 51 Q68 40 61.5 37.5 Q63.5 46 61.5 53Z" fill="#dcdce6"/>' +
      P_eyes('#eceaf2') + '<g class="glasses"><circle cx="44" cy="49" r="4.2" fill="none" stroke="#5a3418" stroke-width="1.3"/><circle cx="56" cy="49" r="4.2" fill="none" stroke="#5a3418" stroke-width="1.3"/><path d="M48.2 49 H51.8" stroke="#5a3418" stroke-width="1.3"/></g>' + P_nose('a') +
      '<path d="M36 54 Q33.5 77 50 81 Q66.5 77 64 54 Q60 63.5 50 63.5 Q40 63.5 36 54Z" fill="#eceaf2"/><path d="M41 59.5 Q45.5 55.8 50 58.2 Q54.5 55.8 59 59.5 Q54.5 62 50 60.2 Q45.5 62 41 59.5Z" fill="#f8f7fc"/>' +
      '<path d="M44 66 Q47 72 45 76 M56 66 Q53 72 55 76" stroke="#cfcde0" stroke-width="1" fill="none"/>' +
      '<path d="M54 62.5 L65 64.5" stroke="#6b3a1a" stroke-width="2.2" stroke-linecap="round"/><rect x="63" y="57.5" width="5.5" height="7.5" rx="1.6" fill="#6b3a1a"/><path d="M65.7 55.5 Q63 51.5 66 48.5 Q69 45.5 66 42" stroke="#d8d2e6" stroke-width="1.2" fill="none" opacity=".85"/>' +
      '<path d="M37.5 38.5 Q39.5 29.5 50 29.5 Q60.5 29.5 62.5 38.5Z" fill="#24406b"/><path d="M36 39.5 Q50 44.5 64 39.5" stroke="#16294a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="34" r="2" fill="#ffc93c"/>' +
      '<g class="crab"><path d="M45 75.5 L41.8 72.8 M55 75.5 L58.2 72.8" stroke="#ff6b5e" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="40.8" cy="71.6" r="2.3" fill="#ff6b5e"/><path d="M39.6 69.8 L40.9 71.5 L39 71.8Z" fill="#eceaf2"/>' +
      '<g class="clawR"><circle cx="59.2" cy="71.6" r="2.3" fill="#ff6b5e"/><path d="M60.4 69.8 L59.1 71.5 L61 71.8Z" fill="#eceaf2"/></g>' +
      '<path d="M45.5 78.5 L43 80.5 M54.5 78.5 L57 80.5" stroke="#ff6b5e" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="50" cy="76.5" rx="5.4" ry="3.5" fill="#ff6b5e"/>' +
      '<path d="M48 74 L47.4 71.2 M52 74 L52.6 71.2" stroke="#ff6b5e" stroke-width="1.1"/><circle cx="47.3" cy="70.6" r="1.3" fill="#fff"/><circle cx="52.7" cy="70.6" r="1.3" fill="#fff"/><circle cx="47.4" cy="70.8" r=".65" fill="#1b1530"/><circle cx="52.6" cy="70.8" r=".65" fill="#1b1530"/>' +
      '<path d="M48.3 77.6 Q50 78.8 51.7 77.6" stroke="#8a2a2a" stroke-width=".8" fill="none" stroke-linecap="round"/></g>' },
    { name: '粉紅千金', d: '<circle cx="50" cy="50" r="50" fill="#7a3a6e"/>' +
      '<ellipse cx="50" cy="29" rx="16.5" ry="14" fill="#8a4a2a"/><circle cx="35.5" cy="52" r="7" fill="#8a4a2a"/><circle cx="64.5" cy="52" r="7" fill="#8a4a2a"/><circle cx="34.5" cy="62" r="5.5" fill="#8a4a2a"/><circle cx="65.5" cy="62" r="5.5" fill="#8a4a2a"/>' +
      '<path d="M12 100 Q14 80 34 74 Q50 83 66 74 Q86 80 88 100Z" fill="#f08bb4"/><path d="M34 74 Q50 87 66 74" stroke="#fff" stroke-width="2.6" fill="none" stroke-dasharray="2 2.2"/><path d="M42 90 Q50 96 58 90" stroke="#d65a92" stroke-width="2" fill="none"/><circle cx="50" cy="93" r="2.2" fill="#d65a92"/>' +
      P_head('a') + '<path d="M43 70 Q50 76 57 70" stroke="#fff" stroke-width="2.2" stroke-dasharray=".1 3.2" stroke-linecap="round" fill="none"/>' +
      P_eyes('#6a3418', true) + P_nose('a') + P_blush() +
      '<path d="M46.5 60 Q50 62.8 53.5 60 Q50 61 46.5 60Z" fill="#e0457b" stroke="#e0457b" stroke-width="1.3" stroke-linejoin="round"/><path d="M58.5 57.5 Q57.6 56.6 58.5 56 Q59.4 56.6 58.5 57.5Z" fill="#1b1530"/>' +
      '<path d="M36 45 Q38 34 50 34 Q62 34 64 45 Q58 38.5 50 40 Q42 38.5 36 45Z" fill="#8a4a2a"/>' +
      '<circle cx="36" cy="56.5" r="1.9" fill="#fff"/><circle cx="64" cy="56.5" r="1.9" fill="#fff"/>' +
      '<ellipse cx="43" cy="22" rx="12.5" ry="4" fill="#1fa9bd"/><path d="M35.5 22 Q36.5 13.5 43.5 13.5 Q50.5 13.5 50.5 22Z" fill="#1fa9bd"/><path d="M48 16 Q60 1 70 8 Q60 10 50.5 20Z" fill="#fff"/><path d="M50 15.5 Q60 6 67 8" stroke="#d8d2e6" stroke-width=".9" fill="none"/>' +
      '<g class="smileye"><path d="M41 49.8 Q44 46.6 47 49.8 M53 49.8 Q56 46.6 59 49.8" stroke="#1b1530" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>' +
      '<g class="fan"><path d="M50 73 L37.5 59 Q50 49 62.5 59Z" fill="#fff6fb" stroke="#f08bb4" stroke-width="1"/><path d="M50 73 L41 55.5 M50 73 L45.5 53.2 M50 73 L50 52.5 M50 73 L54.5 53.2 M50 73 L59 55.5" stroke="#f08bb4" stroke-width=".8"/>' +
      '<path d="M38.5 58.5 Q50 49.6 61.5 58.5" stroke="#d65a92" stroke-width="1.6" fill="none"/><circle cx="50" cy="73" r="1.5" fill="#d65a92"/></g>' },
    { name: '鸚鵡少年', d: '<circle cx="50" cy="50" r="50" fill="#1f6f5c"/>' +
      P_stripes('#f3ead8', '#c0392b') + '<path d="M42 72 L50 83 L58 72Z" fill="#c0392b"/><path d="M50 83 L46 90 M50 83 L54 90" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round"/>' +
      P_head('a') + P_eyes('#a06a2a') + P_nose('a') + P_blush() +
      '<g class="mouthS"><path d="M44.5 59 Q50 65.5 55.5 59Z" fill="#7a2a1a"/><path d="M46 59.4 Q50 61 54 59.4" stroke="#fff" stroke-width="1.2" fill="none"/></g>' +
      '<ellipse class="mouthO" cx="50" cy="61" rx="1.7" ry="2" fill="#7a2a1a"/>' +
      '<circle cx="41" cy="54.5" r=".7" fill="#b9774f"/><circle cx="43" cy="56" r=".7" fill="#b9774f"/><circle cx="57" cy="56" r=".7" fill="#b9774f"/><circle cx="59" cy="54.5" r=".7" fill="#b9774f"/>' +
      '<path d="M35 46 Q33 34 40 32 L41 26.5 L45 30.5 L48 24 L51 30.5 L55 25.5 L57 31.5 L62 28.5 L62 34 Q67 38 65 46 Q60 38 50 39 Q41 38 35 46Z" fill="#c98a3a"/>' +
      '<g class="parrot"><path d="M73.5 78 L70 90 M77.5 79 L78 91" stroke="#ff5d6c" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="77" cy="70" rx="7.5" ry="10" fill="#3ddc97"/><path class="pwing" d="M72 66 Q68 73 72.5 81 Q75 75 77 72.5Z" fill="#1fa9bd"/>' +
      '<circle cx="77" cy="59.5" r="6.2" fill="#3ddc97"/><path d="M74 55 Q74.5 48.5 77.5 52 Q79 47.5 81 53" fill="#ff5d6c"/><path d="M82 58.5 Q90 60 84.5 66.5 Q83.5 62.5 81.5 61.5Z" fill="#ffc93c"/>' +
      '<circle cx="78.6" cy="58" r="1.5" fill="#1b1530"/><circle cx="79" cy="57.6" r=".45" fill="#fff"/></g>' +
      [['nb1', 42, 60], ['nb2', 44.5, 56.5], ['np1', 87, 60], ['np2', 85, 55.5]].map(function (n) {
        return '<g transform="translate(' + n[1] + ' ' + n[2] + ')"><g class="note ' + n[0] + '"><ellipse cx="0" cy="0" rx="1.9" ry="1.4" fill="#ffe27a"/><path d="M1.6 -.3 V-7 Q4.6 -6 4.8 -3.6" stroke="#ffe27a" stroke-width="1.1" fill="none" stroke-linecap="round"/></g></g>';
      }).join('') }
  ];
  var HAT = '<svg class="hat" viewBox="0 0 120 60" aria-hidden="true"><path d="M4 50 Q60 -8 116 50 Q86 38 60 41 Q34 38 4 50Z" fill="#3a2f6e" stroke="#ffc93c" stroke-width="3" stroke-linejoin="round"/><path d="M12 47 Q60 28 108 47" stroke="#ffc93c" stroke-width="3.5" fill="none"/><circle cx="60" cy="22" r="7" fill="#f5f2ff"/><circle cx="57.3" cy="21" r="1.7" fill="#2a2148"/><circle cx="62.7" cy="21" r="1.7" fill="#2a2148"/><path d="M51 31 L69 38 M69 31 L51 38" stroke="#f5f2ff" stroke-width="2.8" stroke-linecap="round"/></svg>';
  var CHEST = '<svg viewBox="0 0 140 110" aria-hidden="true"><ellipse class="glow" cx="70" cy="40" rx="56" ry="34" fill="#ffe27a"/><rect x="14" y="52" width="112" height="52" rx="8" fill="#8a4b1d"/><rect x="14" y="52" width="112" height="12" fill="#6e3a14"/><rect x="62" y="52" width="16" height="52" fill="#e2a630"/><rect x="64" y="66" width="12" height="14" rx="3" fill="#5a3a06"/><rect x="14" y="94" width="112" height="10" rx="4" fill="#6e3a14"/><g class="lid"><path d="M14 52 V40 Q14 14 70 14 Q126 14 126 40 V52 Z" fill="#a85a22"/><path d="M62 15 H78 V52 H62 Z" fill="#f0b53b"/><path d="M14 46 H126 V52 H14 Z" fill="#6e3a14"/></g></svg>';

  function avaSVG(i) { var c = CHARS[(i >= 0 && i < CHARS.length) ? i : 0]; var k = (i >= 0 && i < CHARS.length) ? i : 0; return '<svg class="captain pchar k' + k + '" viewBox="0 0 100 100" aria-hidden="true"><g class="kb">' + c.d + '</g></svg>'; }
  return { CHARS: CHARS, avaSVG: avaSVG, CAPTAIN: CAPTAIN, CHEST: CHEST };
})();

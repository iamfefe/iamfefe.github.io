/* 單字拆解（使用者 2026-12-22）
   依據：英文維基詞典的詞源（拆法），中文意思用下面自己整理的字首／字尾／字根表。
   只拼得出來、但詞源對不上的不拆（例如 mother 不是 moth＋er）。
   window.WordParts.get(word) → { word, parts:[{t, kind, zh, en, ex, sub}], form, ok } */
(() => {
"use strict";
const PRE = {}, SUF = {}, ROOT = {};
const load = (o, s) => s.trim().split("\n").forEach(l => { const [f, zh] = l.split("|"); f.split(",").forEach(x => o[x.trim()] = zh.trim()); });
load(PRE, `
un|不、相反
non|非、不是
in,im,il,ir|進入、在裡面（有時是「不」）
dis,dif|不、分開、相反
mis|錯誤、不好
re|再一次、回來
pre|在前、預先
pro,pur|向前、支持
for|離開、禁止
post|在後
fore|在前、預先
ante|在前
anti|反對、對抗
counter,contra|相反、對抗
ex,ef,e|出去、向外
con,com,col,cor,co|一起、共同
ad,ac,af,ag,al,an,ap,ar,as,at|向、朝著
ab,abs|離開
de|向下、離開、去除
sub,suc,suf,sup,sus|在下面
super,sur|在上面、超過
trans|跨越、轉移
inter|在…之間、互相
intro,intra|向內、在內部
per|穿過、完全
ob,oc,of,op|向著、阻擋
se|分開
syn,sym,syl|一起、相同
out|超過、向外
over|過度、在上面
under|在下面、不足
up|向上
down|向下
en,em|使成為、使進入
be|使…、在
mid|中間
self|自己
semi,hemi|一半
mono,uni|一個
bi,di|兩個
tri|三個
multi,poly|很多
micro|微小
macro|巨大
mega|很大
mini|小型
auto|自己、自動
tele|遠方
cyber|網路、電腦
hyper|過度、在上面
hypo|在下面、不足
eco|環境、生態
bio|生命
geo|地球、土地
photo|光
hydro|水
thermo|熱
electro|電
psycho,psych|心理
neuro|神經
astro|星星
demo|人民
socio|社會
techno|技術
bene|好
mal|壞
philo|愛
homo|相同
hetero|不同
ortho|正、直
pseudo|假的
neo|新
nano|奈米、極小
agri,agro|農業
aero|空氣、航空
video|影像
para|旁邊、防護
peri|周圍
circum|周圍
dia|穿過、之間
epi|在上面
meta|超越、改變
ultra|極度、超過
extra|在外、額外
vice|副的
a|在…；或「沒有」
`);
load(SUF, `
er,or|做這件事的人或工具
ar|…的；或做…的人
ist|從事…的人、信奉…的人
ian,an|…的人、…的
ee|被…的人
ess|女性
ness|名詞：…的性質、狀態
ment|名詞：動作或結果
tion,sion,ion,ation,ition|名詞：動作或結果
ity,ty|名詞：…的性質
ance,ence,ancy,ency|名詞：狀態、性質
ship|名詞：身分、關係、技能
hood|名詞：時期、身分
dom|名詞：領域、狀態
ism|名詞：主義、行為
age|名詞：動作、總稱、費用
al,ial,ual|形容詞：…的（有時是名詞）
ful|形容詞：充滿…的
less|形容詞：沒有…的
ous,ious,eous|形容詞：有…性質的
able,ible|形容詞：可以被…的
ive,ative,itive|形容詞：有…傾向的
ic,ical|形容詞：…的
ary,ory|與…有關的；…的地方
ish|形容詞：有點像…的
y|形容詞或名詞：有…的、…的狀態
ly|副詞：…地（有時是形容詞）
ward,wards|朝…方向
wise|在…方面、以…方式
ize,ise|動詞：使…化
ify,fy|動詞：使成為…
ate|動詞：使…（有時是形容詞、名詞）
en|使變成…；或「…做的」
ure|名詞：動作、結果
ice|名詞：性質、狀態
ant,ent|…的；做…的人或物
ology,logy|…學、研究
graph|寫、畫、記錄下來的東西
graphy|書寫、記錄的方法
phone|聲音
scope|觀看的儀器
meter|測量的儀器
cracy|統治
cide|殺
ette,let|小的
th|名詞：狀態；或「第…」
ing|正在…；或動作本身
ed|過去式；或「被…的」
s,es|複數；或第三人稱單數
est|最…
ren|複數
ware|製品、軟硬體
some|容易…的
proof|防…的
free|沒有…的
fication,ication|名詞：使成為…、…化
sophy|智慧
logist|研究…的人
man|人
like|像…的
fold|…倍
teen|十幾
ster|…的人
`);
/* 寫法|意思|詞源裡要出現的拉丁／希臘字（正規表示式）|例字 */
`
port|搬運、攜帶|port[oa]|import,export,support
spect,spec,spic,spise|看|spec|respect,prospect,spectator
dict,dic|說|dic[ot]|dictionary,contradict,verdict
struct,stru|建造|stru|structure,destruction,instruct
duc,duce,duct|引導、帶領|duc[ot]|introduce,conduct,reduce
ject|投、丟|iect|jact|iac|jec|project,reject,inject
mit,miss,mis|送出|mitt|miss|submit,permit,mission
scrib,scribe,script|寫|scri|describe,manuscript,subscribe
vis,vid,vide,view|看|vid|vis|vision,video,visible
vert,vers,verse|轉|vert|vers|convert,reverse,version
form|形狀、形成|form|reform,transform,uniform
fer|帶、拿|fer|transfer,offer,prefer
tract|拉|tract|trah|attract,contract,extract
press|壓|press|prem|express,pressure,impress
pos,pose,posit,pon,pone|放|pon|posit|posu|poser|position,compose,postpone
ced,cede,ceed,cess|走、讓步|ced|cess|proceed,access,precede
ceive,cept,ceipt|拿、接受|cip|cep|cap|receive,accept,concept
fect,fact,fic,fice|做|fac|fec|fic|effect,factory,affect
tain,ten,tent|握住、保持|ten|contain,maintain,obtain
tend,tens,tense|伸展|ten[ds]|extend,intend,attend
gress,grad,grade|走、步伐|gress|grad|progress,gradual,congress
pel,puls,pulse|推|pell|puls|expel,compel,impulse
clud,clude,clus,cluse|關|clud|claud|clus|include,exclude,conclude
rupt|打破|rupt|rump|interrupt,erupt,bankrupt
cur,curr,curs,course|跑|curr|curs|current,occur,cursor
ven,vent,vene|來|ven|event,prevent,invent
sist,stitut,stitute,sta,stat|站、立|sist|sta|insist,constitute,station
scend|爬|scend|scand|ascend,descend,transcend
spir,spire|呼吸|spir|inspire,expire,spirit
vok,voke,voc|叫、聲音|voc|provoke,vocal,vocabulary
quir,quire,quest,quisit|尋求、問|quaer|quir|quer|quis|quest|require,request,inquire
sequ,secut,secute,sue|跟隨|sequ|secut|sequence,execute,consequence
serv,serve|保存、服務|serv|conserve,reserve,preserve
solv,solve,solut,solute|鬆開、解開|solv|solu|resolve,solution,dissolve
sum,sume,sumpt|拿、取用|sum|assume,consume,resume
sent,sens,sense|感覺|(?<![eb])sen[ts]|consent,sensitive,sentiment
sign|記號|sign|design,signal,signature
nounc,nounce,nunci|宣布|nunt|nunc|announce,pronounce,pronunciation
min|小|min|diminish,minor,minimum
mot,mote,mov,move|移動|mov|mot|motion,remove,promote
mand,mend|命令、託付|mand|command,demand,recommend
memor,mem,member|記憶|memor|memory,remember,memorial
ment|心、想|men[ts]|mental,mention,comment
mort|死|mort|mortal,mortgage,immortal
nat,nasc|出生|nat|nasc|nation,nature,native
nov|新|nov|novel,innovation,renovate
ped,pod|腳|ped|pod|pedal,expedition,pedestrian
pend,pens,pense|懸掛、付錢|pend|pens|depend,suspend,expense
plic,plicat,ply,ploy,plex|折疊|plic|plect|plex|apply,complicated,complex
plet,plete,ple,pli|充滿|ple|complete,supply,plenty
prob,prov,prove|測試、證明|prob|approve,probable,improve
rect,reg|直、統治|reg|rect|correct,direct,regular
sect,sec|切|sec|section,insect,intersection
simil,sembl,semble|相像|simil|simul|similar,resemble,assemble
tact,tang,tag|接觸|tang|tact|contact,intact,tangible
terr,terra,terrane,terranean|土地|terr|territory,terrain,terrestrial
test|作證|test|protest,contest,testify
tribut,tribute|給、分配|tribu|contribute,distribute,attribute
vac,van|空|vac|van|vacation,vacuum,vacant
val,vail|價值、強|val|value,evaluate,valid
viv,vive|生命、活|viv|survive,revive,vivid
volv,volve,volut|滾、轉|volv|volu|involve,evolve,revolution
cred|相信|cred|credit,incredible,credible
cogn,gnos|知道|gno|recognize,diagnose,ignore
corp,corpor|身體|corp|corporation,corporate,incorporate
creas,crease|生長|cresc|crea|increase,decrease,create
dur,dure|持久、硬|dur|during,durable,endure
equ|相等|aequ|equ|equal,equation,adequate
fid,fide|信任|fid|confident,confide,fidelity
fin,fine|結束、界限|fin|final,define,finish
flect,flex|彎曲|flect|flex|reflect,flexible,reflex
flu,fluct|流|flu|fluent,influence,fluid
fus,fuse|倒、流|fund|fus|confuse,refuse,diffuse
gener,gen|產生、種類|gen|generate,gene,genius
hibit|握、持有|hib|hab|exhibit,prohibit,habit
leg|法律|legal|\blex|legal,illegal,legislation
lect,leg|選、讀|leg|lect|collect,select,elect
liber|自由|liber|liberty,liberal,liberate
loc,locat|地方|loc|location,local,allocate
loqu,locut|說話|loqu|eloquent,colloquial
lumin|光|lum|illuminate,luminous
magn|大|magn|magnify,magnificent
manu,man|手|man|manual,manufacture,manage
medi|中間|medi|medium,mediate,immediate
merg,merge,mers,merse|沉入|merg|mers|emerge,merge,immerse
oper|工作|oper|operate,opera,cooperate
part|部分|part|partial,participate,particle
pass|走過、通過|pass|passage,passenger,surpass
pet,pete|追求|pet|compete,appetite,petition
popul,publ|人民|popul|publ|popular,population,public
prec,preci|價格|preti|appreciate,precious
prim,prin|第一|prim|prin|primary,prime,principal
rog|問、要求|rog|interrogate,arrogant
sci|知道|sci|science,conscious,conscience
stinct,stinguish|刺、區分|sting|instinct,distinguish,extinct
strict,string,strain,strai|拉緊|string|strict|restrict,strict,restrain
tempor,temp|時間|temp|temporary,contemporary,tempo
termin|界限、結束|termin|terminal,terminate,determine
tort|扭|torq|tort|distort,torture
turb|攪亂|turb|disturb,turbulence
urb|城市|urb|urban,suburb
ver|真實|ver[ua]|verify,verdict,very
vinc,vince,vict|戰勝|vinc|vict|convince,victory,province
grav|重|grav|gravity,grave,aggravate
grat|感謝、喜悅|grat|grateful,gratitude,congratulate
graph,graphy,gram|寫、畫|graph|gram|γραφ|paragraph,program,grammar
log,logy,logue|說話、學問|log|λογ|dialogue,logic,catalogue
path,pathy|感覺、病|path|παθ|sympathy,empathy,pathetic
phon,phone|聲音|phon|φων|telephone,symphony,microphone
scop,scope|觀看|scop|σκοπ|telescope,microscope
meter,metr|測量|metr|μετρ|thermometer,diameter,geometry
chron,chronic|時間|chron|χρον|chronic,synchronize
crat,cracy|統治|crat|κρατ|democracy,bureaucracy
morph|形狀|morph|μορφ|metamorphosis
nom,nomy|法則、管理|nom|νομ|economy,astronomy,autonomy
phil|愛|phil|φιλ|philosophy,philosopher
polis,polit|城市|poli|πολι|politics,police,metropolis
therm|熱|therm|θερμ|thermal,thermometer
the,theo|神|theo|θεο|theology
cis,cise,cide|切|cid|cis|caed|decide,precise,scissors
sid,side,sess|坐|sid|sed|sess|president,reside,session
lingu,langu|舌頭、語言|lingu|langu|language,bilingual,linguistic
docu,doc|教、證明|doc|document,doctor
hospit,host|客人、主人|hospit|hospital,hospitality
aud,audi|聽|aud|audience,audio,auditorium
bat,batt|打|bat|battle,combat,debate
cent|百|\bcentum|\bcenti|\bcentesim|percent|century,percent,centimeter
civi,civ|公民|civ|civil,civilian,civilization
cord|心|cord|record,accord,discord
firm|堅固|firm|confirm,affirm
fort,forc,force|強壯、力量|fort|comfort,effort,enforce
jud,judic,just|判斷、公正|iu[ds]|jus|judi|justice,prejudice,adjust
labor|勞動|labor|laboratory,collaborate
lev,lief,lieve|舉起、減輕|lev|elevator,relief,relieve
publ|人民、公眾|publ|public,publish
sal|鹽|sal|salary,salad
sur,secur|安全|secur|secure,insurance
vit|生命|\bvita|vitamin,vital
annu,enni|年|ann|enn|annual,anniversary
fam,fess|說|f[ae][mst]|famous,confess,professor
thesis,thes|放置|the[ts]|θε|hypothesis,synthesis
`.trim().split("\n").forEach(l => {
  const p = l.split("|"), forms = p[0].split(","), ex = p[p.length - 1].split(","), zh = p[1], re = new RegExp(p.slice(2, -1).join("|"));
  forms.forEach(f => (ROOT[f] = ROOT[f] || []).push({ zh, re, ex }));
});

/* ---------- 讀維基詞典 ---------- */
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const cache = new Map();   // 小寫字 → { ok, ety, body, title }
async function fetchPages(words){
  const need = [...new Set(words)].filter(w => !cache.has(w));
  if (!need.length) return;
  const titles = [...new Set(need.flatMap(w => [w, w[0].toUpperCase() + w.slice(1)]))].slice(0, 50);
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  const url = "https://en.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&origin=*&titles=" + encodeURIComponent(titles.join("|"));
  try {
    let r = await fetch(url, { signal: ctl.signal });
    if (r.status === 429) { await new Promise(ok => setTimeout(ok, 2500)); r = await fetch(url, { signal: ctl.signal }); }   // 查太快被擋：等一下再試一次
    if (!r.ok) throw new Error("http " + r.status);
    const d = await r.json(), by = {};
    for (const p of d.query.pages) if (p.revisions) by[p.title] = p.revisions[0].slots.main.content;
    for (const w of need) {
      const src = [by[w], by[w[0].toUpperCase() + w.slice(1)]].map(english).find(Boolean) || "";
      cache.set(w, firstEty(src));
    }
  } finally { clearTimeout(t); }
}
const english = t => t && (t.split(/^==\s*English\s*==\s*$/m)[1] || "").split(/^==[^=]/m)[0];
// 只看第一個詞源（number 的第二個詞源是 numb＋er「更麻」，不能拿來拆）
function firstEty(en){
  en = en.replace(/<!--[\s\S]*?-->/g, "").replace(/<ref[^>]*\/>/g, "").replace(/<ref[\s\S]*?<\/ref>/g, "");
  const m = en.match(/^===\s*Etymology[^=]*===\s*\n([\s\S]*?)(?=^==)/m);
  const from = m ? en.slice(m.index + m[0].length) : en;
  return { has: !!en, ety: m ? m[1] : "", body: from.split(/^===\s*Etymology/m)[0] };
}
function templates(s){   // 找出所有 {{…}}（含巢狀），回傳 [內容…]
  const out = [], st = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === "{" && s[i + 1] === "{") { st.push(i + 2); i++; }
    else if (s[i] === "}" && s[i + 1] === "}" && st.length) { const a = st.pop(); out.push([a, s.slice(a, i)]); i++; }
  }
  return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function args(t){   // 用 | 切開，但不切 [[ ]]、{{ }}、< > 裡面的
  const out = []; let cur = "", d = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i], two = t.substr(i, 2);
    if (two === "[[" || two === "{{") { d++; cur += two; i++; continue; }
    if ((two === "]]" || two === "}}") && d) { d--; cur += two; i++; continue; }
    if (c === "<") d++; else if (c === ">" && d) d--;
    if (c === "|" && !d) { out.push(cur); cur = ""; } else cur += c;
  }
  out.push(cur); return out.map(x => x.trim());
}
const clean = s => (s || "").replace(/\{\{[^{}]*\}\}/g, "").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/'''?/g, "").trim();
const AF = { af: 1, affix: 1, surf: 1, "surface analysis": 1, com: 1, compound: 1, blend: 1, "com+": 1, "af+": 1, univ: 1, univerbation: 1,
  pre: "p", prefix: "p", suf: "s", suffix: "s", con: "c", confix: "c", ety: "e", etymon: "e" };
function term(raw, gloss){
  const mod = {}; let t = raw.replace(/<(\w+):([^<>]*)>/g, (_, a, b) => (mod[a] = b, "")).replace(/<.*$/, "");
  t = clean(t);
  if (/^[a-z-]{2,8}:/.test(t)) return null;   // 別的語言的字
  if (!/^-?[A-Za-z][A-Za-z']*-?$/.test(t)) return null;
  return { t, en: clean(gloss || mod.t || mod.id || "") };
}
// 拆出來的字要在原字裡看得到（chicken＝cock＋-en、believe＝be＋leave 這種古英文來源看不出來，不列）
const looks = (word, ts) => { let at = 0; return ts.every(x => { const b = x.t.replace(/-/g, "").toLowerCase(), i = word.indexOf(b.slice(0, Math.min(2, b.length)), at); if (i < 0 || (!at && i)) return false; at = i + 1; return true; }); };
function affixes(ety, word){
  for (const tp of templates(ety)) {
    const a = args(tp), kind = AF[a[0].toLowerCase()];
    if (!kind) continue;
    const named = {}, pos = [];
    for (const x of a.slice(1)) { const m = x.match(/^([a-z]+\d*)=([\s\S]*)$/); if (m) named[m[1]] = m[2]; else pos.push(x); }
    while (pos[0] && pos[0][0] === "+") pos.shift();
    if (pos.shift() !== "en") continue;
    let list = pos;
    if (kind === "e") {   // {{etymon|en|:inh|…|:af|un-|happy}}
      const i = pos.findIndex(x => /^:(af|afeq|surf|com|blend|univ)\b/.test(x));
      if (i < 0) continue;
      list = []; for (const x of pos.slice(i + 1)) { if (x[0] === ":") break; list.push(x); }
    }
    const ts = list.map((x, i) => x && term(x, named["t" + (i + 1)] || named["gloss" + (i + 1)] || named["id" + (i + 1)]));
    if (ts.length < 2 || ts.some(x => !x)) continue;
    const n = ts.length;
    ts.forEach((x, i) => {
      if (/^-|-$/.test(x.t)) return;
      if (kind === "p" && i < n - 1) x.t += "-";
      if (kind === "s" && i > 0) x.t = "-" + x.t;
      if (kind === "c") x.t = i === n - 1 ? "-" + x.t : i === 0 ? x.t + "-" : x.t;
    });
    if (!/^-|-$/.test(ts[n - 1].t) && /^(ment|tion|ation|ity|ness|ance|ence|ize|ify|ous|ive)$/.test(ts[n - 1].t)) ts[n - 1].t = "-" + ts[n - 1].t;
    ts.blend = a[0].toLowerCase() === "blend" || pos.some(x => /^:blend/.test(x));
    if (!ts.blend && !looks(word, ts)) continue;
    return ts;
  }
  return null;
}
// 詞源裡的拉丁文／希臘文／法文原字（不含英文說明，免得「part」「form」這種說明文字也算對上）
const OLD = /^(la|grc|fro|frm|fr|xno|it)(-|$)/;
function foreign(ety){
  const out = [];
  for (const tp of templates(ety)) {
    const a = args(tp).filter(x => !/^[a-z]+\d*=/.test(x));
    if (/^(cog|noncog|ncog|nc|doublet|dbt|root)/.test(a[0])) continue;
    if (OLD.test(a[1] || "")) out.push(...(/^(m|l|mention|link|m\+)$/.test(a[0]) ? a.slice(2, 4) : a.slice(2)));
    else if (a[1] === "en" && OLD.test(a[2] || "")) out.push(...a.slice(3, 5));
    for (const x of a) { const m = x.match(/^(la|grc|fro|frm|fr)[a-z-]*:([^<]+)/); if (m) out.push(m[2]); }
  }
  return plain(out.map(x => clean(x.replace(/<[^<>]*>/g, ""))).join(" "));
}
// 字首＋字根＋字尾要剛好拼滿整個字，而且詞源裡真的有那個拉丁／希臘字
function byRoot(word, ety){
  if (word === "office") return null;   // 其實是 opus（工作）＋facere（做），不是 of＋fice
  const src = foreign(ety), hit = {};
  for (const f in ROOT) { if (!word.includes(f)) continue; const r = ROOT[f].find(x => x.re.test(src)); if (r) hit[f] = r; }
  if (!Object.keys(hit).length) return null;
  let best = null;
  const go = (i, st, acc) => {   // st 0：還在字首、1：已有字根
    if (i === word.length || (st && word.slice(i) === "e" && acc[acc.length - 1].kind === "root")) {
      if (st && acc.length > 1) {
        const score = acc.reduce((s, p) => s + (p.kind === "root" ? p.t.length * 3 : p.t.replace(/-/g, "").length), 0) - acc.length * 2;
        if (!best || score > best.score) best = { score, parts: acc };
      }
      return;
    }
    if (acc.length > 4) return;
    for (let j = i + 1; j <= word.length; j++) {
      const s = word.slice(i, j);
      if (st === 0 && PRE[s] && j < word.length && s !== "a" && s !== "be") go(j, 0, [...acc, { t: s + "-", kind: "pre", zh: PRE[s] }]);
      if (hit[s] && !(st === 1 && s === "ment")) go(j, 1, [...acc, { t: s, kind: "root", zh: hit[s].zh, ex: hit[s].ex.filter(x => x !== word) }]);
      if (st === 1 && SUF[s] && !/^(s|es|ed|est|ren|ing)$/.test(s)) go(j, 1, [...acc, { t: "-" + s, kind: "suf", zh: SUF[s] }]);
    }
  };
  go(0, 0, []);
  return best && best.parts;
}
// in- 接這些本土字時是「裡面」，不是「不」
const INSIDE = /^(put|come|side|land|door|doors|born|sight|flow|take|field|mate|set|step|deed|still|to|let|lay|law|laws|bound|coming|going|built|stall|grown|form)$/;
const FORM = [[/^(plural of|noun form of)$/, "複數"], [/^(past of|en-past of)$/, "過去式／過去分詞"], [/^(simple past of|en-simple past of)$/, "過去式"], [/^(past participle of)$/, "過去分詞"],
  [/^(present participle of|gerund of)$/, "進行式（-ing）"], [/^(third-person singular of|en-third-person singular of)$/, "第三人稱單數"], [/^comparative of$/, "比較級"], [/^superlative of$/, "最高級"]];
const TAGS = [[/\bing-form\b|\bing\b/, "進行式（-ing）"], [/\bcomd\b|comparative/, "比較級"], [/\bsupd\b|superlative/, "最高級"], [/\bs-verb-form\b|\b3\b/, "第三人稱單數"], [/\bed-form\b/, "過去式／過去分詞"], [/\bpast\b.*\bpart|\bpast\|ptcp/, "過去分詞"], [/\bspast\b|\bpast\b/, "過去式"], [/\bp\b|plural/, "複數"]];
function formOf(body){
  const line = (body.match(/^# .*$/m) || [""])[0];
  for (const tp of templates(line)) {
    const a = args(tp), n = a[0].toLowerCase();
    if (a[1] !== "en" || !a[2]) continue;
    const base = clean(a[2].replace(/<.*$/, ""));
    if (!/^[A-Za-z]+$/.test(base)) continue;
    const f = FORM.find(x => x[0].test(n)); if (f) return { base, name: f[1] };
    if (/^(infl of|inflection of)$/.test(n)) { const g = TAGS.find(x => x[0].test(a.slice(3).join("|"))); if (g) return { base, name: g[1] }; }
  }
  return null;
}
function split(word){
  const pg = cache.get(word);
  if (!pg || !pg.has) return { parts: null, form: null };
  const af = affixes(pg.ety, word), rt = byRoot(word, pg.ety), bare = p => p.map(x => x.t.replace(/-/g, "").toLowerCase()).join("+");
  if (af && rt && bare(af) === bare(rt)) return { parts: rt };   // transport 的 port 是「搬運」不是「港口」
  if (af) return { blend: af.blend, parts: Array.from(af).map(x => {
    const s = x.t.replace(/-/g, "").toLowerCase();
    // 接在完整英文字前面的 in-／im-／il-／ir- 幾乎都是「不」（independent、impossible）
    if (/-$/.test(x.t)) return { t: x.t, kind: "pre", zh: /^i[nmlr]$/.test(s) && !af.some(y => INSIDE.test(y.t)) && !/\b(in|into|inside|within)\b/i.test(x.en) ? "不、沒有" : PRE[s] || "", en: x.en };
    if (/^-/.test(x.t)) return { t: x.t, kind: "suf", zh: SUF[s] || (ROOT[s] ? ROOT[s][0].zh : ""), en: x.en };
    return { t: x.t, kind: "word", zh: "", en: x.en };
  }) };
  if (rt) return { parts: rt };
  return { parts: null, form: formOf(pg.body) };
}
async function get(word){
  word = word.toLowerCase();
  await fetchPages([word]);
  const out = Object.assign({ word, ok: true, known: cache.get(word).has }, split(word));
  let level = out.form ? [out.formSub = { t: out.form.base, kind: "word" }] : (out.parts || []);
  const seen = new Set([word]);
  for (let d = 0; d < 2; d++) {   // 拆出來的字還能再拆就往下拆，最多兩層
    const ws = level.filter(p => p.kind === "word" && p.t.length > 3 && !seen.has(p.t.toLowerCase()));
    if (!ws.length) break;
    try { await fetchPages(ws.map(p => p.t.toLowerCase())); } catch { break; }
    level = [];
    for (const p of ws) { const w = p.t.toLowerCase(); seen.add(w); const s = split(w); if (s.parts) { p.sub = s.parts; level.push(...s.parts); } }
  }
  return out;
}
window.WordParts = { get, fetchPages };
})();

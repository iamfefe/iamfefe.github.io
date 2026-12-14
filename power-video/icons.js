/* 節電影片：黑白網點＋白邊貼紙風格的圖示（自己畫的 SVG，不用外部圖片） */
(function(){
"use strict";
var K='#111', S=' stroke="'+K+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
var HT='url(#pv-ht)', HTD='url(#pv-htd)';

/* 網點圖樣：放一個隱藏的 svg defs，整頁共用 */
var defs=document.createElement('div');
defs.setAttribute('aria-hidden','true');
defs.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
defs.innerHTML='<svg width="0" height="0"><defs>'+
  '<pattern id="pv-ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#d6d6d6"/><circle cx="3" cy="3" r="1.6" fill="'+K+'"/></pattern>'+
  '<pattern id="pv-htd" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#8c8c8c"/><circle cx="2.5" cy="2.5" r="1.7" fill="'+K+'"/></pattern>'+
  '<pattern id="pv-hty" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#ffd23f"/><circle cx="3" cy="3" r="1.3" fill="#e0312b" fill-opacity=".55"/></pattern>'+
  '</defs></svg>';
document.body.insertBefore(defs,document.body.firstChild);

function svg(vb,body,cls){return '<svg class="'+(cls||'stk')+'" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';}

/* ---------- 大圖示 (0 0 120 120) ---------- */
var BIG={
camera:'<g'+S+'><rect x="22" y="26" width="26" height="14" rx="3" fill="'+K+'"/><rect x="8" y="36" width="104" height="64" rx="9" fill="'+HT+'"/>'+
  '<rect x="8" y="54" width="104" height="30" fill="'+HTD+'"/><rect x="86" y="43" width="18" height="9" rx="2" fill="#fff"/>'+
  '<circle cx="58" cy="69" r="27" fill="#fff"/><circle cx="58" cy="69" r="18" fill="'+K+'"/><circle cx="51" cy="62" r="5" fill="#fff" stroke="none"/></g>',
clapper:(function(){var st='';for(var i=0;i<5;i++){st+='<path d="M'+(20+i*20)+' 0h10l-6 14h-10z" fill="'+K+'"/>';}
  return '<g'+S+'><rect x="12" y="50" width="96" height="58" rx="4" fill="'+K+'"/>'+
  '<g transform="translate(0 50)"><rect x="12" y="0" width="96" height="14" fill="#fff"/><g stroke="none">'+st+'</g><rect x="12" y="0" width="96" height="14" fill="none"/></g>'+
  '<g transform="rotate(-17 12 48)"><g transform="translate(0 30)"><rect x="12" y="0" width="96" height="14" fill="#fff"/><g stroke="none">'+st+'</g><rect x="12" y="0" width="96" height="14" fill="none"/></g></g>'+
  '<circle cx="13" cy="48" r="4" fill="'+K+'"/><path d="M24 78h34M24 89h50M24 99h26" stroke="#fff" stroke-width="3"/>'+
  '<rect x="70" y="76" width="28" height="22" fill="none" stroke="#fff" stroke-width="2.5"/></g>';})(),
megaphone:'<g'+S+'><path d="M34 46 L86 20 L86 100 L34 74 Z" fill="'+HT+'"/><ellipse cx="86" cy="60" rx="10" ry="40" fill="#fff"/><ellipse cx="86" cy="60" rx="4" ry="22" fill="'+K+'"/>'+
  '<rect x="14" y="44" width="22" height="32" rx="5" fill="'+K+'"/><path d="M44 72 L50 102 L63 100 L58 77" fill="'+K+'"/>'+
  '<path d="M104 42 q8 18 0 36 M112 32 q13 28 0 56" fill="none"/></g>',
script:'<g'+S+'><g transform="rotate(-8 56 60)"><rect x="20" y="10" width="68" height="96" rx="3" fill="#fff"/><rect x="20" y="10" width="68" height="16" fill="'+HT+'"/>'+
  '<path d="M30 40h48M30 52h48M30 64h34M30 76h44M30 88h26" stroke-width="3"/></g>'+
  '<g transform="rotate(36 84 70)"><rect x="76" y="22" width="17" height="72" fill="'+HT+'"/><rect x="76" y="22" width="17" height="11" fill="'+K+'"/>'+
  '<path d="M76 94 L84.5 114 L93 94 Z" fill="#fff"/><path d="M82 108 L84.5 114 L87 108Z" fill="'+K+'"/></g></g>',
reel:(function(){var h='';for(var i=0;i<6;i++){var a=i*Math.PI/3;h+='<circle cx="'+(54+21*Math.cos(a)).toFixed(1)+'" cy="'+(54+21*Math.sin(a)).toFixed(1)+'" r="9" fill="#fff"/>';}
  return '<g'+S+'><path d="M80 88 L118 98 L113 118 L74 108 Z" fill="'+K+'"/><path d="M84 98h4M95 101h4M106 104h4" stroke="#fff" stroke-width="3"/>'+
  '<circle cx="54" cy="54" r="46" fill="'+HT+'"/><circle cx="54" cy="54" r="36" fill="none" stroke-width="2.5"/>'+h+'<circle cx="54" cy="54" r="7" fill="'+K+'"/></g>';})(),
clipboard:'<g'+S+'><rect x="18" y="14" width="84" height="102" rx="9" fill="'+HT+'"/><rect x="29" y="27" width="62" height="80" rx="2" fill="#fff"/>'+
  '<rect x="42" y="6" width="36" height="17" rx="5" fill="'+K+'"/><path d="M37 46l6 6 10-12M37 68l6 6 10-12M37 90l6 6 10-12" fill="none" stroke-width="4.5"/>'+
  '<path d="M62 48h20M62 70h20M62 92h14" stroke-width="3"/></g>',
headphones:'<g'+S+'><path d="M20 72 V60 a40 40 0 0 1 80 0 V72" fill="none" stroke-width="10"/><path d="M20 72 V60 a40 40 0 0 1 80 0 V72" fill="none" stroke="#fff" stroke-width="3"/>'+
  '<rect x="8" y="62" width="28" height="46" rx="10" fill="'+HT+'"/><rect x="84" y="62" width="28" height="46" rx="10" fill="'+HT+'"/>'+
  '<rect x="30" y="70" width="10" height="30" rx="4" fill="'+K+'"/><rect x="80" y="70" width="10" height="30" rx="4" fill="'+K+'"/>'+
  '<path d="M56 36 v24" stroke-width="4"/><circle cx="50" cy="62" r="7" fill="'+K+'"/><path d="M56 36 l12 4" /></g>',
bolt:'<g'+S+'><path d="M68 4 L22 68 H54 L42 116 L98 44 H64 Z" fill="url(#pv-hty)"/></g>',
plug:'<g'+S+'><path d="M60 86 V100 q0 14 -16 14 H4" fill="none" stroke-width="8"/><path d="M60 86 V100 q0 14 -16 14 H4" fill="none" stroke="#fff" stroke-width="2"/>'+
  '<rect x="44" y="16" width="9" height="26" rx="2" fill="#fff"/><rect x="67" y="16" width="9" height="26" rx="2" fill="#fff"/>'+
  '<rect x="32" y="38" width="56" height="50" rx="11" fill="'+HT+'"/><rect x="32" y="62" width="56" height="10" fill="'+K+'"/></g>',
film:(function(){var h='';for(var i=0;i<14;i++){h+='<rect x="'+(6+i*22)+'" y="5" width="10" height="8" rx="1.5" fill="#fff"/><rect x="'+(6+i*22)+'" y="47" width="10" height="8" rx="1.5" fill="#fff"/>';}
  var fr='';for(var j=0;j<6;j++){fr+='<rect x="'+(8+j*52)+'" y="18" width="44" height="24" fill="'+HT+'"/>';}
  return '<rect x="0" y="0" width="320" height="60" fill="'+K+'"/>'+h+fr;})()
};
function big(name){return svg(name==='film'?'0 0 320 60':'0 0 120 120',BIG[name]);}

/* ---------- 鏡頭示意圖 (0 0 160 90) ---------- */
var NS=' vector-effect="non-scaling-stroke"';
function person(cx,top,h,fill){ /* 全身高度 h，頭頂在 top */
  var s=h/100, f=fill||HT;
  return '<g transform="translate('+cx+' '+top+') scale('+s+')" stroke="'+K+'" stroke-width="2.5" stroke-linejoin="round">'+
    '<rect x="-15" y="58" width="12" height="42" rx="3" fill="'+f+'"'+NS+'/><rect x="3" y="58" width="12" height="42" rx="3" fill="'+f+'"'+NS+'/>'+
    '<path d="M-22 26 Q0 16 22 26 L20 64 H-20 Z" fill="'+f+'"'+NS+'/><circle cx="0" cy="10" r="10" fill="#fff"'+NS+'/>'+
    '<path d="M-10 6 Q0 -6 10 6" fill="'+K+'"'+NS+'/></g>';}
function cam(x,y,rot,s){s=s||1;return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')" stroke="'+K+'" stroke-width="2" stroke-linejoin="round">'+
  '<rect x="-14" y="-9" width="24" height="18" rx="3" fill="'+HT+'"'+NS+'/><path d="M10 -5 L20 -10 V10 L10 5Z" fill="'+K+'"'+NS+'/><circle cx="-6" cy="-13" r="4" fill="#fff"'+NS+'/><circle cx="4" cy="-13" r="4" fill="#fff"'+NS+'/></g>';}
function arrow(x1,y1,x2,y2,w){w=w||3;var a=Math.atan2(y2-y1,x2-x1),L=9,p=function(d){return (x2-L*Math.cos(a+d)).toFixed(1)+' '+(y2-L*Math.sin(a+d)).toFixed(1);};
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#e0312b" stroke-width="'+w+'" stroke-linecap="round" fill="none"/><path d="M'+x2+' '+y2+' L'+p(.45)+' L'+p(-.45)+' Z" fill="#e0312b"/>';}
var CLIP=0;
function frame(inner){var id='pvc'+(CLIP++);return svg('0 0 160 90','<defs><clipPath id="'+id+'"><rect x="2" y="2" width="156" height="86" rx="6"/></clipPath></defs>'+
  '<rect x="2" y="2" width="156" height="86" rx="6" fill="#f3f3f0"/><g clip-path="url(#'+id+')">'+inner+'</g><rect x="2" y="2" width="156" height="86" rx="6" fill="none" stroke="'+K+'" stroke-width="2.5"/>','shotsvg');}
var building='<g stroke="'+K+'" stroke-width="2" fill="'+HT+'"><rect x="14" y="30" width="40" height="62"/><rect x="58" y="46" width="34" height="46"/></g>'+
  '<g fill="#fff">'+[0,1,2,3].map(function(r){return [0,1,2].map(function(c){return '<rect x="'+(20+c*11)+'" y="'+(38+r*12)+'" width="6" height="7"/>';}).join('');}).join('')+'</g>'+
  '<path d="M2 84 H158" stroke="'+K+'" stroke-width="2"/>';
var SHOT={
far:frame(building+person(124,62,22)),
full:frame('<path d="M2 86 H158" stroke="'+K+'" stroke-width="2"/>'+person(80,6,80)),
mid:frame(person(80,10,150)),
close:frame(person(80,8,240)),
xclose:frame('<g transform="translate(20 -18) scale(1.05)">'+BIG.plug+'</g>'),
zoom:frame('<rect x="22" y="14" width="116" height="62" rx="3" fill="none" stroke="'+K+'" stroke-width="2" stroke-dasharray="5 4"/>'+
  '<rect x="56" y="31" width="48" height="28" rx="2" fill="'+HT+'" stroke="'+K+'" stroke-width="2.5"/>'+arrow(24,16,52,29)+arrow(136,74,108,61)),
pan:frame(cam(80,66,0,1.3)+'<path d="M38 40 Q80 4 122 40" fill="none" stroke="#e0312b" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M122 40 l-10 -2 l5 -8z M38 40 l10 -2 l-5 -8z" fill="#e0312b"/>'),
track:frame('<g opacity=".35">'+cam(36,48,0,1.2)+'</g>'+cam(108,48,0,1.2)+arrow(52,72,124,72)+person(140,22,46)),
low:frame(person(96,6,82)+cam(30,74,-35,1.2)+'<path d="M40 66 L92 20" stroke="#e0312b" stroke-width="2.5" stroke-dasharray="5 4"/>'),
high:frame(person(100,46,40)+cam(34,18,35,1.2)+'<path d="M44 26 L94 62" stroke="#e0312b" stroke-width="2.5" stroke-dasharray="5 4"/>'),
ots:frame(person(108,12,120)+'<g transform="translate(26 6) scale(2.1)"><path d="M-22 26 Q0 16 22 26 L20 64 H-20 Z" fill="'+K+'"/><circle cx="0" cy="10" r="11" fill="'+K+'"/></g>')
};

/* 套用：data-ic 放大圖示，data-shot 放鏡頭示意 */
document.querySelectorAll('[data-ic]').forEach(function(el){el.innerHTML=big(el.getAttribute('data-ic'));});
document.querySelectorAll('[data-shot]').forEach(function(el){el.innerHTML=SHOT[el.getAttribute('data-shot')]||'';});
})();

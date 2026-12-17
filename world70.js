/* ══════════════════════════════════════════════════════════════════════
   v70 · p1 — 🌌 세계지도 1개 통일 + 🌸 낙원성 · ✨ 광명성 · 🔥 지옥
   · 기존 태양계(지구·달·태양·수금지화목토천해·명왕성)와 🌌 천년 은하는
     하나도 지우지 않고 그대로 두고, 해왕성 너머 «심우주» 띠에 3곳을 잇습니다.
   · 세계지도는 «#v58Atlas» 한 곳에서만 그려요 (중복 지도 0).
   · 새 3곳은 누르면 안내 창(#v70RealmSheet)이 열립니다.
   · 기존 저장 데이터·해금 조건은 손대지 않습니다.
   ══════════════════════════════════════════════════════════════════════ */
(function(){
var D=document,W=window;
function Q(id){return D.getElementById(id);}

/* ── 🌌 심우주 3곳 ── */
var REALMS=[
 {id:'paradise',ic:'🌸',nm:'낙원성',han:'樂園星',x:64,y:468,r:18,
  tag:'영원한 봄 · 별빛 천국',
  grad:['#fff2f9','#ffb6d9','#c95f95'],
  title:'🌸 낙원성 (樂園星)',
  lead:'해왕성 너머, 영원한 봄이 멈춰 있는 별빛 천국이에요.',
  rows:[
   ['🌷 나현이의 정원','나현이가 좋아할 꽃이 피는 자리예요. 꽃 한 송이와 짧은 글을 남기고, 보고 싶은 날엔 이 자리에서 잠시 쉬어 가요.'],
   ['♨️ 별빛 온천','따뜻한 별빛 물에 몸을 담그면 굳어 있던 마음이 스르르 풀려요.'],
   ['🌼 추억의 꽃밭','지나온 날들이 꽃으로 피어 있는 산책길이에요. 천천히 걸으며 오늘을 돌아봐요.']
  ],
  note:'정복도 전투도 페널티도 없는 순수 치유의 별이에요. v70에서 「🌷 나현이의 정원 · 별빛 온천 · 추억의 꽃밭」을 본격 개방할게요.',
  badge:'v70 본격 개방 예고'},
 {id:'light',ic:'✨',nm:'광명성',han:'光明星',x:171,y:472,r:17,
  tag:'신들의 빛의 세계',
  grad:['#fffdf0','#ffe08a','#d99b1f'],
  title:'✨ 광명성 (光明星)',
  lead:'신들이 살아가는 빛의 세계예요. 하늘과 땅이 가장 맑게 맞닿은 별이에요.',
  rows:[
   ['🌌 신계','하늘과 땅이 맞닿은 신들의 영역이에요. 왕국의 기도와 소원이 이곳으로 모여요.'],
   ['🏯 신의 성','신들이 머무는 빛의 성이에요. 왕국의 문장과 신화가 벽화로 새겨져 있어요.'],
   ['🌱 광명성 생명관','별에서 태어나는 생명을 기록하는 전시관이에요. 식물·동물·사람의 시작을 봐요.'],
   ['📜 신화 도감','왕국에 전해 내려오는 신화와 전설을 모아 두는 도감이에요.']
  ],
  note:'지금은 별빛으로 자리만 비춰 두고, v70에서 「신계 · 신의 성 · 광명성 생명관 · 신화 도감」을 차례로 열 예정이에요.',
  badge:'v70 개방 예정'},
 {id:'hell',ic:'🔥',nm:'지옥',han:'地獄',x:278,y:468,r:16,
  tag:'심판 · 속죄 · 회복',
  grad:['#ffd9c4','#e0603f','#7a1f18'],
  title:'🔥 지옥 (地獄)',
  lead:'고문하는 곳간이 아니라, 사후에 심판하고 책임지고 속죄하고 다시 회복하는 차원이에요.',
  rows:[
   ['⚖️ 심판의 문','살아생전 한 일을 있는 그대로 비추는 거울의 문이에요. 숨길 것 없이 담담히 지나가요.'],
   ['🕯️ 속죄의 길','잘못을 인정하면 누구나 지나갈 수 있는 길이에요. 벌이 아니라 회복의 시간이에요.'],
   ['🌱 회복의 샘','지친 넋이 다시 일어나도록 돌보는 샘이에요.'],
   ['🧾 책임의 기록','왕국을 다스린 책임을 한 줄씩 남기는 장부예요.']
  ],
  note:'무섭게 벌하는 곳이 아니에요. «정의와 회복의 공간» — 왕국을 지키는 마지막 규칙이 여기 있어요.',
  badge:'정의와 회복의 공간'}
];
function realmById(id){for(var i=0;i<REALMS.length;i++)if(REALMS[i].id===id)return REALMS[i];if(id==='sun')return SUN;return null;}

/* 기존 v62 지도에서 자리만 비어 있던 «☀️ 태양» 노드 — 심장을 채워 넣어요 (해금은 Lv.150 그대로) */
var SUN={id:'sun',ic:'☀️',nm:'태양',han:'太陽',x:56,y:200,r:24,
 tag:'태양광 · 빛의 심장',
 title:'☀️ 태양 (太陽)',
 lead:'왕국 태양계의 심장 — 모든 빛과 생명이 여기서 시작돼요.',
 rows:[
  ['☀️ 태양광 발전','햇빛을 모아 왕국 전체의 전력을 만드는 시설이에요.'],
  ['🌻 태양의 정원','빛을 따라 피는 꽃들이 사는 따뜻한 정원이에요.'],
  ['🔭 태양 관측소','태양의 움직임을 살펴 왕국의 날씨와 일진을 읽어요.']
 ],
 note:'',badge:'Lv.150 개방 예정'};
function sunSvg(){
 var s='<g class="v70realm" data-v70realm="sun" transform="translate('+SUN.x+','+SUN.y+')" role="button" tabindex="0" aria-label="태양 · Lv.150 해금">';
 for(var j=0;j<16;j++){
  var a=j*22.5*Math.PI/180;
  s+='<line x1="'+(Math.cos(a)*(SUN.r+4)).toFixed(1)+'" y1="'+(Math.sin(a)*(SUN.r+4)).toFixed(1)+'" x2="'+(Math.cos(a)*(SUN.r+12)).toFixed(1)+'" y2="'+(Math.sin(a)*(SUN.r+12)).toFixed(1)+'" stroke="#ffe07a" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>';
 }
 s+='<circle cx="0" cy="0" r="'+(SUN.r+12)+'" fill="#ffd45c" opacity="0.12"/>';
 s+='<circle cx="0" cy="0" r="'+SUN.r+'" fill="url(#v70g_sun)" stroke="#fffbe0" stroke-width="1.4"/>';
 s+='<ellipse cx="'+(-SUN.r*0.3).toFixed(1)+'" cy="'+(-SUN.r*0.34).toFixed(1)+'" rx="'+(SUN.r*0.5).toFixed(1)+'" ry="'+(SUN.r*0.34).toFixed(1)+'" fill="#ffffff" opacity="0.4"/>';
 s+='<text x="0" y="'+(SUN.r*0.42).toFixed(1)+'" text-anchor="middle" font-size="'+(SUN.r*0.9).toFixed(1)+'">☀️</text>';
 s+='<text x="0" y="'+(SUN.r+15)+'" text-anchor="middle" font-size="10" font-weight="900" fill="#fff6d8" stroke="#2b2350" stroke-width="0.9" paint-order="stroke">☀️ 태양</text>';
 s+='<text x="0" y="'+(SUN.r+25)+'" text-anchor="middle" font-size="8" font-weight="800" fill="#ffe9a8">🔒 Lv.150</text>';
 s+='</g>';
 return s;
}

/* ── 심우주 띠 그림(정적 마크업 · XML 안전) ── */
function realmArt(r){
 var s='<g class="v70realm" data-v70realm="'+r.id+'" transform="translate('+r.x+','+r.y+')" role="button" tabindex="0" aria-label="'+r.nm+' · '+r.tag+'">';
 s+='<circle cx="0" cy="0" r="'+(r.r+13)+'" fill="'+r.grad[1]+'" opacity="0.16"/>';
 if(r.id==='paradise'){
  for(var k=0;k<5;k++){
   var a=k*72*Math.PI/180;
   s+='<ellipse cx="'+(Math.cos(a)*(r.r+4)).toFixed(1)+'" cy="'+(Math.sin(a)*(r.r+4)).toFixed(1)+'" rx="5.2" ry="3.4" fill="'+r.grad[1]+'" opacity="0.72" transform="rotate('+(k*72)+' '+(Math.cos(a)*(r.r+4)).toFixed(1)+' '+(Math.sin(a)*(r.r+4)).toFixed(1)+')"/>';
  }
 }else if(r.id==='light'){
  for(var j=0;j<12;j++){
   var b=j*30*Math.PI/180;
   s+='<line x1="'+(Math.cos(b)*(r.r+5)).toFixed(1)+'" y1="'+(Math.sin(b)*(r.r+5)).toFixed(1)+'" x2="'+(Math.cos(b)*(r.r+11)).toFixed(1)+'" y2="'+(Math.sin(b)*(r.r+11)).toFixed(1)+'" stroke="#ffe9a8" stroke-width="2" stroke-linecap="round" opacity="0.85"/>';
  }
 }else{
  s+='<path d="M-14 -8c4 6 10 6 14 1s9-4 13 4" stroke="#ffb08a" stroke-width="2" fill="none" opacity="0.55" stroke-linecap="round"/>';
  s+='<path d="M-10 8c5-6 11-4 13 2" stroke="#ff8a63" stroke-width="1.6" fill="none" opacity="0.5" stroke-linecap="round"/>';
 }
 s+='<circle cx="0" cy="0" r="'+r.r+'" fill="url(#v70g_'+r.id+')" stroke="#ffffff" stroke-width="1.5" opacity="0.98"/>';
 s+='<ellipse cx="'+(-r.r*0.3).toFixed(1)+'" cy="'+(-r.r*0.34).toFixed(1)+'" rx="'+(r.r*0.5).toFixed(1)+'" ry="'+(r.r*0.33).toFixed(1)+'" fill="#ffffff" opacity="0.34"/>';
 s+='<text x="0" y="'+(r.r*0.42).toFixed(1)+'" text-anchor="middle" font-size="'+(r.r*0.92).toFixed(1)+'">'+r.ic+'</text>';
 s+='<text x="0" y="'+(r.r+13)+'" text-anchor="middle" font-size="9.6" font-weight="900" fill="#fdf6ff" stroke="#2b2350" stroke-width="0.9" paint-order="stroke">'+r.ic+' '+r.nm+'</text>';
 s+='<text x="0" y="'+(r.r+22)+'" text-anchor="middle" font-size="7.2" font-weight="800" fill="#e6d8ff">'+r.tag+'</text>';
 s+='</g>';
 return s;
}
function deepSvg(){
 var s='<g id="v70Deep" pointer-events="bounding-box">';
 s+=sunSvg();
 /* 배경(심우주) */
 s+='<rect x="0" y="414" width="340" height="106" fill="url(#v70deepSky)"/>';
 /* 별 */
 var j,st='';
 for(j=0;j<40;j++){
  var sx=(j*53+11)%332+4, sy=418+((j*37+19)%98);
  st+='<circle cx="'+sx+'" cy="'+sy+'" r="'+(j%6===0?1.7:1)+'" fill="#ffffff" opacity="'+(0.22+(j%4)*0.17).toFixed(2)+'"/>';
 }
 s+=st;
 /* 경계선 + 이름 */
 s+='<path d="M14 414H326" stroke="#c9b3f5" stroke-width="1" stroke-dasharray="4 7" opacity="0.55"/>';
 s+='<text x="170" y="430" text-anchor="middle" font-size="9" font-weight="900" fill="#e3d8ff" stroke="#2b2350" stroke-width="0.8" paint-order="stroke">🌌 천년 은하 너머 · 심우주</text>';
 /* 3곳 */
 REALMS.forEach(function(r){s+=realmArt(r);});
 s+='</g>';
 return s;
}
function deepDefs(){
 var s='<defs><linearGradient id="v70deepSky" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#241d45"/><stop offset="0.6" stop-color="#1a1636"/><stop offset="1" stop-color="#120f26"/></linearGradient>';
 REALMS.forEach(function(r){
  s+='<radialGradient id="v70g_'+r.id+'" cx="0.36" cy="0.3" r="0.98"><stop offset="0" stop-color="'+r.grad[0]+'"/><stop offset="0.55" stop-color="'+r.grad[1]+'"/><stop offset="1" stop-color="'+r.grad[2]+'"/></radialGradient>';
 });
 s+='<radialGradient id="v70g_sun" cx="0.36" cy="0.3" r="0.98"><stop offset="0" stop-color="#fffbe0"/><stop offset="0.55" stop-color="#ffd24a"/><stop offset="1" stop-color="#e8890c"/></radialGradient>';
 s+='</defs>';
 return s;
}

/* ── 통합: #v58Atlas 안의 세계지도 svg 1개에 심우주 띠를 붙임 ── */
function enhance(){
 var host=Q('v58Atlas');if(!host)return false;
 var svgs=host.querySelectorAll('svg');
 if(!svgs.length)return false;
 var svg=svgs[0];
 if(svg.getAttribute('data-v70')==='1')return true;
 if(svgs.length>1){for(var i=1;i<svgs.length;i++){try{svgs[i].remove();}catch(e){}}}
 /* v62 바닥 안내문은 심우주 띠와 겹쳐서 걷어내요(장식 한 줄) */
 Array.prototype.forEach.call(svg.children,function(c){
  if(c.tagName&&c.tagName.toLowerCase()==='text'&&(c.getAttribute('y')==='508')){try{c.remove();}catch(e){}}
 });
 var doc;
 try{doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+deepDefs()+deepSvg()+'</svg>','image/svg+xml');}
 catch(e){return false;}
 if(!doc||!doc.documentElement)return false;
 var defs=doc.querySelector('defs'),deep=doc.getElementById('v70Deep');
 if(!defs||!deep)return false;
 svg.appendChild(D.importNode(defs,true));
 svg.appendChild(D.importNode(deep,true));
 svg.setAttribute('data-v70','1');
 svg.setAttribute('aria-label','태양계·심우주 왕국 세계지도 — 지구·달·태양·수금지화목토천해·명왕성·천년 은하·낙원성·광명성·지옥');
 return true;
}

/* ── 🔍 검색 지도 «은하 열차» → 🌌 세계지도로 바로 ── */
function goWorldMap(){
 try{if(W.V69&&W.V69.mapClose)W.V69.mapClose();}catch(e){}
 var m=Q('v69Map');if(m)m.hidden=true;
 D.body.classList.remove('v69-map-open');
 try{if(W.V64&&W.V64.closeMap)W.V64.closeMap();}catch(e){}
 try{W.gdfShowTab('worldatlas','kingdom');}catch(e){}
 try{if(typeof W.gdfOpenSheet==='function')W.gdfOpenSheet();}catch(e){}
 setTimeout(function(){try{enhance();}catch(e){}},60);
}
D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var pin=t.closest('#v69MapPin');
 var hit=t.closest('[data-bld="galaxy"]');
 if(pin&&pin.dataset.pin==='galaxy')hit=pin;
 if(!hit)return;
 e.preventDefault();e.stopPropagation();
 goWorldMap();
},true);

/* ── 안내 창 ── */
function sheet(){
 var s=Q('v70RealmSheet');
 if(!s){
  s=D.createElement('div');s.id='v70RealmSheet';s.className='v61sheet';s.hidden=true;
  s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','심우주 행성 안내');
  try{s.style.zIndex='2147482000';}catch(e){}
  D.body.appendChild(s);
 }
 return s;
}
function openRealm(id){
 var r=realmById(id);if(!r)return;
 var lvNow=1;try{lvNow=(W.V58CORE&&W.V58CORE.lv)?W.V58CORE.lv():1;}catch(e){}
 var note=r.note||('Lv.150에서 열려요 — 지금 Lv.'+lvNow);
 var s=sheet();
 s.innerHTML='<div class="v61sheet-card"><div class="v61sh-head">'+
  '<h3>'+r.title+'</h3><button type="button" class="x" data-v70rc="1" aria-label="닫기">✕</button></div>'+
  '<p class="v61note" style="font-size:12.5px;font-weight:800;color:#2f5b39">'+r.lead+'</p>'+
  '<div class="v61sec"><h4>'+r.badge+'</h4>'+
   r.rows.map(function(kv){
     return '<div class="v70rw"><b>'+kv[0]+'</b><span>'+kv[1]+'</span></div>';
   }).join('')+
  '</div>'+
  '<p class="v61note">'+note+'</p>'+
  '<button type="button" class="v61btn pri" data-v70rc="1" style="width:100%">🌌 세계지도로 돌아가기</button>'+
  '</div>';
 s.hidden=false;
 if(W.showToast){try{W.showToast(r.ic+' '+r.nm+' — '+r.tag,2200);}catch(e){}}
}
function closeRealm(){
 var s=Q('v70RealmSheet');if(s)s.hidden=true;
}

/* ── 클릭·키보드 ── */
D.addEventListener('click',function(e){
 var t=e.target;
 if(!t||!t.closest)return;
 var rc=t.closest('[data-v70rc]');
 if(rc){e.preventDefault();closeRealm();return;}
 var g=t.closest('[data-v70realm]');
 if(g){
  e.preventDefault();e.stopPropagation();
  openRealm(g.dataset.v70realm);
  return;
 }
 if(t.id==='v70RealmSheet'){closeRealm();return;}
},true);
D.addEventListener('keydown',function(e){
 if(e.key!=='Enter'&&e.key!==' ')return;
 var g=e.target&&e.target.closest?e.target.closest('[data-v70realm]'):null;
 if(!g)return;
 e.preventDefault();openRealm(g.dataset.v70realm);
},true);

/* ── 🌌 세계지도 1개 통일 ──────────────────────────────────────────
   ① 「월드맵」 화면(#worldmap)이 열리면 곧바로 세계지도(#worldatlas)로 넘겨요
   ② 세계지도가 열릴 때 옛 전체화면 상세 지도(#v54MapFull)가 겹쳐 있으면 닫아요
   ③ 어느 경로로 들어와도 지도 svg는 하나만 남깁니다                       */
function toAtlas(){
 var wm=Q('worldmap');if(wm)wm.hidden=true;   /* 먼저 감춰 두고 넘겨요(되돌이 방지) */
 try{if(typeof W.gdfShowTab==='function')W.gdfShowTab('worldatlas','kingdom');}catch(e){}
}
function closeV54Full(){
 var f=Q('v54MapFull');
 if(f&&!f.hidden){try{f.hidden=true;D.body.style.overflow='';}catch(e){}}
}
function visible(el){
 if(!el||el.hidden)return false;
 try{var s=W.getComputedStyle(el);if(s.display==='none'||s.visibility==='hidden')return false;}catch(e){}
 var r=el.getBoundingClientRect();return r.width>4&&r.height>4;
}
var lastGuard=0,guardTimer=null;
function guardWorldmap(){
 var wm=Q('worldmap');
 if(wm&&visible(wm)){toAtlas();return;}
 var at=Q('worldatlas');
 if(at&&visible(at)){
  closeV54Full();
  /* 전체화면 지도가 떠 있는데 세계지도 탭이 열리면, 지도 팝업을 «세계» 탭으로 맞춰 한 장만 보이게 */
  var mf=Q('v64MapFull'),stg=Q('v64MapStage');
  if(mf&&mf.classList.contains('on')&&!mf.hidden&&stg&&!stg.querySelector('#v58Atlas')){
   try{if(W.V64&&W.V64.setMapTab)W.V64.setMapTab('world');}catch(e){}
  }
  enhance();
 }
}
function guardSoon(){
 if(guardTimer)return;
 guardTimer=setTimeout(function(){
  guardTimer=null;
  var now=Date.now();if(now-lastGuard<100)return;lastGuard=now;
  try{guardWorldmap();}catch(e){}
  try{enhance();}catch(e){}
  setTimeout(function(){try{enhance();}catch(e){}},180);
  setTimeout(function(){try{enhance();}catch(e){}},520);
  setTimeout(function(){try{enhance();}catch(e){}},1100);
 },60);
}
try{
 new MutationObserver(guardSoon).observe(D.body,{attributes:true,attributeFilter:['hidden','class'],subtree:true});
}catch(e){}
try{
 var host=Q('v58Atlas');
 if(host)new MutationObserver(function(){try{enhance();}catch(e){}}).observe(host,{childList:true,subtree:true});
}catch(e){}

/* 지도 팝업의 세계 탭에서도 한 장으로 */
try{
 var vm=W.V64&&W.V64.openMap;
 if(typeof vm==='function'&&!vm.__v70){
  var wo=function(){try{closeV54Full();}catch(e){}var r=vm.apply(this,arguments);setTimeout(enhance,80);setTimeout(enhance,400);return r;};
  wo.__v70=1;W.V64.openMap=wo;
 }
 var vs=W.V64&&W.V64.setMapTab;
 if(typeof vs==='function'&&!vs.__v70){
  var ws=function(){try{closeV54Full();}catch(e){}var r=vs.apply(this,arguments);setTimeout(enhance,80);return r;};
  ws.__v70=1;W.V64.setMapTab=ws;
 }
}catch(e){}

var tries=0;
function boot(){
 tries++;
 enhance();guardWorldmap();
 if(tries<40)setTimeout(boot,500);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
setInterval(function(){try{enhance();}catch(e){}},1200);

W.V70={enhance:enhance,openRealm:openRealm,closeRealm:closeRealm,REALMS:REALMS};
})();

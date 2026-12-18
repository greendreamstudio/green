/* ═══ v70 · 세계지도 통합(world70) + core ═══ */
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
  if(mf&&mf.classList.contains('on')&&!mf.hidden&&stg&&!stg.querySelector('#v58Atlas')&&!stg.querySelector('#v70KBook')){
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

;
window.V70LINES={"nb_gb": ["🌤️ 오늘 밭에 물 듬뿍 주고 가요! 대풍년 기원합니다 🌱", "🌾 이웃 왕국 밭 3구역에 거름 듬뿍 얹고 왔어요. 서로 도와주는 마음이 든든해요!", "🐴 오늘 환타스틱 마차 태워 주시는 바람, 조금만 더 같이 타요!", "🎠 초대해 주신 서커스 공연, 오늘 꼭 다녀갑니다! 몸도 마음도 신나게! 🎪", "💧 작은 물꼬라도 같이 손 봐 주면 좋아서, 다음엔 꼭 밭으로도 가요 🌿", "🏡 옆집 울타리 살짝 손봐 주신 것, 잊지 않고 기억할게요. 고마워요, 이웃님!", "🌸 오늘 만난 이웃이 오늘 하루가 참 따뜻해졌어요. 다음에 또 인사 나누어요!", "🚲 빈 수레도 다독여 주는 마음, 오래 기억할게요. 오늘 하루도 평화롭기를 🌼"], "nb_thanks": ["와! 도와주셔서 생산량이 두 배가 됐어요! 답례 선물 보내요 🎁", "💚 이웃님 덕분에 밭이 두 배로 자라요. 이 마음, 꼭 되돌려 드릴게요!", "🎉 도와주신 덕분에 한 뼘씩만 더 자라요. 고마움을 담아 선물을 보냅니다!", "🌻 없는 것도 없습니다, 이웃님. 이번 덕분에 더 풍성해졌어요. 다음엔 제가 도울게요!", "🤝 따뜻한 손내밀기 덕에 왕국이 한층 든든해졌어요. 감사한 마음, 선물에 담았어요 🎉"], "brief": ["☀️ 여왕님 좋은 아침! 왕국도 현실도 오늘 하루 가볍게 출발해 봐요.", "🌸 왕국은 수레 고치고, 현실은 이불 정리하고. 둘 다 잘되면 좋겠습니다!", "🎠 오늘 왕국은 대관람차 먼저! 현실은 잠부터 살짝 깨우고요.", "🤖 직원들은 오늘 자동 운영 스위치 한 번 더 점검! 여왕님 꼭 확인해 주세요.", "💧 왕국 밭에 물 주기, 현실은 물 한 잔 챙기기. 작은 것들부터 같이 해요.", "🤝 오늘 도와줄 이웃 있으면 반갑게 손 흔들기! 왕국도 현실도 서로 챙기면 좋아요.", "🌙 오늘 하루도 천천히, 그러나 부지런히. 왕국과 현실 모두 행운이 가득하길 🌟"], "rpg_start": ["⚔️ 물약 챙겼고 도시락도 챙겼다! 오늘도 가볍게 보물 찾으러 출발해요", "🕯️ 촛불 하나, 따뜻한 담요 하나. 모험은 언제나 안전장비 챙기기부터", "🗺️ 지도엔 \"조금씩만 더\" 라고 적혀 있네요. 우리 그 글씨 잘 읽어요", "🐴 오늘도 발걸음 가볍게! 골목마다 작은 보물이 숨은 셈이에요", "🌟 한 걸음, 또 한 걸음. 초록꿈 왕국의 모험은 그렇게 시작돼요"], "rpg_monster": ["🫧 슬라임이 통통 튀어 나왔다! \"어, 나 물컹한데 밟지 마요~\"", "🦉 작은 부엉이 몬스터가 날개를 펼치며 인사해요. \"잘 부탁드려요~ 요정님!\"", "🐚 조개 괴물이 굴 속에서 홀짝홀짝, \"간식 뭐 있어요?\" 하고 물어볼 거예요", "🐰 토끼 동료가 재빨리 달려와 \"이놈은 도망가기 어려워요! 내가 가로챌게요!\"", "🎉 겁쟁이 주인공 미소가 \"괜찮아요~\" 하면, 몬스터도 금방 겁이 사라지는 마법"], "rpg_boss": ["🐗 황금 멧돼지 보스가 나타났다! 방망이 대신 왕관을 써 버렸다 🎩", "🔥 보스에게 물 한 모금, 주인공에게 용기 한 모금. 둘 다 잊지 말기!", "⚡ 마지막 일격! 황금 멧돼지가 \"고마워요, 요정님\" 하고 눈짓을 남기고 사라져요", "🎉 황금 멧돼지 보스 퇴치! 왕국 창고에 반짝이는 보물이 쏟아진다 🎉", "🌟 오늘의 모험, 주인공도 이웃 왕국도 함께 신나고 든든해지는 하루가 되었어요"], "tr_greet": ["🧀 [스위스 알프스] 치즈 냄새 따라오셨군요! 왕국 특산품 최고예요", "🥖 [프랑스] 빵 굽는 냄새에서 왕국까지, 지도엔 이 길밖에 없잖아요!", "🍝 [이탈리아] 파스타 한 그릇에 왕국 사과를 넣으면 이게 세계 최고 레시피예요", "🐻 [독일] 맥주 한 모금, 왕국 사과 한 컵. 둘 다 인증 받고 왔어요", "🦢 [네덜란드] 풍차 돌리며 떠나는 배가 참 로맨틱하네요. 배 키 좀 빌려주세요!", "🐬 [싱가포르] 열대 과일 쟁반, 오늘 첫 무역품이에요! 더워서 땀은 괜찮아요", "🐨 [호주] 캥거루 친구가 길을 비켜 주셨어요. 왕국까지 축복의 발자국이라네요"], "tr_weather": ["🌈 무지개 항로 발견! 오늘 무역선 도착 시간이 쑥 줄어들어요", "💨 순풍이 붑니다, 깃발이 쭉쭉 올라가요. 보따리 싸 들 준비 잘 하세요", "⛈️ 소나기가 지나가요! 잠깐 쉬는 동안 상인들과 인사 나누고 가세요", "🌙 맑은 별빛 밤하늘! 별을 세며 돌아오는 길, 오늘 밤은 특히 길어요", "☀️ 맑은 하늘은 약속이에요. 내일도 같은 하늘로 만나요!"], "tr_cert": ["🏅 우리 왕국 쌀이 세계 최고 특산품 인증을 받았어요! 주문이 밀려와요", "🍎 왕국 사과·빵·치즈 삼종 세트, 인증 마크를 달고 전 항구로 나갑니다", "🌟 첫 선적선을 띄워요! 오늘 하루는 상인들도 주인공이에요 🎉"], "fun_ride": ["🎢 롤러코스터 출발합니다! 모자 꼭 잡으세요, 소리는 크게 질러도 돼요", "🎠 회전목마 천천히 돌아갑니다. 가족이랑 한 줄로 앉아 보세요, 둥글둥글해요", "🎡 대관람차 첫 칸에 타세요! 왕국이 한눈에 다 보여요, 사진 찍기 딱이에요", "🚗 범퍼카 출동! 부딪쳐도 괜찮아요, 서로 목 만지지 않게만 해요 🤝", "🎡 안전벨트 꼭 확인! 놀이기구는 한 번 타면 두 번 타도 신나요, 경고합니다"], "fun_water": ["💦 첨벙! 파도풀에 시원한 웃음꽃이 터졌어요", "🏊 워터슬라이드 첫 칸은 천천히! 마지막 칸은 풀타임 신나는 구간이에요", "🛟 튜브 둥둥, 파도 넘어 산듯 돌아오기! 누구나 한 번은 성공해요", "🌊 파도가 출렁출렁, 손 흔들며 놀이하고 인사도 나눠요", "🧊 워터파크 꼭대기 전망대에서 하늘 보며 \"오늘 최고였다\" 한마디 남겨요"], "fun_review": ["🍭 솜사탕 하나 들고 대관람차 타니까 왕국이 한눈에 다 보여요!", "🐵 우리 아들은 이 정도면 인생 최고의 하루라고 확신해요", "🎡 회전목마는 원래 타는 사람이 어른 하나뿐이라 늘 아쉬웠어요. 이번에는 그 어른이 저였어요!", "🏊 워터슬라이드는 물에 닿는 순간부터 '좋아, 이 사람은 진짜 즐긴다' 싶었어요", "🚢 내일 아침에 또 온대요. 오늘 점심이랑 저녁이 전부 이렇게 맛있었다고 하니, 사장님 힘내세요!"], "pet_reborn": ["🐾✨ 기적이 일어났어요! 아끼던 강아지가 반짝이는 새 주민으로 다시 태어났대요", "🐈 고양이라면? 우리 집 냥이 친구, 이번엔 얼굴이 더 뾰족한 분으로 환생하셨어요", "🐕 \"내가 없어서 네가 아이야\"라고 하셨어요. 아니면 반대였을지도요, 사실은 비밀입니다", "🐾 환생한 주민은 누구보다 먼저 집을 나선다, 꼬리 대신 문을 두드리는 버릇이 생겼대요", "✨ 1%의 기적이 오늘, 우리 동네에서 세 번이나 울렸습니다. 축하합니다, 얘들아!"], "pet_bridge": ["🌈 무지개다리 너머에서 꼬리를 살랑살랑 흔들며 우리를 응원하고 있어요", "🦴 없으면 허전한 자리를, 이제는 따뜻한 말 한마디가 채워 준다니 참 좋은 일이에요", "🌷 정원 한 켠에는 이름표 대신 작은 의자 하나, 앉으면 가끔 바람 소리가 들려요", "🐾 \"오늘은 수고했어\" 그 한마디, 오래 듣고 싶어 하다가 결국 발소리가 울렸대요", "🌠 못 보낸 인사는 다음 생에 답장으로 옵니다, 그런대도 계속 기다리게 돼요"], "eco_news": ["☀️ 햇빛 모아서 전기 팡팡! 오늘 왕국 전기요금이 0원이 됐어요", "🌱 미생물 배양통에서 나온 비료로 밭이 스스로 자라고, 물병 하나로 씻는 나무도 늘었어요", "♻️ 버려진 플라스틱은 화분에서 다시 자라요, 잎과 뿌리가 그대로 이어져요", "🚗 놀이기구는 모두 태양광으로 움직이고, 에스컬레이터는 계단으로 바뀌었어요", "🌏 숲에서 새어 나온 탄소를 우리 왕국이 사흘 만에 다 들이마셨습니다 (칭찬입니다)"], "lib_unlock": ["📖 책 한 권을 끝까지 읽었어요! 이제 왕국 밭에 통통한 감자를 심을 수 있어요 🥔", "🌱 어제는 감자 씨앗을 모른 채 물만 주셨는데, 오늘은 종류별로 심어볼 수 있어요", "🐑 마을 옆 언덕에 병아리가 앉아 있는 걸, 읽기 전엔 그냥 참새인 줄 알았는데", "📚 글자 하나 읽고 한 알 심고, 그게 오늘 세 번까지 늘었어요", "🏆 레벨업은 없지만 해금은 해금이에요. 마을 회관 게시판에 새 종류가 줄줄이 붙어요"], "patent": ["🏅 1호 특허 등록 완료! 여왕님의 기발한 아이디어가 왕국 역사에 남았어요!", "🌾 비 오는 날에도 잘 자라는 씨앗, 통에 물을 넣으면 스스로 표시등이 켜져요", "🐟 작은 물그릇에 숨은 구멍이 반은 물고기용, 반은 벌레용 — 수생 생물들도 알아봅니다", "📜 특허 증서에 우리 마을 사람들이 자기 이름으로 이름을 하나 더 붙였어요", "✨ 등록 번호는 3번까지 갔고, 4번 준비 중입니다. 다들 조금만 더 기다려 주세요"], "court": ["⚖️ 오늘도 공정한 판결! 잘못한 주민도 반성하고 다시 친구가 됐어요 🤝", "🚫 손대기 전에는 단단히 잠그고, 한 번이면 다 열려요 — 이 세상 규칙입니다", "💚 벌주는 게 아니라, 잘못을 바로잡고 다시 잘 지내게 돕는 일이에요", "🛡️ 다친 손엔 붕대를, 깨진 마음엔 마당 놀이 한 판을 건네는 재판소예요", "🏡 판결문 마지막에 늘 같은 문장이 붙어 있어요 — \"오늘부터 다시 시작해 보세요\""], "job": ["💼 드디어 새 직장이 생겼어요! 오늘부터 태양광 발전소에서 멋지게 일해요 ☀️", "🌱 아침마다 미생물 배양통을 확인하고, 오늘 밭에 뿌릴 비료를 골라요", "💚 \"일꾼은 일개\"가 아니라 \"일은 이웃\"이라는 걸, 이걸로 배웠대요", "🌅 첫 출근 날엔 온실 불빛이 따라 비쳤대요. 이거 참 이상한 풍경이었죠", "🏆 월급날 아침, 가장 먼저 일터로 가는 습관이 몸에 배었다는 게 제일 뿌듯해 해요"], "sky": ["🌸 구름 정원 벤치에 앉아 쉬니 마음이 호수처럼 잔잔해져요", "🛁 별빛 온천에서 발을 담그면, 밤이 하늘처럼 번져요", "🌺 추억의 꽃밭을 거닐며 이름이 잊혀진 꽃들에게도 인사를 해요", "🏰 빛의 성은 낮엔 반짝이고 밤엔 초록이 번져요. 낮과 밤이 다 달라서 좋아요", "🚶 오늘도 한 바퀴 돌고 돌아왔는데, 돌아가야 함을 깨달았어요. 그런데 또 가고 싶네요"], "pc_hello": ["💻 와, 큰 화면으로 오셨군요! 여왕님의 왕국이 한눈에 쫙 펼쳐집니다 👑", "🖥️ 커튼을 열면 그대로 왕국 입구, 작으면 여권 발급소로 변신하는 마법이에요", "📱 손안에 들어온 왕국은 작은 왕국, 태블릿은 반만 펼쳐져 있는 왕국이에요", "🖥️ 키보드가 넓어서 사방을 쓸 수 있어요. 명령창도 넓어서 두루두루 쓸 수 있고요", "👀 창밖에 하늘공원까지 한 화면에 담았어요. 지금쯤 쉬고 계신 게 분명해요"]};
/* ══════════════════════════════════════════════════════════════════════════
   v70 · core — 👑 상단 2줄 · ☰ 서랍 한 화면 컴팩트 · 💻 PC 3단 와이드
     · 「자주 쓰는 항목 맨 앞」 · 새 모듈(v70_maps/library/arcade/sky/rpg)은
       필요할 때만 불러요 · 보상 적립 도우미 · 톡톡박사 대사 110줄(V70LINES)
   · 기존 저장 키(gdf_v50~v69, gd_trade_*)는 하나도 건드리지 않아요.
   · 새 저장값은 모두 gdf_v70_* 키에만 씁니다.
   ══════════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V70=W.V70||{};
var U=W.V69||{}, V8=W.V68||{}, V7=W.V67||{}, V6=W.V66||{};
var VER='v70';

function Q(id){return D.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fmt(n){try{return Math.round(Number(n)||0).toLocaleString('ko-KR');}catch(e){return String(n||0);}}
function toast(m,ms){try{if(U.toast)return U.toast(m,ms||3000);}catch(e){}try{if(W.showToast)return W.showToast(m,ms||3000);}catch(e){}}
function honor(){try{if(U.honor)return U.honor();}catch(e){}return '여왕님';}
function fill(s){try{if(U.fill)return U.fill(s);}catch(e){}return String(s==null?'':s).replace(/\{\{호칭\}\}/g,honor());}
function getJ(k,def){try{var v=JSON.parse(W.localStorage.getItem(k)||'null');return (v&&typeof v==='object')?v:def;}catch(e){return def;}}
function setJ(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function lv(){try{if(U.lv)return Number(U.lv())||1;}catch(e){}return 1;}
function coins(){try{if(U.coins)return Number(U.coins())||0;}catch(e){}return 0;}
function addCoins(n){try{if(V8.addCoins)return V8.addCoins(n);if(U.addCoins)return U.addCoins(n);}catch(e){}return 0;}
function addXp(n){try{if(U.xp)return U.xp(n);if(V8.xp)return V8.xp(n);}catch(e){}return 0;}
function payCoins(n){try{if(V8.payCoins)return !!V8.payCoins(n);if(U.payCoins)return !!U.payCoins(n);}catch(e){}return false;}
function careAdd(h,e){try{if(U.careAdd)return U.careAdd(h||0,e||0);}catch(e){}return 0;}
function satAdd(n){try{if(U.satAdd)return U.satAdd(n);}catch(e){}}
function goTab(t,c){try{if(U.goTab)U.goTab(t,c);else if(typeof W.gdfShowTab==='function')W.gdfShowTab(t,c);}catch(e){}}
function todayKey(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}

/* 탭 이동 — v69 goTab(closeOverlays) 뒤에도 패널 시트가 반드시 다시 보이게 */
V.openTab=function(tab,cat){
 try{V.goTab(tab,cat);}catch(e){}
 setTimeout(function(){
  try{
   var sh=Q('gdfPanelSheet');
   if(sh&&sh.hidden){
    if(typeof W.gdfCloseSheet==='function')W.gdfCloseSheet();
    if(typeof W.gdfOpenSheet==='function')W.gdfOpenSheet();
   }
  }catch(e){}
 },40);
};
V.Q=Q;V.esc=esc;V.fmt=fmt;V.toast=toast;V.honor=honor;V.fill=fill;
V.getJ=getJ;V.setJ=setJ;V.lv=lv;V.coins=coins;V.addCoins=addCoins;V.addXp=addXp;V.payCoins=payCoins;
V.careAdd=careAdd;V.satAdd=satAdd;V.goTab=goTab;V.todayKey=todayKey;
V.state=function(k,def){var v=getJ(k,def===undefined?{}:def);return v;};

/* ── 톡톡박사 대사 110줄 (v70.js 안에 함께 들어 있어요) ── */
var pick={};
V.lines=function(key){var a=(W.V70LINES&&W.V70LINES[key])||[];return a;};
V.line=function(key,idx){
 var a=V.lines(key);if(!a.length)return '';
 var i=(typeof idx==='number')?((idx%a.length)+a.length)%a.length:((pick[key]||0)%a.length);
 if(typeof idx!=='number')pick[key]=(i+1)%a.length;
 return fill(a[i]);
};
V.lineHtml=function(key,idx){return '<div class="v70line">'+esc(V.line(key,idx))+'</div>';};

/* ── v70 쪽지 가방 (사료·특식·보석 — 새 키 gdf_v70_bag) ── */
var BAGK='gdf_v70_bag';
function bag(){
 var b=getJ(BAGK,{});if(!b||typeof b!=='object')b={};
 ['gem','feed','treat','patent','order'].forEach(function(k){if(typeof b[k]!=='number'||!isFinite(b[k]))b[k]=0;});
 if(!b.patents||!Array.isArray(b.patents))b.patents=[];
 if(!b.certs||!Array.isArray(b.certs))b.certs=[];
 return b;
}
function bagSave(b){setJ(BAGK,b);}
V.bag=bag;V.bagSave=bagSave;
V.bagAdd=function(k,n){var b=bag();b[k]=(Number(b[k])||0)+(n||0);bagSave(b);return b[k];};

/* ── 보상 적립 (인형뽑기·도서관·RPG·무역 등에서 실제 왕국 데이터에 반영) ── */
function addPotion(kind,n){
 kind=kind||'hw';n=Math.max(1,Math.floor(Number(n)||1));
 try{
  var k='gdf_v66_appl',a=getJ(k,{});
  if(!a.fridge||typeof a.fridge!=='object')a.fridge={lv:1,meat:0,fish:0,food:0};
  if(!a.fridge.potion||typeof a.fridge.potion!=='object')a.fridge.potion={hw:0,luck:0,gold:0};
  a.fridge.potion[kind]=(Number(a.fridge.potion[kind])||0)+n;
  setJ(k,a);
  return a.fridge.potion[kind];
 }catch(e){return 0;}
}
function addSeed(id,n){
 id=id||'lettuce';n=Math.max(1,Math.floor(Number(n)||1));
 try{
  var cs=null;try{cs=W.eval('cropStock');}catch(e){}
  if(!cs||typeof cs!=='object')cs=getJ('gdf_crop_stock',{});
  cs[id]=(Number(cs[id])||0)+n;
  setJ('gdf_crop_stock',cs);
  try{if(typeof W.save==='function')W.save();}catch(e){}
  return cs[id];
 }catch(e){return 0;}
}
var POTNM={hw:{ic:'❤️',nm:'체력 물약'},luck:{ic:'🍀',nm:'행운 물약'},gold:{ic:'🥇',nm:'황금 물약'}};
var SEEDNM={lettuce:'상추 씨앗 🥬',tomato:'토마토 씨앗 🍅',strawberry:'딸기 씨앗 🍓',corn:'옥수수 씨앗 🌽',carrot:'당근 씨앗 🥕',potato:'감자 씨앗 🥔',pepper:'고추 씨앗 🌶️',napa:'배추 씨앗 🥬',rice:'벼 씨앗 🌾',soybean:'콩 씨앗 🫘'};
V.addPotion=addPotion;V.addSeed=addSeed;
/* kind: coin | xp | potion(hw/luck/gold) | seed(작물 id) | care | feed | treat | gem */
V.grant=function(kind,qty,opt){
 opt=opt||{};qty=Math.max(1,Math.floor(Number(qty)||1));
 if(kind==='coin'){var c=addCoins(qty);return '🪙 코인 +'+fmt(qty);}
 if(kind==='xp'){addXp(qty);return '⭐ 경험치 +'+fmt(qty);}
 if(kind==='gem'){V.bagAdd('gem',qty);return '💎 보석 +'+qty;}
 if(kind==='feed'){V.bagAdd('feed',qty);return '🌾 동물 사료 +'+qty;}
 if(kind==='treat'){V.bagAdd('treat',qty);return '🥕 영양 특식 +'+qty;}
 if(kind==='potion'){var pk=opt.potion||'hw';addPotion(pk,qty);return (POTNM[pk]||POTNM.hw).ic+' '+(POTNM[pk]||POTNM.hw).nm+' +'+qty;}
 if(kind==='seed'){var sid=opt.seed||'lettuce';addSeed(sid,qty);return '🌱 '+(SEEDNM[sid]||(sid+' 씨앗'))+' +'+qty;}
 if(kind==='care'){careAdd(Math.max(2,qty*2),Math.max(3,qty*3));satAdd(1);return '💚 주민 돌봄(행복 +'+(qty*2)+' · 피로 +'+(qty*3)+')';}
 return '';
};

/* ── 📦 필요할 때만 불러오는 모듈 ── */
V.MODS=W.V70_MODULES=W.V70_MODULES||{};
var MODFILE={maps:'v70_maps.js',library:'v70_library.js',arcade:'v70_arcade.js',sky:'v70_sky.js',rpg:'v70_rpg.js'};
var queued={};
V.ensure=function(name,cb){
 if(V.MODS[name]){if(cb){try{cb();}catch(e){V.err(e);}}return;}
 var q=queued[name]=queued[name]||[];
 if(cb)q.push(cb);
 if(q.__loading)return;
 q.__loading=1;
 var s=D.createElement('script');s.src=MODFILE[name]||(name+'.js');s.async=true;
 s.onload=function(){V.MODS[name]=1;var arr=queued[name]||[];queued[name]=[];for(var i=0;i<arr.length;i++){try{arr[i]();}catch(e){V.err(e);}}};
 s.onerror=function(){queued[name]=[];toast('📦 '+name+' 모듈을 불러오지 못했어요 — 잠시 뒤 다시 눌러 주세요',3200);};
 (D.head||D.documentElement).appendChild(s);
};
V.loaded=function(name){return !!V.MODS[name];};
V.err=function(e){try{W.__v70errs=(W.__v70errs||[]).concat([String(e&&e.stack||e).slice(0,300)]);}catch(x){}};

/* ── 공용 시트(팝업) ── */
V.sheet=function(id){
 var s=Q(id);
 if(!s){s=D.createElement('div');s.id=id;s.className='v61sheet v70sheet';s.hidden=true;
  s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');D.body.appendChild(s);
  s.addEventListener('click',function(e){
   if(e.target===s){s.hidden=true;return;}
   var x=e.target.closest&&e.target.closest('[data-v70x]');if(x){s.hidden=true;}
  });}
 return s;
};
V.openSheet=function(id){var s=V.sheet(id);s.hidden=false;return s;};
V.closeSheet=function(id){var s=Q(id);if(s)s.hidden=true;};

/* ═════════════ ① 상단 2줄 정갈 배치 ═════════════ */
function topbar(){
 D.body.classList.add('v70');
 var hud=Q('v61Hud');if(!hud||Q('v70MenuBtn'))return;
 var b=D.createElement('button');b.type='button';b.id='v70MenuBtn';
 b.setAttribute('aria-label','전체 메뉴 열기');b.innerHTML='<span class="ic">📋</span> 전체 메뉴';
 b.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  var t=Q('v61MenuToggle');if(t)t.click();
 });
 hud.appendChild(b);
}
function syncMenuBtn(){
 var b=Q('v70MenuBtn');if(!b)return;
 var on=D.body.classList.contains('v61menu-open');
 var want=on?'<span class="ic">✕</span> 메뉴 닫기':'<span class="ic">📋</span> 전체 메뉴';
 if(b.__w!==want){b.__w=want;b.innerHTML=want;b.setAttribute('aria-label',on?'전체 메뉴 닫기':'전체 메뉴 열기');}
}

/* ═════════════ ② ☰ 서랍 한 화면 컴팩트 + 주민 돌봄 수납 ═════════════ */
var drawerRefs={};
function v70QuickHtml(){
 var items=[
  ['v70sky','🕊️','하늘공원','life'],
  ['v70rpg','⚔️','모험 RPG','kingdom'],
  ['v70brief','☀️','아침 브리핑','life'],
  ['v70hub','🏘️','살림터','kingdom']
 ];
 return items.map(function(x){return '<button type="button" data-v70dw="go" data-tab="'+x[0]+'" data-cat="'+x[3]+'"><span>'+x[1]+'</span>'+x[2]+'</button>';}).join('');
}
function fixDrawer(){
 var d=Q('v69Drawer');if(!d||d.getAttribute('data-v70')==='1')return;
 d.setAttribute('data-v70','1');
 var nav=d.querySelector('.v69dw-nav');
 if(nav){
  drawerRefs.home=nav.querySelector('[data-v69dw="home"]');
  drawerRefs.xclose=nav.querySelector('[data-v69dw="xclose"]');
  drawerRefs.back=nav.querySelector('[data-v69dw="back"]');
  /* 화면에서만 감춰요(display:none) — 버튼의 클릭 처리는 v69.js 문서 리스너가 그대로 받아요 */
  nav.style.display='none';nav.setAttribute('aria-hidden','true');
 }
 var head=d.querySelector('.v69dw-head');
 if(head&&!head.querySelector('.v70dw-hbtns')){
  var oc=head.querySelector('[data-v69dw="close"]');if(oc)oc.style.display='none';
  var box=D.createElement('span');box.className='v70dw-hbtns';
  box.innerHTML='<button type="button" data-v70dw="home" aria-label="홈으로" title="홈으로">🏠</button>'+
    '<button type="button" data-v70dw="xclose" aria-label="열린 창 닫기" title="닫기">✕</button>';
  head.appendChild(box);
 }
 Array.prototype.forEach.call(d.querySelectorAll('.v69dw-sec'),function(s){if(/새 소식/.test(s.textContent))s.remove();});
 var foot=d.querySelector('.v69dw-foot');if(foot)foot.remove();
 /* 중복 버튼 정리 — 주민 돌봄(카드로 수납) · 초리 오두막 · 홈(헤더 🏠)은 빼요 */
 ['care','cabin','home'].forEach(function(k){var qb=d.querySelector('.v69dw-quick [data-v69dw="'+k+'"]');if(qb)qb.remove();});
 var body=Q('v69DrawerBody');
 if(body&&!Q('v70Quick')){
  var sec=D.createElement('div');sec.className='v69dw-sec';sec.textContent='v70 새 곳';
  var grid=D.createElement('div');grid.className='v69dw-quick';grid.id='v70Quick';
  grid.innerHTML=v70QuickHtml();
  body.appendChild(sec);body.appendChild(grid);
 }
 moveCare();
}
function moveCare(){
 var d=Q('v69Drawer');if(!d)return;
 var body=D.getElementById('v69DrawerBody')||d;
 var box=Q('v70DrawerCare');
 if(!box){
  box=D.createElement('div');box.id='v70DrawerCare';
  var sec=D.createElement('div');sec.className='v69dw-sec v70dcare-sec';sec.textContent='🌳 주민 돌봄 (첫 화면에서 서랍으로)';
  body.appendChild(sec);body.appendChild(box);
 }
 var c66=Q('v66CareBar'),c69=Q('v69CareBarHost');
 try{if(c66&&c66.parentNode!==box)box.appendChild(c66);}catch(e){}
 try{if(c69&&c69.parentNode!==box)box.appendChild(c69);}catch(e){}
}
D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var b=t.closest('[data-v70dw]');
 if(!b)return;
 e.preventDefault();e.stopPropagation();
 var k=b.dataset.v70dw;
 if(k==='home'){if(drawerRefs.home)drawerRefs.home.click();else if(V.home)V.home();}
 else if(k==='xclose'){if(drawerRefs.xclose)drawerRefs.xclose.click();}
 else if(k==='go'){
  var tab=b.dataset.tab,cat=b.dataset.cat;
  var sc=Q('v69Scrim');if(sc)sc.click();else{var cl=D.querySelector('#v69Drawer [data-v69dw="close"]');if(cl)cl.click();}
  setTimeout(function(){V.openTab(tab,cat);},80);
 }
},true);

/* ═════════════ ③ 💻 PC·노트북 3단 와이드 ═════════════ */
var SIDE=[
 ['🗺️','지도','mapopen','전체 지도 한눈에',1],
 ['🌾','내 밭','farm','farm'],
 ['📚','도서관','library','life'],
 ['🕹️','오락실','arcadeHome','arcade'],
 ['🚢','국제 무역','v69trade','city'],
 ['🛒','초록꿈 마트','market','kingdom'],
 ['🏘️','국제 품앗이','v69neighbor','city'],
 ['🕊️','하늘공원','v70sky','life'],
 ['⚔️','모험 RPG','v70rpg','kingdom'],
 ['🏘️','살림터','v70hub','kingdom'],
 ['☀️','아침 브리핑','v70brief','life'],
 ['🔍','검색 지도','v69search','city']
];
var V70_NEIGHBOR_READY=false;
function buildPcPanels(){
 if(Q('v70Side'))return;
 var s=D.createElement('aside');s.id='v70Side';s.setAttribute('aria-label','주요 메뉴');
 var h='<div class="v70side-logo"><span style="font-size:19px">👑</span><span>초록꿈 왕국<small>PC 3단 · v70 고급형</small></span></div>'+
  '<div class="v70side-sec">자주 쓰는 메뉴</div>';
 SIDE.forEach(function(x){
  h+='<button type="button" class="v70side-btn" data-v70side="'+x[2]+'" data-cat="'+x[3]+'"><span class="ic">'+x[0]+'</span><span>'+x[1]+'</span></button>';
 });
 s.innerHTML=h;
 D.body.appendChild(s);
 s.addEventListener('click',function(e){
  var b=e.target.closest('[data-v70side]');if(!b)return;
  var k=b.dataset.v70side,cat=b.dataset.cat;
  if(k==='mapopen'){try{if(W.V64&&W.V64.openMap)W.V64.openMap('mine');else goTab('worldatlas','kingdom');}catch(err){}return;}
  if(k==='v69search'){try{if(U.mapOpen)U.mapOpen();else goTab('v69map','city');}catch(err){}return;}
  if(k==='v69neighbor'){try{if(W.V63&&W.V63.openNeighbor)W.V63.openNeighbor();else goTab('social','kingdom');}catch(err){}return;}
  V.openTab(k,cat);
 });

 var r=D.createElement('aside');r.id='v70Right';r.setAttribute('aria-label','실시간 왕국 현황');
 r.innerHTML='<div class="v70right-card" id="v70rFunds"><h4>🪙 자금<span>실시간</span></h4><div class="v70right-big" id="v70rCoins">—</div><div class="v70right-bar"><i id="v70rXpBar" style="width:0%"></i></div><div class="v70right-kv"><span>남은 경험치</span><b id="v70rXp">—</b></div><div class="v70right-kv"><span>레벨</span><b id="v70rLv">—</b></div></div>'+
  '<div class="v70right-card" id="v70rProd"><h4>🌾 실시간 생산<span>창고 재고</span></h4><div id="v70rProdList"></div></div>'+
  '<div class="v70right-card" id="v70rTrade"><h4>🚢 무역 현황<span>항구·공항</span></h4><div id="v70rTradeList"></div></div>'+
  '<div class="v70right-card" id="v70rNews"><h4>📢 왕국 소식<span>자동</span></h4><ul class="v70right-news" id="v70rNewsList"></ul></div>';
 D.body.appendChild(r);
}
function pcClass(){
 var on=(W.innerWidth>=960);
 D.body.classList.toggle('v70pc',on);
 if(on)buildPcPanels();
 return on;
}
function buildNews(){
 var out=[];
 try{ if(W.V67&&W.V67.phraseBlock) {} }catch(e){}
 try{
  var cat=(W.V69&&W.V69.state)?U.state():{};
 }catch(e){}
 try{
  var kk=JSON.parse(W.localStorage.getItem('gdf_v60')||'{}');
  if(kk&&kk.lastLv)out.push('🏅 왕국 Lv.'+fmt(lv())+' · '+honor()+'의 초록꿈 왕국이 오늘도 평화로워요');
 }catch(e){}
 out.push('🌾 밭·과수원이 1초 = 1일로 자라요');
 out.push('🚢 국제 무역 · 7개국 항로가 열렸어요 (무역 Lv.'+(V.tradeLv?V.tradeLv():1)+')');
 out.push('🕊️ 하늘공원 · 🌸 낙원성에서 언제든 쉬어 가요');
 out.push('⚔️ 왕국 모험 RPG — 황금 멧돼지 보스를 잡아 보세요');
 var s=(new Date());out.push('📅 오늘은 '+(s.getMonth()+1)+'월 '+s.getDate()+'일 · '+(V75weather?V75weather():'맑음'));
 return out;
}
function V75weather(){
 try{var c=JSON.parse(W.localStorage.getItem('gdf_climate')||'{}');if(c&&c.weather)return c.weather;}catch(e){}
 return '맑음';
}
function refreshRight(){
 if(!D.body.classList.contains('v70pc'))return;
 var r=D.getElementById('v70Right');if(!r)return;
 try{
  var c=coins();var ce=D.getElementById('v70rCoins');if(ce)ce.textContent='🪙 '+fmt(c);
  var lvEl=D.getElementById('v70rLv');if(lvEl)lvEl.textContent='Lv.'+fmt(lv());
  var xpEl=D.getElementById('v70rXp');var bar=D.getElementById('v70rXpBar');
  var ln=(Q('levelNext')||{}).textContent||'';
  if(xpEl)xpEl.textContent=ln.replace('다음 레벨까지 ','')||'—';
  try{
   var p=V.xpPct?V.xpPct():null;
   if(p==null){var mm=ln.match(/([\d,]+)\s*\/\s*([\d,]+)/);if(mm){p=Math.round(Number(mm[1].replace(/,/g,''))/Number(mm[2].replace(/,/g,''))*100);}}
   if(bar&&p!=null)bar.style.width=Math.max(2,Math.min(100,p))+'%';
  }catch(e){}
 }catch(e){}
 try{
  var pl=D.getElementById('v70rProdList');
  if(pl){
   var cs=getJ('gdf_crop_stock',{});var arr=Object.keys(cs).map(function(k){return [k,Number(cs[k])||0];}).filter(function(x){return x[1]>0;}).sort(function(a,b){return b[1]-a[1];}).slice(0,5);
   var live=getJ('gdf_livestock',{}).stock||{};var arr2=Object.keys(live).map(function(k){return [k,Number(live[k])||0];}).filter(function(x){return x[1]>0;}).sort(function(a,b){return b[1]-a[1];}).slice(0,3);
   var h='';
   if(!arr.length&&!arr2.length)h='<div class="v70right-kv"><span>창고가 비어 있어요 — 밭을 수확해 보세요</span></div>';
   arr.concat(arr2).forEach(function(x){h+='<div class="v70right-kv"><span>'+esc(x[0])+'</span><b>'+fmt(x[1])+'</b></div>';});
   pl.innerHTML=h;
  }
 }catch(e){}
 try{
  var tl=D.getElementById('v70rTradeList');
  if(tl){
   var t=getJ('gd_trade_v1',{});var f=getJ('gd_trade_fleet_v1',{});
   var trips=(f.trips||[]).length;
   tl.innerHTML='<div class="v70right-kv"><span>수출 누적</span><b>'+fmt(t.exported||0)+'</b></div>'+
    '<div class="v70right-kv"><span>수입 누적</span><b>'+fmt(t.imported||0)+'</b></div>'+
    '<div class="v70right-kv"><span>무역 수익</span><b>🪙 '+fmt(t.revenue||0)+'</b></div>'+
    '<div class="v70right-kv"><span>항해 중</span><b>'+trips+'척</b></div>'+
    '<div class="v70right-kv"><span>무역 레벨</span><b>Lv.'+(V.tradeLv?V.tradeLv():1)+' / 10</b></div>';
  }
 }catch(e){}
 try{
  var nl=D.getElementById('v70rNewsList');
  if(nl){var nn=buildNews();nl.innerHTML=nn.map(function(x){return '<li>'+esc(x)+'</li>';}).join('');}
 }catch(e){}
}
V.refreshRight=refreshRight;

/* ═════════════ 새 탭 등록 ═════════════ */
var NEWTABS=[
 ['v70sky','🕊️ 하늘공원·낙원성','life','<h2>🕊️ 초록꿈 하늘공원 & 낙원성 <span class="ver-badge">v70 신규</span></h2><div id="v70SkyBody"></div>'],
 ['v70rpg','⚔️ 왕국 모험 RPG','kingdom','<h2>⚔️ 왕국 모험 RPG <span class="ver-badge">v70 신규</span></h2><div id="v70RpgBody"></div>'],
 ['v70hub','🏘️ v70 살림터','kingdom','<h2>🏘️ v70 왕국 살림터 <span class="ver-badge">v70 신규</span></h2><div id="v70HubBody"></div>'],
 ['v70brief','☀️ 아침 브리핑','life','<h2>☀️ 초리의 아침 브리핑 <span class="ver-badge">v70 신규</span></h2><div id="v70BriefBody"></div>']
];
function registerTabsV70(){
 try{
  NEWTABS.forEach(function(t){
   try{if(V7.registerTab)V7.registerTab(t[0],t[1],t[2]);}catch(e){}
   try{if(V7.secEnsure)V7.secEnsure(t[0],t[3],t[2]);}catch(e){}
  });
 }catch(e){V.err(e);}
 try{
  var R=W.GDF_TAB_RENDER=W.GDF_TAB_RENDER||{};
  function add(t,fn){if(!R[t])R[t]=[];if(R[t].indexOf(fn)<0)R[t].push(fn);}
  add('v70sky','v70SkyRender');add('v70rpg','v70RpgRender');add('v70hub','v70HubRender');add('v70brief','v70BriefRender');
 }catch(e){}
}
W.v70SkyRender=function(){V.ensure('sky',function(){if(W.V70Sky&&W.V70Sky.render)W.V70Sky.render();});};
W.v70RpgRender=function(){V.ensure('rpg',function(){if(W.V70Rpg&&W.V70Rpg.render)W.V70Rpg.render();});};
W.v70HubRender=function(){try{if(W.V70Hub&&W.V70Hub.render)W.V70Hub.render();}catch(e){}};
W.v70BriefRender=function(){try{if(W.V70Hub&&W.V70Hub.renderBrief)W.V70Hub.renderBrief();}catch(e){}};
V.onTab=function(tab){
 if(tab==='worldatlas'){V.ensure('maps',function(){try{if(V.spaceBook)V.spaceBook();}catch(e){}});}
 else if(tab==='library'){V.ensure('library',function(){if(W.V70Library&&W.V70Library.onTab)W.V70Library.onTab();});}
 else if(tab==='arcadeHome'){V.ensure('arcade',function(){if(W.V70Arcade&&W.V70Arcade.onTab)W.V70Arcade.onTab();});}
 else if(tab==='v70sky'){V.ensure('sky',function(){if(W.V70Sky&&W.V70Sky.render)W.V70Sky.render();});}
 else if(tab==='v70rpg'){V.ensure('rpg',function(){if(W.V70Rpg&&W.V70Rpg.render)W.V70Rpg.render();});}
 else if(tab==='v70hub'){try{if(W.V70Hub&&W.V70Hub.render)W.V70Hub.render();}catch(e){}}
 else if(tab==='v70brief'){try{if(W.V70Hub&&W.V70Hub.renderBrief)W.V70Hub.renderBrief();}catch(e){}}
 try{syncSideActive(tab);}catch(e){}
};
function syncSideActive(tab){
 Array.prototype.forEach.call(D.querySelectorAll('#v70Side .v70side-btn'),function(b){b.classList.toggle('on',b.dataset.v70side===tab);});
}
try{
 var _show=W.gdfShowTab;
 if(typeof _show==='function'&&!_show.__v70){
  var shown=function(tab,cat){var r=_show.apply(this,arguments);try{V.onTab(tab);}catch(e){}return r;};
  shown.__v70=1;W.gdfShowTab=shown;
 }
}catch(e){}

/* ═════════════ 부팅 ═════════════ */
var booted=false;
function boot(){
 if(booted)return;booted=true;
 try{D.body.classList.add('v70');}catch(e){}
 try{topbar();}catch(e){V.err(e);}
 try{registerTabsV70();}catch(e){V.err(e);}
 try{pcClass();}catch(e){V.err(e);}
 try{
  var mo=new MutationObserver(function(){
   if(Q('v69Drawer')){try{fixDrawer();}catch(e){}}
   if(Q('v66CareBar')||Q('v69CareBarHost')){try{moveCare();}catch(e){}}
  });
  mo.observe(D.body,{childList:true});
 }catch(e){}
 try{fixDrawer();}catch(e){}
 try{moveCare();}catch(e){}
 try{
  W.addEventListener('resize',function(){try{pcClass();}catch(e){}});
 }catch(e){}
 setInterval(function(){try{syncMenuBtn();}catch(e){}try{refreshRight();}catch(e){}},1200);
 setTimeout(function(){try{pcClass();refreshRight();}catch(e){}},600);
 setTimeout(function(){try{pcClass();refreshRight();}catch(e){}},2200);
 /* 🌷 매일 오후 2시(14:00~14:59) 접속하면 다정한 인사 — 그 시간에만 하늘 모듈을 조용히 불러와요 */
 setTimeout(function(){
  try{
   if(new Date().getHours()===14){var ss=getJ('gdf_v70_sky',{});if(ss.greetDay!==todayKey())V.ensure('sky',function(){try{if(W.V70Sky&&W.V70Sky.greet2pm)W.V70Sky.greet2pm();}catch(e){}});}
  }catch(e){}
 },2600);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
W.addEventListener('load',function(){try{boot();}catch(e){}});
V.boot=boot;
/* 그림책 지도 탭은 v70_maps.js 가 필요할 때 불러오기 전에도 눌리도록 안내 함수를 미리 세워 둬요 */
if(!W.v70OpenBookMap){
 W.v70OpenBookMap=function(){V.ensure('maps',function(){try{if(W.v70OpenBookMap&&W.v70OpenBookMap.__real)W.v70OpenBookMap();}catch(e){}});};
}
})();

/* ══════════════════════════════════════════════════════════════════════════
   v70 · social — 🏘️ 이웃 품앗이 · ☀️ 아침 브리핑 · 🚢 무역 7~10 확장 ·
        🏘️ v70 살림터(🏅 특허청 · ⚖️ 재판소 · 💼 일자리 · 🎢 놀이동산/워터파크 ·
        🐾 반려동물 환생·무지개다리 · ☀️ 친환경 뉴스) · 💻 PC 넓은 화면 인사
   · 새 저장값: gdf_v70_nb · gdf_v70_brief · gdf_v70_trade · gdf_v70_hub · gdf_v70_pc
   · 기존 저장값(gdf_v62_post 이웃 목록, gd_trade_*, gdf_crop_stock 등)은 그대로 쓰기만 해요.
   ══════════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V70||(W.V70={});
if(!V.Q){return;}
var Q=V.Q, esc=V.esc, fmt=V.fmt, toast=V.toast, getJ=V.getJ, setJ=V.setJ;

/* ══════════════════════════════ A) 🏘️ 이웃 품앗이 ══════════════════════════════ */
var FK='gdf_v62_post', NBK='gdf_v70_nb';
function post(){var p=getJ(FK,{});if(!Array.isArray(p.friends))p.friends=[];return p;}
function friends(){return post().friends;}
function nst(){
 var s=getJ(NBK,{});if(!s||typeof s!=='object')s={};
 if(!s.meta||typeof s.meta!=='object')s.meta={};
 if(!s.tot||typeof s.tot!=='object')s.tot={cheer:0,water:0,fert:0,stamp:0};
 return s;
}
function nsv(s){setJ(NBK,s);}
function metaOf(s,name){
 var tk=V.todayKey();var m=s.meta[name];
 if(!m||typeof m!=='object'||m.day!==tk){m={day:tk,cheer:[],water:false,fert:false,stamp:''};s.meta[name]=m;}
 if(!Array.isArray(m.cheer))m.cheer=[];
 return m;
}
var AVS=['🐰','🐻','🐿️','🦊','🐼','🐥','🌻','🍀'];
var CHEER_BUILD=[
 {id:'palace',ic:'🏰',nm:'왕궁',rw:'왕국 품격 +1 · 🪙 800'},
 {id:'homes',ic:'🏡',nm:'주민 마을',rw:'주민 돌봄 +3 · 🪙 700'},
 {id:'field',ic:'🌾',nm:'밭',rw:'상추 씨앗 +1 · 🪙 600'},
 {id:'ranch',ic:'🐮',nm:'동물농장',rw:'동물 사료 +1 · 🪙 600'},
 {id:'market',ic:'🛒',nm:'시장',rw:'🪙 900'}
];
var nbFormOpen=false, nbAv='';
function nbBarHtml(){
 var fs=friends();
 return '<div id="v70NbBar" class="v70nb-bar">'+
  '<div class="v70nb-sec">🤝 품앗이 이웃 목록 <small>맨 앞 ➕로 간편 추가 · 얼굴을 누르면 이웃 왕국에 놀러 가요</small></div>'+
  '<div class="v70nb-strip">'+
   '<button type="button" class="v70nb-add" data-v70nbadd="1" aria-label="이웃 간편 추가" title="이웃 간편 추가">➕</button>'+
   fs.map(function(f,i){return '<button type="button" class="v70nb-av" data-v70nbenter="'+i+'" aria-label="'+esc(f.name)+' 님의 왕국에 놀러 가기"><span>'+esc(f.av||'🐰')+'</span><small>'+esc(String(f.name||'이웃').slice(0,5))+'</small></button>';}).join('')+
  '</div>'+
  '<div id="v70NbForm" class="v70nb-form"'+(nbFormOpen?'':' hidden')+'>'+
   '<input type="text" id="v70NbName" class="v62input" maxlength="12" placeholder="이웃 이름 (최대 12자)">'+
   '<div class="v70nb-avs">'+AVS.map(function(a){return '<button type="button" data-v70nbav="'+a+'" class="'+(nbAv===a?'on':'')+'">'+a+'</button>';}).join('')+'</div>'+
   '<button type="button" class="pri" data-v70nbaddok="1">➕ 이웃으로 추가</button>'+
  '</div>'+
  '<div id="v70NbVisitHost"></div></div>';
}
function nbBarEnsure(){
 try{
  var body=Q('v63NbBody');if(!body)return;
  var sheet=Q('v63NbSheet');if(sheet&&sheet.hidden)return;
  if(Q('v70NbBar'))return;
  var tmp=D.createElement('div');tmp.innerHTML=nbBarHtml();
  body.insertBefore(tmp.firstChild,body.firstChild);
 }catch(e){}
}
function nbAdd(){
 try{
  var inp=Q('v70NbName');var name=String((inp&&inp.value)||'').trim();
  if(!name){toast('➕ 이웃 이름을 먼저 적어 주세요',2200);return;}
  var p=post();
  if(p.friends.some(function(f){return f.name===name;})){toast('이미 이웃이에요 — '+name+' 님',2200);return;}
  if(p.friends.length>=20){toast('이웃은 20명까지예요',2200);return;}
  var av=nbAv||AVS[p.friends.length%AVS.length];
  p.friends.push({name:name,av:av,heart:0,gift:0});
  setJ(FK,p);
  nbFormOpen=false;nbAv='';
  toast('🤝 '+name+' 님이 이웃이 됐어요! 이제 이웃 왕국에 놀러 가요',3000);
  try{if(W.V63&&W.V63.openNeighbor)W.V63.openNeighbor();}catch(e){}
 }catch(e){}
}
function nbVisitHtml(i){
 var fs=friends();var f=fs[i];if(!f)return '';
 var s=nst();var m=metaOf(s,f.name);
 var blds=CHEER_BUILD.map(function(b){
  var on=m.cheer.indexOf(b.id)>=0;
  return '<button type="button" class="v70nbv-bld'+(on?' on':'')+'" data-v70cheer="'+b.id+'"'+(on?' disabled':'')+'>'+
   '<span class="ic">'+b.ic+'</span><b>'+b.nm+'</b><small>'+(on?'✅ 응원 완료':'응원 → '+b.rw)+'</small></button>';
 }).join('');
 var gb=V.lines?V.lines('nb_gb'):[];
 var stamps=gb.map(function(l,k){return '<button type="button" class="v70nbv-stamp'+(m.stamp===l?' on':'')+'" data-v70stamp="'+k+'">'+esc(l)+'</button>';}).join('');
 return '<div class="v70nbv-wrap">'+
  '<div class="v70nbv-hero"><span class="av">'+esc(f.av||'🐰')+'</span><div><b>'+esc(f.name)+' 님의 왕국</b><small>❤️ 하트 '+fmt(f.heart||0)+' · 🎁 선물 '+fmt(f.gift||0)+' · 오늘 응원 '+m.cheer.length+'/5</small></div></div>'+
  '<div class="v70nbv-sec">🏰 건물 5개 응원하기 <small>한 번 누르면 이웃 생산물 2배 + 나에게도 보상!</small></div>'+
  '<div class="v70nbv-blds">'+blds+'</div>'+
  '<div class="v70nbv-sec">🌾 이웃 밭 돌보기 <small>물·거름을 주면 이웃 밭 2배 수확 + 품앗이 씨앗·코인</small></div>'+
  '<div class="v70nbv-field">'+
   '<button type="button" data-v70nbwater="'+i+'"'+(m.water?' disabled':'')+'>💧 물 주기'+(m.water?' (완료)':'')+'</button>'+
   '<button type="button" data-v70nbfert="'+i+'"'+(m.fert?' disabled':'')+'>🌾 거름 주기'+(m.fert?' (완료)':'')+'</button>'+
  '</div>'+
  '<div class="v70nbv-sec">✉️ 방명록 도장 <small>한 줄을 골라 도장을 찍으면 이웃이 답례를 보내요</small></div>'+
  '<div class="v70nbv-stamps">'+stamps+'</div>'+
  (m.stamp?'<div class="v70nbv-mystamp">✉️ 오늘 찍은 도장: '+esc(m.stamp)+'</div>':'')+
 '</div>';
}
function nbVisitOpen(i){
 var fs=friends();var f=fs[i];if(!f)return;
 var s=V.openSheet('v70NbVisit');
 s.innerHTML='<div class="v61sheet-card"><div class="v61sh-head"><h3>🏘️ '+esc(f.name)+' 님의 왕국</h3><button type="button" class="x" data-v70x="1" aria-label="닫기">✕</button></div>'+
  nbVisitHtml(i)+'</div>';
 s.setAttribute('data-idx',String(i));
}
function nbRefreshIfOpen(i){
 var s=Q('v70NbVisit');if(!s||s.hidden)return;
 var fs=friends();var f=fs[i];if(!f)return;
 s.innerHTML='<div class="v61sheet-card"><div class="v61sh-head"><h3>🏘️ '+esc(f.name)+' 님의 왕국</h3><button type="button" class="x" data-v70x="1" aria-label="닫기">✕</button></div>'+nbVisitHtml(i)+'</div>';
}

D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 if(t.closest('[data-v70nbadd]')){e.preventDefault();nbFormOpen=!nbFormOpen;var fm=Q('v70NbForm');if(fm)fm.hidden=!nbFormOpen;if(nbFormOpen){var inp=Q('v70NbName');if(inp)try{inp.focus();}catch(x){}}return;}
 var av=t.closest('[data-v70nbav]');
 if(av){e.preventDefault();nbAv=av.dataset.v70nbav;Array.prototype.forEach.call(D.querySelectorAll('[data-v70nbav]'),function(b){b.classList.toggle('on',b===av);});return;}
 if(t.closest('[data-v70nbaddok]')){e.preventDefault();nbAdd();return;}
 var en=t.closest('[data-v70nbenter]');
 if(en){e.preventDefault();nbVisitOpen(Number(en.dataset.v70nbenter));return;}
 var ch=t.closest('[data-v70cheer]');
 if(ch){e.preventDefault();
  var host=Q('v70NbVisit');var idx=host?Number(host.getAttribute('data-idx')):0;var f=friends()[idx];if(!f)return;
  var s=nst();var m=metaOf(s,f.name);var bid=ch.dataset.v70cheer;
  if(m.cheer.indexOf(bid)>=0){toast('오늘은 이미 응원했어요 — 내일 또 응원해요!',2200);return;}
  m.cheer.push(bid);s.tot.cheer++;nsv(s);
  var rw=0;
  if(bid==='palace'){rw=800;V.satAdd(1);}
  else if(bid==='homes'){rw=700;V.careAdd(3,3);}
  else if(bid==='field'){rw=600;V.addSeed('lettuce',1);}
  else if(bid==='ranch'){rw=600;V.bagAdd('feed',1);}
  else {rw=900;}
  V.addCoins(rw);V.addXp(12);
  toast('🎉 '+f.name+' 님의 '+CHEER_BUILD.filter(function(b){return b.id===bid;})[0].nm+' 응원! 이웃 생산물 2배 · 나에게 🪙+'+fmt(rw),3400);
  nbRefreshIfOpen(idx);return;}
 var wt=t.closest('[data-v70nbwater]');
 if(wt){e.preventDefault();var i=Number(wt.dataset.v70nbwater);var f2=friends()[i];if(!f2)return;
  var s2=nst();var m2=metaOf(s2,f2.name);
  if(m2.water){toast('💧 오늘은 이미 물을 줬어요',2200);return;}
  m2.water=true;s2.tot.water++;nsv(s2);
  V.addCoins(1500);V.addSeed('lettuce',1);V.addXp(10);
  toast('💧 '+f2.name+' 님 밭에 물을 줬어요 — 이웃 밭 2배 수확 · 품앗이 상추 씨앗+1 · 🪙+1,500',3400);
  nbRefreshIfOpen(i);return;}
 var ft=t.closest('[data-v70nbfert]');
 if(ft){e.preventDefault();var i3=Number(ft.dataset.v70nbfert);var f3=friends()[i3];if(!f3)return;
  var s3=nst();var m3=metaOf(s3,f3.name);
  if(m3.fert){toast('🌾 오늘은 이미 거름을 줬어요',2200);return;}
  m3.fert=true;s3.tot.fert++;nsv(s3);
  V.addCoins(1200);V.addSeed('tomato',1);V.addXp(10);
  toast('🌾 '+f3.name+' 님 밭에 거름을 줬어요 — 이웃 밭 2배 수확 · 품앗이 토마토 씨앗+1 · 🪙+1,200',3400);
  nbRefreshIfOpen(i3);return;}
 var stp=t.closest('[data-v70stamp]');
 if(stp){e.preventDefault();
  var host2=Q('v70NbVisit');var idx2=host2?Number(host2.getAttribute('data-idx')):0;var f4=friends()[idx2];if(!f4)return;
  var gb=V.lines('nb_gb');var line=gb[Number(stp.dataset.v70stamp)]||'';
  var s4=nst();var m4=metaOf(s4,f4.name);
  if(m4.stamp){toast('✉️ 오늘은 이미 도장을 찍었어요 — 내일 또 남겨요',2200);return;}
  m4.stamp=line;s4.tot.stamp++;nsv(s4);
  V.addCoins(1200);V.addXp(8);V.satAdd(2);
  var th=V.line('nb_thanks');
  toast('✉️ '+f4.name+' 님 방명록에 도장을 찍었어요 · 답례: '+th,4600);
  nbRefreshIfOpen(idx2);return;}
},false);
setInterval(function(){try{nbBarEnsure();}catch(e){}},700);

/* ══════════════════════════════ B) ☀️ 아침 브리핑 ══════════════════════════════ */
var BRK='gdf_v70_brief';
function brst(){
 var s=getJ(BRK,{});if(!s||typeof s!=='object')s={};
 var tk=V.todayKey();
 if(s.day!==tk){s.day=tk;s.todos=[];s.reward=false;}
 if(!Array.isArray(s.todos))s.todos=[];
 return s;
}
function brsv(s){setJ(BRK,s);}
var PRESETS=['💊 약 챙겨 먹기','🛒 장보기','📞 전화 한 통','🚶 산책 10분','🧹 이불 정리','💧 물 한 잔'];
function kingdomSummary(){
 var out=[];
 try{out.push(['🏅 레벨','Lv.'+fmt(V.lv())]);}catch(e){}
 try{out.push(['🪙 코인',fmt(V.coins())]);}catch(e){}
 try{
  var cl=getJ('gdf_climate',{});
  out.push(['🌦️ 날씨',(cl.weather||'맑음')+' · '+(cl.day||1)+'일차']);
 }catch(e){}
 try{
  var pl=W.eval('plots');if(Array.isArray(pl)){var ready=pl.filter(function(x){return x===2;}).length;out.push(['🌾 수확 준비','밭 '+ready+'칸']);}
 }catch(e){}
 try{var cs=getJ('gdf_crop_stock',{});var tot=0;Object.keys(cs).forEach(function(k){tot+=Number(cs[k])||0;});out.push(['🎒 씨앗·작물 재고',fmt(tot)+'개']);}catch(e){}
 try{var c=getJ('gdf_v66_care',{});out.push(['💚 주민 돌봄',Math.round(((Number(c.hunger)||0)+(Number(c.energy)||0)+(Number(c.happy)||0)+(Number(c.health)||0))/4)+'%']);}catch(e){}
 try{var tr=getJ('gd_trade_v1',{});
  out.push(['🚢 무역 Lv.',(V.tradeLv?V.tradeLv():1)+' / 10 · 수출 '+fmt(tr.exported||0)]);
 }catch(e){}
 try{var nb=friends().length;out.push(['🏘️ 이웃',nb+'명']);}catch(e){}
 return out;
}
function renderBrief(){
 var body=Q('v70BriefBody');if(!body)return;
 var s=brst();
 var sum=kingdomSummary().map(function(kv){return '<div class="v70right-kv"><span>'+kv[0]+'</span><b>'+esc(String(kv[1]))+'</b></div>';}).join('');
 var todos=s.todos.length? s.todos.map(function(t,i){
   return '<button type="button" class="v70brief-todo'+(t.done?' done':'')+'" data-v70brtodo="'+i+'"><span class="ck">'+(t.done?'✅':'⬜')+'</span><span class="tx">'+esc(t.t)+'</span></button>';
 }).join(''):'<p class="v70brief-empty">아직 오늘의 할 일이 없어요 — 아래에 적어 보세요.</p>';
 var allDone=s.todos.length>0&&s.todos.every(function(t){return t.done;});
 body.innerHTML='<div class="v70brief-wrap">'+
  '<div class="v70brief-hero"><span class="ic">☀️</span><div><b>'+esc(V.honor?V.honor():'여왕님')+', 좋은 아침이에요!</b><small>'+esc(V.line('brief'))+'</small></div></div>'+
  '<div class="v70brief-sec">📋 오늘의 현실 할 일 <small>눌러서 체크 · 직접 추가해요</small></div>'+
  '<div class="v70brief-list">'+todos+'</div>'+
  '<div class="v70brief-add"><input type="text" id="v70BrInput" class="v62input" maxlength="40" placeholder="예: 오후 3시 치과 예약 확인 / 약 먹기">'+
  '<button type="button" data-v70bradd="1">➕ 추가</button></div>'+
  '<div class="v70brief-presets">'+PRESETS.map(function(p){return '<button type="button" data-v70brpre="'+esc(p)+'">'+esc(p)+'</button>';}).join('')+'</div>'+
  '<div class="v70brief-sec">🏰 오늘의 왕국 요약</div>'+
  '<div class="v70brief-sum">'+sum+'</div>'+
  (s.reward?'<div class="v70brief-done">🎁 오늘의 체크 완료 보상을 받았어요 — 수고했어요!</div>'
   :(allDone?'<button type="button" class="v70brief-claim" data-v70brclaim="1">🎁 오늘의 체크 완료 보상 받기 (🪙+2,000 · ⭐+30)</button>'
     :'<p class="v70brief-hint">할 일을 모두 체크하면 🎁 오늘의 체크 완료 보상을 드려요!</p>'))+
 '</div>';
}
V.hubBrief={render:renderBrief};
function briefAdd(txt){
 var s=brst();txt=String(txt||'').trim();if(!txt)return;
 if(s.todos.length>=12){toast('오늘의 할 일은 12개까지예요',2200);return;}
 s.todos.push({t:txt.slice(0,40),done:false});brsv(s);renderBrief();
}

/* ══════════════════════════════ C) 🚢 무역 7~10 확장 ══════════════════════════════ */
var TRK='gdf_v70_trade';
function trst(){
 var s=getJ(TRK,{});if(!s||typeof s!=='object')s={};
 if(typeof s.xp!=='number')s.xp=0;
 if(!Array.isArray(s.certs))s.certs=[];
 if(!Array.isArray(s.orders))s.orders=[];
 if(typeof s.ordersDay!=='string')s.ordersDay='';
 if(typeof s.day!=='string')s.day='';
 if(typeof s.lastExported!=='number')s.lastExported=0;
 return s;
}
function trsv(s){setJ(TRK,s);}
V.tradeLv=function(){var s=trst();return Math.min(10,1+Math.floor(s.xp/120));};
var WEATHER=[
 {ic:'🌈',nm:'무지개 항로',eff:'오늘 해외 주문 보상 +20%'},
 {ic:'💨',nm:'순풍',eff:'오늘 해외 주문 경험치 +20%'},
 {ic:'⛈️',nm:'소나기',eff:'오늘 특산품 인증 보상 +30%'},
 {ic:'🌙',nm:'별빛 밤하늘',eff:'오늘 품앗이·주문 보너스 조금 더'},
 {ic:'☀️',nm:'맑음',eff:'평온한 하루 — 보상 그대로'}
];
function dayWeather(){
 var tk=V.todayKey();var h=0;for(var i=0;i<tk.length;i++)h=(h*31+tk.charCodeAt(i))%9973;
 return h%WEATHER.length;
}
var COUNTRIES=[
 {id:'swiss',ic:'🧀',nm:'스위스 알프스',lv:4,good:'치즈'},
 {id:'fr',ic:'🥖',nm:'프랑스',lv:5,good:'바게트'},
 {id:'it',ic:'🍝',nm:'이탈리아',lv:6,good:'파스타'},
 {id:'de',ic:'🐻',nm:'독일',lv:7,good:'맥주'},
 {id:'nl',ic:'🦢',nm:'네덜란드',lv:8,good:'풍차 치즈'},
 {id:'sg',ic:'🐬',nm:'싱가포르',lv:9,good:'열대 과일'},
 {id:'au',ic:'🐨',nm:'호주',lv:10,good:'캥거루 빵'}
];
var CERT_ITEMS=[{id:'rice',ic:'🌾',nm:'왕국 쌀',need:5},{id:'strawberry',ic:'🍓',nm:'왕국 딸기',need:5},{id:'tomato',ic:'🍅',nm:'왕국 토마토',need:5}];
function cropName(id){
 try{var ct=W.eval('cropTypes');if(ct){for(var i=0;i<ct.length;i++)if(ct[i].id===id)return ct[i];}}catch(e){}
 return {id:id,name:id,icon:'🌾',price:20};
}
function cropStock(){try{var cs=W.eval('cropStock');if(cs&&typeof cs==='object')return cs;}catch(e){}return getJ('gdf_crop_stock',{});}
function genOrders(){
 var s=trst();var ids=['rice','lettuce','pepper','napa','carrot','corn','potato','tomato','strawberry','cabbage'];
 var arr=[];var lv=V.tradeLv();
 for(var i=0;i<3;i++){
  var id=ids[Math.floor(Math.random()*ids.length)];var c=cropName(id);
  var qty=3+Math.floor(Math.random()*5);var price=Number(c.price||20)||20;
  var coin=Math.round(qty*price*(6+Math.random()*3));var xp=Math.round(24+qty*4);
  var cc=COUNTRIES[Math.min(COUNTRIES.length-1,Math.max(0,lv-4+Math.floor(Math.random()*2)))];
  arr.push({id:'o'+Date.now()+i,crop:id,ic:c.icon||'🌾',nm:c.name||id,qty:qty,coin:coin,xp:xp,country:cc.ic+' '+cc.nm,done:false});
 }
 s.orders=arr;s.ordersDay=V.todayKey();trsv(s);
 return arr;
}
function tradeExtHtml(){
 var s=trst();var tk=V.todayKey();
 if(s.day!==tk){s.day=tk;}
 if(s.ordersDay!==tk||!s.orders.length){try{genOrders();}catch(e){}s=trst();}
 /* 기존 무역 수출량과 연동해 무역 경험치 적립 */
 try{var tr=getJ('gd_trade_v1',{});var ex=Number(tr.exported)||0;if(ex>s.lastExported){s.xp+=Math.min(200,Math.round((ex-s.lastExported)*2));s.lastExported=ex;trsv(s);}}catch(e){}
 var lv=Math.min(10,1+Math.floor(s.xp/120));
 var w=WEATHER[dayWeather()];
 var wl=V.lines('tr_weather')||[];
 var cs=cropStock();
 var countries=COUNTRIES.map(function(c){
  var on=lv>=c.lv;
  return '<div class="v70tr-country'+(on?' on':'')+'"><span class="e">'+c.ic+'</span><b>'+c.nm+'</b><small>'+(on?('개방 · '+c.good):('🔒 무역 Lv.'+c.lv+'에 개방'))+'</small></div>';
 }).join('');
 var certs=CERT_ITEMS.map(function(c){
  var have=Number(cs[c.id])||0;var done=s.certs.indexOf(c.id)>=0;
  return '<div class="v70tr-cert'+(done?' done':'')+'"><span class="e">'+c.ic+'</span><b>'+c.nm+'</b><small>'+(done?'🏅 인증 완료':('필요 '+have+'/'+c.need))+'</small>'+
   (done?'':'<button type="button" data-v70cert="'+c.id+'"'+(have<c.need?' disabled':'')+'>🏅 인증 받기</button>')+'</div>';
 }).join('');
 var orders=s.orders.filter(function(o){return !o.done;}).map(function(o,i){
  var have=Number(cs[o.crop])||0;var ok=have>=o.qty;
  return '<div class="v70tr-order"><span class="e">'+o.ic+'</span><div class="t"><b>'+esc(o.nm)+' ×'+o.qty+'</b><small>'+esc(o.country)+' 해외 주문 · 🪙'+fmt(o.coin)+' · ⭐'+o.xp+' · 내 재고 '+have+'</small></div>'+
   '<button type="button" data-v70order="'+o.id+'"'+(ok?'':' disabled')+'>'+(ok?'선적':'부족')+'</button></div>';
 }).join('');
 return '<div class="v70tr-wrap" id="v70TrExt">'+
  '<div class="v70tr-head"><b>🌍 v70 세계 무역 확장</b><span class="lv">무역 Lv.'+lv+' / 10</span><div class="v70tr-prog"><i style="width:'+Math.min(100,Math.round((s.xp%120)/120*100))+'%"></i></div><small>수출할수록 무역 레벨이 올라 7개국이 차례로 열려요</small></div>'+
  '<div class="v70tr-weather"><span class="ic">'+w.ic+'</span><div><b>오늘의 기상 이벤트 · '+w.nm+'</b><small>'+w.eff+' — '+esc(wl[dayWeather()%Math.max(1,wl.length)]||'')+'</small></div></div>'+
  '<div class="v70tr-sec">🌐 해외 7개국 <small>스위스·프랑스·이탈리아·독일·네덜란드·싱가포르·호주</small></div>'+
  '<div class="v70tr-countries">'+countries+'</div>'+
  '<div class="v70tr-sec">🏅 왕국 특산품 인증 <small>창고 재고 5개로 인증서를 받아요</small></div>'+
  '<div class="v70tr-certs">'+certs+'</div>'+
  '<div class="v70tr-sec">📦 해외 주문 <small>물건을 실어 보내면 코인·경험치·무역 경험치</small></div>'+
  '<div class="v70tr-orders">'+(orders||'<p class="v70tr-none">오늘의 주문을 모두 처리했어요 — 내일 새 주문이 와요!</p>')+'</div>'+
 '</div>';
}
function tradeExtEnsure(){
 try{
  var sec=Q('v69trade');if(!sec)return;
  if(sec.hidden)return;
  var host=Q('v70TrExtHost');
  if(!host){host=D.createElement('div');host.id='v70TrExtHost';sec.appendChild(host);}
  host.innerHTML=tradeExtHtml();
 }catch(e){}
}
D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var q=t.closest('[data-v70cert]');
 if(q){e.preventDefault();
  var id=q.dataset.v70cert;var item=CERT_ITEMS.filter(function(c){return c.id===id;})[0];if(!item)return;
  var s=trst();if(s.certs.indexOf(id)>=0)return;
  var cs=cropStock();var have=Number(cs[id])||0;
  if(have<item.need){toast('🏅 '+item.nm+' '+item.need+'개가 필요해요 (지금 '+have+'개)',2200);return;}
  cs[id]=have-item.need;setJ('gdf_crop_stock',cs);
  s.certs.push(id);s.xp+=40;trsv(s);
  var w=WEATHER[dayWeather()];var bonus=(w.nm==='소나기')?1.3:1;
  var coin=Math.round(1500*bonus);
  V.addCoins(coin);V.addXp(60);
  toast('🏅 '+item.nm+' 세계 최고 특산품 인증! 🪙+'+fmt(coin)+' · ⭐+60 · 무역 Lv.'+V.tradeLv(),3600);
  var ln=V.line('tr_cert');if(ln)setTimeout(function(){toast(ln,3600);},900);
  tradeExtEnsure();return;}
 var o=t.closest('[data-v70order]');
 if(o){e.preventDefault();
  var s2=trst();var ord=null;s2.orders.forEach(function(x){if(x.id===o.dataset.v70order)ord=x;});
  if(!ord||ord.done)return;
  var cs2=cropStock();var have2=Number(cs2[ord.crop])||0;
  if(have2<ord.qty){toast('📦 '+ord.nm+' '+ord.qty+'개가 모자라요',2200);return;}
  cs2[ord.crop]=have2-ord.qty;setJ('gdf_crop_stock',cs2);
  var w2=WEATHER[dayWeather()];
  var coin2=Math.round(ord.coin*(w2.nm==='무지개 항로'?1.2:1));
  var xp2=Math.round(ord.xp*(w2.nm==='순풍'?1.2:1));
  ord.done=true;s2.xp+=25;trsv(s2);
  V.addCoins(coin2);V.addXp(xp2);
  toast('🚢 '+ord.country+'로 '+ord.nm+' '+ord.qty+'개 선적! 🪙+'+fmt(coin2)+' · ⭐+'+xp2+' · 무역 Lv.'+V.tradeLv(),3400);
  tradeExtEnsure();return;}
},false);
setInterval(function(){try{tradeExtEnsure();}catch(e){}},900);

/* ══════════════════════════════ D) 🏘️ v70 살림터 (특허청·재판소·일자리·놀이동산·반려동물·친환경) ══════════════════════════════ */
var HBK='gdf_v70_hub';
function hbst(){
 var s=getJ(HBK,{});if(!s||typeof s!=='object')s={};
 if(!s.cases||typeof s.cases!=='object')s.cases={};
 if(!s.jobs||typeof s.jobs!=='object')s.jobs={solar:0,micro:0};
 if(!s.rides||typeof s.rides!=='object')s.rides={day:'',done:[]};
 if(!s.pets||typeof s.pets!=='object')s.pets={triesDay:'',tries:0,reborn:[]};
 if(!Array.isArray(s.bridge))s.bridge=[];
 return s;
}
function hbsv(s){setJ(HBK,s);}
var hubTab='patent';
var HUBTABS=[['patent','🏅 특허청'],['court','⚖️ 재판소'],['job','💼 일자리'],['fun','🎢 놀이동산·워터파크'],['pet','🐾 반려동물'],['eco','☀️ 친환경 뉴스']];
function hubTabsHtml(){return HUBTABS.map(function(t){return '<button type="button" class="'+(hubTab===t[0]?'on':'')+'" data-v70hubtab="'+t[0]+'">'+t[1]+'</button>';}).join('');}
function hubPatentHtml(){
 var bag=V.bag();var pats=bag.patents||[];
 var list=pats.length?pats.map(function(p){return '<div class="v70hub-row"><span class="e">📜</span><span class="t"><b>'+p.no+'호 특허 · '+esc(p.name)+'</b><small>'+esc(p.at||'')+'</small></span></div>';}).join(''):'<p class="v70hub-empty">아직 등록된 특허가 없어요. 첫 특허를 등록해 보세요!</p>';
 var ideas=['비 오는 날에도 잘 자라는 씨앗','반은 물고기용·반은 벌레용 물그릇','물을 넣으면 스스로 불이 켜지는 화분'];
 return '<div class="v70hub-lead">'+esc(V.line('patent'))+'</div>'+
  '<div class="v70hub-sec">📜 등록된 특허 <small>'+pats.length+'건</small></div>'+list+
  '<div class="v70hub-sec">✍️ 새 발명 등록</div>'+
  '<div class="v70hub-addrow"><input type="text" id="v70PatInput" class="v62input" maxlength="30" placeholder="발명 이름 (예: 스스로 자라는 씨앗 통)"><button type="button" data-v70patadd="1">🏅 등록</button></div>'+
  '<div class="v70hub-chips">'+ideas.map(function(x){return '<button type="button" data-v70patidea="'+esc(x)+'">💡 '+esc(x)+'</button>';}).join('')+'</div>';
}
var CASES=[
 {id:'bread',ic:'🍞',title:'빵집 빵 도난 사건',desc:'배고픈 주민이 빵집 빵 하나를 몰래 가져갔어요. 빵집 주인은 화가 났어요.',
  ch:[{t:'벌금을 크게 물린다',fair:false,r:'💚 벌주는 게 아니라, 잘못을 바로잡고 다시 잘 지내게 돕는 일이에요. 주민은 더 움츠러들었어요.'},
      {t:'함께 사과하고 빵을 나눠 먹게 한다',fair:true,r:'⚖️ 오늘도 공정한 판결! 잘못한 주민도 반성하고 다시 친구가 됐어요 🤝'},
      {t:'그냥 모른 척한다',fair:false,r:'🚫 손대기 전에는 단단히 잠그고, 한 번이면 다 열려요 — 이 세상 규칙이에요.'}]},
 {id:'water',ic:'🌾',title:'이웃 밭 물길 다툼',desc:'이웃 두 집이 논에 물을 대는 길을 두고 다퉜어요.',
  ch:[{t:'이웃끼리 물길을 나눠 쓰게 중재한다',fair:true,r:'🤝 오늘도 공정한 판결! 두 이웃이 물길을 반씩 나누어 쓰기로 했어요.'},
      {t:'한 집만 쓰게 한다',fair:false,r:'🛡️ 다친 손엔 붕대를, 깨진 마음엔 마당 놀이 한 판을 건네는 재판소예요.'},
      {t:'물을 아예 막아 버린다',fair:false,r:'💚 벌주는 게 아니라, 다시 잘 지내게 돕는 일이 재판소의 일이에요.'}]},
 {id:'sheep',ic:'🐑',title:'양 두 마리 다툼',desc:'누구네 양인지 모를 양 한 마리가 마을 광장에 와 있어요.',
  ch:[{t:'양이 먼저 온 우리가 키운다',fair:false,r:'🏡 판결문 마지막에 늘 같은 문장이 붙어 있어요 — "오늘부터 다시 시작해 보세요".'},
      {t:'마을 공동 양으로 모두가 돌본다',fair:true,r:'⚖️ 따뜻한 판결! 마을 양은 온 마을이 함께 돌보기로 했어요.'},
      {t:'당장 몰수한다',fair:false,r:'💚 오늘은 공정하지 못했어요 — 다시 생각해 보아요.'}]}
];
function hubCourtHtml(){
 var s=hbst();var tk=V.todayKey();
 var h='<div class="v70hub-lead">'+esc(V.line('court'))+'</div>';
 CASES.forEach(function(c){
  var st=s.cases[c.id]||{};
  var done=st.day===tk;
  h+='<div class="v70hub-case'+(done?' done':'')+'"><b>'+c.ic+' '+c.title+'</b><p>'+esc(c.desc)+'</p>';
  if(done){h+='<div class="v70hub-res">'+(st.fair?'✅':'📖')+' '+esc(st.r||'')+'</div>';}
  else h+='<div class="v70hub-choices">'+c.ch.map(function(x,i){return '<button type="button" data-v70case="'+c.id+'" data-i="'+i+'">'+esc(x.t)+'</button>';}).join('')+'</div>';
  h+='</div>';
 });
 return h;
}
function hubJobHtml(){
 var s=hbst();var jobs=s.jobs;
 var unemp=Math.max(0,5-(Number(jobs.solar)||0)-(Number(jobs.micro)||0));
 return '<div class="v70hub-lead">'+esc(V.line('job'))+'</div>'+
  '<div class="v70hub-stat"><span>💼 일자리를 찾는 주민 <b>'+unemp+'명</b></span><span>고용 <b>'+((Number(jobs.solar)||0)+(Number(jobs.micro)||0))+'명</b></span></div>'+
  '<div class="v70hub-jobs">'+
   '<div class="v70hub-job"><span class="e">☀️</span><div class="t"><b>태양광 발전소</b><small>1설비 = 실업자 1명 채용 · 채용비 🪙 3,000 · 고용 '+fmt(jobs.solar||0)+'명</small></div><button type="button" data-v70hire="solar"'+(unemp<=0?' disabled':'')+'>1:1 채용</button></div>'+
   '<div class="v70hub-job"><span class="e">🌱</span><div class="t"><b>미생물 배양통</b><small>1통 = 실업자 1명 채용 · 채용비 🪙 2,500 · 고용 '+fmt(jobs.micro||0)+'명</small></div><button type="button" data-v70hire="micro"'+(unemp<=0?' disabled':'')+'>1:1 채용</button></div>'+
  '</div>';
}
function hubFunHtml(){
 var s=hbst();var tk=V.todayKey();
 if(!s.rides||s.rides.day!==tk)s.rides={day:tk,done:[]};
 var done=s.rides.done||[];
 var rides=[['coaster','🎢','롤러코스터'],['carousel','🎠','회전목마'],['ferris','🎡','대관람차'],['bumper','🚗','범퍼카'],['wave','💦','파도풀'],['slide','🏊','워터슬라이드'],['tube','🛟','튜브 타기']];
 return '<div class="v70hub-lead">'+esc(V.line('fun_ride'))+'</div>'+
  '<div class="v70hub-rides">'+rides.map(function(r){
   var on=done.indexOf(r[0])>=0;
   return '<button type="button" class="v70hub-ride'+(on?' on':'')+'" data-v70ride="'+r[0]+'"'+(on?' disabled':'')+'><span>'+r[1]+'</span>'+r[2]+'</button>';
  }).join('')+'</div>'+
  '<div class="v70hub-cardline">'+esc(V.line('fun_water'))+'</div>'+
  '<button type="button" class="v70hub-wide" data-v70review="1">📣 오늘 다녀간 주민들의 후기 듣기</button>'+
  '<div class="v70hub-msg" id="v70FunMsg"></div>';
}
function hubPetHtml(){
 var s=hbst();var pets=s.pets;
 var tk=V.todayKey();
 if(pets.triesDay!==tk){pets.triesDay=tk;pets.tries=0;}
 var left=Math.max(0,3-(pets.tries||0));
 var br=s.bridge.map(function(b){return '<div class="v70hub-row"><span class="e">🌈</span><span class="t"><b>'+esc(b.name)+'</b><small>'+esc(b.d||'')+' 무지개다리 정원에 이름표를 달았어요</small></span></div>';}).join('')||'<p class="v70hub-empty">아직 무지개다리 정원에 남긴 이름표가 없어요.</p>';
 var reb=(pets.reborn||[]).map(function(r){return '<div class="v70hub-row"><span class="e">🐾</span><span class="t"><b>'+esc(r.nm)+'</b><small>'+esc(r.d||'')+' 새 주민으로 환생!</small></span></div>';}).join('');
 return '<div class="v70hub-lead">'+esc(V.line('pet_reborn'))+'</div>'+
  '<div class="v70hub-sec">🐾 반려견·반려묘 1% 기적 인간 환생 <small>하루 3번 도전 · 확률 1% 고정</small></div>'+
  '<button type="button" class="v70hub-wide" data-v70rebirth="1"'+(left<=0?' disabled':'')+'>🎲 1% 기적의 환생 추첨'+(left<=0?' (오늘 완료)':' (남은 '+left+'번)')+'</button>'+
  (reb?'<div class="v70hub-rows">'+reb+'</div>':'')+
  '<div class="v70hub-msg" id="v70PetMsg"></div>'+
  '<div class="v70hub-sec">🌈 무지개다리 정원 <small>'+esc(V.line('pet_bridge'))+'</small></div>'+
  '<div class="v70hub-rows">'+br+'</div>'+
  '<div class="v70hub-addrow"><input type="text" id="v70BridgeInput" class="v62input" maxlength="14" placeholder="정원에 남길 반려동물 이름"><button type="button" data-v70bridge="1">🌈 이름표 달기</button></div>';
}
function hubEcoHtml(){
 var lines=V.lines('eco_news')||[];
 return '<div class="v70hub-lead">☀️ 오늘의 왕국 친환경 뉴스 — 햇빛과 미생물로 왕국이 스스로 자라요</div>'+
  '<div class="v70hub-news">'+lines.map(function(l){return '<div class="v70hub-newsrow">'+esc(l)+'</div>';}).join('')+'</div>';
}
function renderHub(){
 var body=Q('v70HubBody');if(!body)return;
 var pane='';
 if(hubTab==='court')pane=hubCourtHtml();
 else if(hubTab==='job')pane=hubJobHtml();
 else if(hubTab==='fun')pane=hubFunHtml();
 else if(hubTab==='pet')pane=hubPetHtml();
 else if(hubTab==='eco')pane=hubEcoHtml();
 else pane=hubPatentHtml();
 body.innerHTML='<div class="v70hub-wrap"><div class="v70sky-tabs v70hub-tabs" role="tablist">'+hubTabsHtml()+'</div><div id="v70HubPane">'+pane+'</div></div>';
}
W.V70Hub=V.V70Hub={render:renderHub,renderBrief:renderBrief,setHubTab:function(k){hubTab=k;}};

D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 /* 아침 브리핑 */
 if(t.closest('[data-v70bradd]')){e.preventDefault();var inp=Q('v70BrInput');briefAdd(inp?inp.value:'');return;}
 var pre=t.closest('[data-v70brpre]');
 if(pre){e.preventDefault();briefAdd(pre.dataset.v70brpre);return;}
 var td=t.closest('[data-v70brtodo]');
 if(td){e.preventDefault();var s=brst();var i=Number(td.dataset.v70brtodo);if(s.todos[i]){s.todos[i].done=!s.todos[i].done;brsv(s);renderBrief();}return;}
 if(t.closest('[data-v70brclaim]')){e.preventDefault();var s2=brst();
  if(s2.reward||!s2.todos.length||!s2.todos.every(function(x){return x.done;}))return;
  s2.reward=true;brsv(s2);V.addCoins(2000);V.addXp(30);
  toast('🎁 오늘의 체크 완료 보상! 🪙+2,000 · ⭐+30 — 오늘 하루도 수고했어요',3600);
  renderBrief();return;}
 /* 살림터 탭 */
 var hb=t.closest('[data-v70hubtab]');
 if(hb){e.preventDefault();hubTab=hb.dataset.v70hubtab;renderHub();return;}
 if(t.closest('[data-v70patadd]')){e.preventDefault();
  var pi=Q('v70PatInput');var nm=String((pi&&pi.value)||'').trim();
  if(!nm){toast('✍️ 발명 이름을 적어 주세요',2200);return;}
  var bag=V.bag();bag.patents.unshift({no:(bag.patents.length+1),name:nm,at:V.todayKey()});V.bagSave(bag);
  V.addCoins(500);V.addXp(25);
  var ln=V.line('patent',bag.patents.length-1);
  toast('🏅 '+bag.patents.length+'호 특허 등록 완료! '+ln,4200);
  renderHub();return;}
 var idea=t.closest('[data-v70patidea]');
 if(idea){e.preventDefault();var pi2=Q('v70PatInput');if(pi2){pi2.value=idea.dataset.v70patidea;}return;}
 var csb=t.closest('[data-v70case]');
 if(csb){e.preventDefault();
  var cid=csb.dataset.v70case;var ci=Number(csb.dataset.i);var c=CASES.filter(function(x){return x.id===cid;})[0];if(!c)return;
  var ch=c.ch[ci];var s3=hbst();s3.cases[cid]={day:V.todayKey(),fair:!!ch.fair,r:ch.r};hbsv(s3);
  if(ch.fair){V.addCoins(400);V.addXp(15);V.satAdd(2);toast('⚖️ 공정한 판결! 🪙+400 · ⭐+15 · 만족도 +2',3200);}
  else toast('📖 '+ch.r,3600);
  renderHub();return;}
 var hr=t.closest('[data-v70hire]');
 if(hr){e.preventDefault();
  var s4=hbst();var k=hr.dataset.v70hire;var ones=5-((Number(s4.jobs.solar)||0)+(Number(s4.jobs.micro)||0));
  if(ones<=0){toast('💼 일자리를 찾는 주민이 모두 일하고 있어요!',2400);return;}
  var cost=(k==='solar')?3000:2500;
  if(!V.payCoins||!V.payCoins(cost)){toast('🪙 코인이 모자라요 · '+fmt(cost),2200);return;}
  s4.jobs[k]=(Number(s4.jobs[k])||0)+1;hbsv(s4);
  V.addXp(20);V.satAdd(2);
  toast('💼 '+((k==='solar')?'태양광 발전소':'미생물 배양통')+'에 주민 1명을 채용했어요! '+(V.line('job')||''),4000);
  renderHub();return;}
 var rd=t.closest('[data-v70ride]');
 if(rd){e.preventDefault();
  var s5=hbst();var tk=V.todayKey();if(s5.rides.day!==tk)s5.rides={day:tk,done:[]};
  var rid=rd.dataset.v70ride;if(s5.rides.done.indexOf(rid)>=0)return;
  s5.rides.done.push(rid);hbsv(s5);
  V.addCoins(300);V.addXp(8);V.careAdd(2,2);
  var rl=(rid==='wave'||rid==='slide'||rid==='tube')?V.line('fun_water'):V.line('fun_ride');
  toast('🎢 '+rl+' (🪙+300 · ⭐+8)',4200);
  renderHub();return;}
 if(t.closest('[data-v70review]')){e.preventDefault();
  var rv=V.line('fun_review');var mm=Q('v70FunMsg');if(mm)mm.textContent='🍭 '+rv;
  toast('🍭 '+rv,3600);return;}
 var rb=t.closest('[data-v70rebirth]');
 if(rb){e.preventDefault();
  var s6=hbst();var tk2=V.todayKey();if(s6.pets.triesDay!==tk2){s6.pets.triesDay=tk2;s6.pets.tries=0;}
  if(s6.pets.tries>=3){toast('🐾 오늘의 1% 환생 추첨은 다 썼어요 — 내일 또 기적을 빌려요!',2600);return;}
  s6.pets.tries++;hbsv(s6);
  var mm2=Q('v70PetMsg');
  if(Math.random()<0.01){
   var nm2=['복실이','보리','몽글이','콩이','루비'][Math.floor(Math.random()*5)];
   s6.pets.reborn.unshift({nm:nm2,d:V.todayKey()});hbsv(s6);
   var pl=V.line('pet_reborn');
   if(mm2)mm2.innerHTML='<span class="good">'+esc(pl)+'</span>';
   toast('🐾✨ 1%의 기적! '+nm2+'가 반짝이는 새 주민으로 환생했어요!',5000);
   V.addXp(50);V.satAdd(3);
  }else{
   if(mm2)mm2.textContent='🐾 오늘은 아직 기적이 오지 않았어요. 1%의 확률 — 내일 또 빌어 봐요. (남은 '+Math.max(0,3-s6.pets.tries)+'번)';
  }
  renderHub();return;}
 var bg2=t.closest('[data-v70bridge]');
 if(bg2){e.preventDefault();
  var bi=Q('v70BridgeInput');var bn=String((bi&&bi.value)||'').trim();
  if(!bn){toast('🌈 정원에 남길 반려동물 이름을 적어 주세요',2200);return;}
  var s7=hbst();s7.bridge.unshift({name:bn,d:V.todayKey()});hbsv(s7);
  toast('🌈 '+bn+'의 이름표를 무지개다리 정원에 달았어요. '+(V.line('pet_bridge')||''),4200);
  renderHub();return;}
},false);

/* ══════════════════════════════ E) 💻 PC 넓은 화면 인사 ══════════════════════════════ */
var PCK='gdf_v70_pc';
function pcHello(){
 try{
  if(W.innerWidth<960)return;
  var s=getJ(PCK,{});var tk=V.todayKey();if(s.day===tk)return;
  s.day=tk;setJ(PCK,s);
  var l=V.line('pc_hello',0);
  if(l)toast(l,5200);
 }catch(e){}
}
setTimeout(pcHello,3200);

/* 탭이 열릴 때 바로 그리기 (core.onTab 이 V70Hub 를 부름) */
V.social={friends:friends,weather:dayWeather,countries:COUNTRIES};
})();

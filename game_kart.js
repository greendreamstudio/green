/* ══════════════════════════════════════════════════════════════════════
   🏎️ 왕국 카트레이싱 (원본 v68 · p6 ②)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v68_p6.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v68 · p6 — 💎 보석 퍼즐(3매치) · 🏎️ 왕국 카트레이싱
     · 둘 다 게임판 «바로 위»에 시작!/정지/자동 진행 버튼
     · 쉬운 난이도 · 1회 보상(⭐ 경험치 전역 10% 상한) · 화면 이탈 시 루프 정지
   ══════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V68=W.V68||{};
var V7=W.V67||{};
var Q=V.Q, esc=V.esc, fmt=V.fmt, toast=V.toast;
var GK='gdf_v68_games';

function pst(){var g=V.getJ(GK,{});if(!g||typeof g!=='object')g={};if(!g.puzzle||typeof g.puzzle!=='object')g.puzzle={plays:0,best:0,coin:0};if(!g.kart||typeof g.kart!=='object')g.kart={plays:0,best:0,wins:0,coin:0};return g;}
function psave(g){V.setJ(GK,g);}

/* ══════════════════════════════════════════════════════════════════════
   ② 🏎️ 왕국 카트레이싱
   ══════════════════════════════════════════════════════════════════════ */
var KW=340,KH=360;
var KG={raf:null,run:false,active:false,over:true,paid:true,auto:false,x:KW/2,targetX:KW/2,
 dist:0,spd:0,coins:0,lap:0,hits:0,t:0,objs:[],spawn:0,last:0,msg:'',keys:{l:false,r:false}};
function kCv(){return Q('v68KartCv');}
function kHud(){
 try{
  var a=Q('v68KDist'),b=Q('v68KCoin'),c=Q('v68KSpd'),d=Q('v68KStats');
  if(a)a.textContent=Math.min(100,Math.round(KG.dist))+'%';
  if(b)b.textContent=fmt(KG.coins);
  if(c)c.textContent=Math.round(KG.spd)+'km/h';
  if(d){var g=pst().kart;d.textContent='🏁 '+fmt(g.plays)+'판 · 🏆 최고 '+fmt(g.best)+'% · 🏅 '+fmt(g.wins)+'승';}
 }catch(e){}
}
function kMsg(m){KG.msg=m;var el=Q('v68KMsg');if(el)el.textContent=m;}
function kReset(){
 KG.x=KW/2;KG.targetX=KW/2;KG.dist=0;KG.spd=40;KG.coins=0;KG.lap=0;KG.hits=0;KG.t=0;KG.objs=[];KG.spawn=0.5;KG.over=false;KG.paid=false;
}
function kStart(){
 kReset();KG.active=true;KG.run=true;KG.last=Date.now();
 var g=pst();g.kart.plays=(Number(g.kart.plays)||0)+1;psave(g);
 kMsg('🏎️ 출발! ◀ ▶ 버튼이나 화면을 끌어서 카트를 몰아요. 콘은 피하고 🪙 코인은 먹고!');
 kHud();paintBtns();
 /* 타이머는 항상 하나만 */
 if(KG.raf){clearInterval(KG.raf);KG.raf=null;}
 KG.raf=setInterval(kStep,40);
}
function kStop(msg){
 KG.run=false;KG.active=false;KG.auto=false;
 if(KG.raf){clearInterval(KG.raf);KG.raf=null;}
 if(KG.objs)KG.objs.length=0;
 if(msg)kMsg(msg);
 paintBtns();
}
function kEnd(win){
 if(KG.over)return;
 KG.over=true;KG.run=false;KG.active=false;KG.auto=false;
 if(KG.raf){clearInterval(KG.raf);KG.raf=null;}
 var base=300+KG.coins*40+Math.round(KG.dist)*8;
 var xp=win?70:26;
 var coins=0,xpg=0;
 if(!KG.paid){
  KG.paid=true;                       /* 한 판에 보상은 딱 1번 */
  coins=V.addCoins(base);if(typeof coins!=='number'||!isFinite(coins)||coins<=0)coins=Math.round(base);
  xpg=V.xp(xp);if(typeof xpg!=='number'||!isFinite(xpg)||xpg<=0)xpg=xp;
  var g=pst();
  if(win)g.kart.wins=(Number(g.kart.wins)||0)+1;
  var best=Math.round(Math.min(100,KG.dist));if(best>(Number(g.kart.best)||0))g.kart.best=best;
  g.kart.coin=(Number(g.kart.coin)||0)+coins;psave(g);
 }
 var t=(win?'🏆 결승선 통과! ':'💥 레이스 종료! ')+'주행 '+Math.round(Math.min(100,KG.dist))+'% · 코인 '+KG.coins+'개 · 🪙 +'+fmt(coins)+' · ⭐ +'+fmt(xpg)+'XP (판당 1회 보상)';
 kMsg(t);toast('🏎️ 카트레이싱 — '+t,3600);
 kDraw();kHud();paintBtns();
}
function kSpawn(){
 var lane=40+Math.random()*(KW-80);
 var type=Math.random()<0.72?'cone':(Math.random()<0.6?'coin':'boost');
 KG.objs.push({x:lane,y:-22,type:type});
}
function kStep(){
 if(!KG.run){if(KG.raf){clearInterval(KG.raf);KG.raf=null;}return;}
 var cv=kCv();
 if(!cv){/* 캔버스를 찾지 못하면 타이머까지 함께 정리 */kStop('⏸ 화면을 찾지 못해 멈췄어요 — «🏎️ 출발!»로 다시!');return;}
 var sec=Q('v68kart');
 if(sec&&sec.hidden){kStop('⏸ 화면을 나갔어요 — «🏎️ 출발!»로 다시!');return;}
 var now=Date.now(),dt=Math.min(0.1,(now-KG.last)/1000);KG.last=now;if(dt<=0)dt=0.04;
 KG.t+=dt;
 /* 난이도: 쉬움 — 최고 속도 낮게, 콘 간격 넉넉하게 */
 var speed=110+Math.min(70,KG.dist*0.7);
 KG.spd=speed;
 if(KG.keys.l)KG.targetX-=190*dt;
 if(KG.keys.r)KG.targetX+=190*dt;
 if(KG.auto){
  var bestX=KG.x,bestScore=-1e9;
  for(var sx=26;sx<=KW-26;sx+=14){
   var danger=0;
   for(var i2=0;i2<KG.objs.length;i2++){
    var o2=KG.objs[i2];
    if(o2.y<40||o2.y>300)continue;
    if(o2.type==='cone'){
     var dy=Math.abs(o2.y-250);
     if(Math.abs(o2.x-sx)<36)danger+=Math.max(0,60-dy);
    }else if(o2.type==='coin'){
     var dy2=Math.abs(o2.y-250);
     if(Math.abs(o2.x-sx)<22&&dy2<120)danger-=14;
    }
   }
   danger+=Math.abs(sx-KG.x)*0.02;
   if(-danger>bestScore){bestScore=-danger;bestX=sx;}
  }
  KG.targetX=bestX;
 }
 KG.targetX=Math.max(24,Math.min(KW-24,KG.targetX));
 KG.x+=Math.max(-220*dt,Math.min(220*dt,KG.targetX-KG.x));
 KG.dist+=dt*10.5;
 KG.spawn-=dt;
 if(KG.spawn<=0){kSpawn();KG.spawn=Math.max(0.34,0.62-KG.dist*0.0022);}
 for(var i=KG.objs.length-1;i>=0;i--){
  var o=KG.objs[i];o.y+=(speed*1.6+KG.dist*1.2)*dt;
  if(o.y>KH+26){KG.objs.splice(i,1);continue;}
  var hit=(Math.abs(o.x-KG.x)<20&&Math.abs(o.y-250)<20);
  if(hit){
   if(o.type==='cone'){KG.hits++;KG.dist=Math.max(0,KG.dist-2.2);}
   else if(o.type==='coin'){KG.coins+=1;}
   else{KG.dist+=1.2;}
   KG.objs.splice(i,1);
  }
 }
 if(KG.dist>=100){kEnd(true);return;}
 kDraw();kHud();
}
function kDraw(){
 var cv=kCv();if(!cv)return;
 var ctx=cv.getContext('2d');if(!ctx)return;
 /* 트랙 */
 ctx.fillStyle='#4f7a3f';ctx.fillRect(0,0,KW,KH);
 ctx.fillStyle='#7c7f88';ctx.fillRect(30,0,KW-60,KH);
 ctx.fillStyle='#8d909a';ctx.fillRect(38,0,12,KH);ctx.fillRect(KW-50,0,12,KH);
 /* 차선 */
 ctx.strokeStyle='#fff8d0';ctx.lineWidth=3;ctx.setLineDash([16,14]);
 for(var i=0;i<3;i++){var lx=52+i*(KW-104)/2;ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx,KH);ctx.stroke();}
 ctx.setLineDash([]);
 /* 잔디 결 */
 ctx.fillStyle='#58893f';
 for(var g=0;g<26;g++){var gx=(g*47)%KW,gy=(g*73+KG.dist*7)%KH;ctx.fillRect(gx,gy,7,3);}
 /* 사물 */
 KG.objs.forEach(function(o){
  if(o.type==='cone'){
   ctx.fillStyle='#ef7d3a';ctx.beginPath();ctx.moveTo(o.x,o.y-12);ctx.lineTo(o.x-9,o.y+8);ctx.lineTo(o.x+9,o.y+8);ctx.closePath();ctx.fill();
   ctx.fillStyle='#fff';ctx.fillRect(o.x-6,o.y+1,12,3);
  }else if(o.type==='coin'){
   ctx.fillStyle='#ffd75e';ctx.beginPath();ctx.arc(o.x,o.y,8,0,7);ctx.fill();
   ctx.fillStyle='#c9992a';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillText('₩',o.x,o.y+4);
  }else{
   ctx.fillStyle='#8fe0a0';ctx.fillRect(o.x-11,o.y-4,22,8);
   ctx.fillStyle='#2f7a43';ctx.font='bold 8px sans-serif';ctx.textAlign='center';ctx.fillText('BOOST',o.x,o.y+3);
  }
 });
 /* 내 카트 */
 ctx.save();ctx.translate(KG.x,250);
 ctx.fillStyle='#2f6b3c';ctx.beginPath();ctx.roundRect?ctx.roundRect(-16,-22,32,44,7):ctx.rect(-16,-22,32,44);ctx.fill();
 ctx.fillStyle='#9fe0b0';ctx.fillRect(-10,-14,20,14);
 ctx.fillStyle='#1d1d1f';
 ctx.fillRect(-20,-14,6,14);ctx.fillRect(14,-14,6,14);
 ctx.fillRect(-20,8,6,14);ctx.fillRect(14,8,6,14);
 ctx.fillStyle='#ffe9a8';ctx.fillRect(-8,-24,16,4);
 ctx.restore();
 /* 상단 정보 */
 ctx.fillStyle='#ffffffdd';ctx.fillRect(0,0,KW,22);
 ctx.fillStyle='#1f4d2b';ctx.font='bold 11px sans-serif';ctx.textAlign='left';
 ctx.fillText('🏎️ 주행 '+Math.round(Math.min(100,KG.dist))+'% · 코인 '+KG.coins+' · 충돌 '+KG.hits,8,15);
}

function kartHtml(){
 return '<div class="v67-card"><h3>🏎️ 왕국 카트레이싱 <span class="v67-badge">v68 신작</span></h3>'+
  '<p class="v65-sub">왕국 대로를 달려 <b>결승선 100%</b>까지! 콘을 피하고 🪙 코인을 먹으면 보상이 커져요. 쉬운 난이도 — 속도는 천천히, 콘 간격은 넉넉해요.</p>'+
  '<div class="v68-gbar">'+
   '<button type="button" class="pri" data-v68kt="start">🏎️ 출발!</button>'+
   '<button type="button" data-v68kt="stop">⏸ 정지</button>'+
   '<button type="button" class="'+ (KG.auto?'on':'') +'" data-v68kt="auto">'+(KG.auto?'🤖 자동 진행 ON':'🤖 자동 진행 OFF')+'</button>'+
  '</div>'+
  '<div class="v68-gchips"><span>주행 <b id="v68KDist">0%</b></span><span>코인 <b id="v68KCoin">0</b></span><span>속도 <b id="v68KSpd">0</b></span><span id="v68KStats"></span></div>'+
  '<div class="v68-gwrap"><canvas id="v68KartCv" width="'+KW+'" height="'+KH+'" aria-label="왕국 카트레이싱 화면"></canvas></div>'+
  '<div class="v68-gbar" style="margin-top:7px">'+
   '<button type="button" data-v68kt="holdl" aria-label="왼쪽으로">◀ 왼쪽</button>'+
   '<button type="button" data-v68kt="holdr" aria-label="오른쪽으로">오른쪽 ▶</button>'+
  '</div>'+
  '<div class="v68-gmsg" id="v68KMsg">'+(esc(KG.msg)||'«🏎️ 출발!»을 누르면 카트가 힘차게 달려요!')+'</div></div>';
}
function secKart(){return V7.secEnsure?V7.secEnsure('v68kart','<h2>🏎️ 왕국 카트레이싱 <span class="ver-badge v67-badge">v68 신작</span></h2><div id="v68KartBody"></div>','arcade'):null;}
function renderKart(){
 var sec=secKart();if(!sec||sec.hidden)return;
 var host=Q('v68KartBody');if(!host)return;
 if(host.__v68done)return;
 host.__v68done=1;
 host.innerHTML=kartHtml();
 kDraw();kHud();
}
function paintBtns(){try{Array.prototype.forEach.call(D.querySelectorAll('[data-v68kt="auto"]'),function(b){b.className=(KG.auto?'on':'');b.textContent=(KG.auto?'🤖 자동 진행 ON':'🤖 자동 진행 OFF');});}catch(e){}}

D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var kt=t.closest('[data-v68kt]');
 if(kt){
  var k=kt.dataset.v68kt;
  if(k==='start'){kStart();}
  else if(k==='stop'){kStop('⏸ 정지했어요 — «🏎️ 출발!»로 다시 출발!');}
  else if(k==='auto'){KG.auto=!KG.auto;if(KG.auto&&!KG.run)kStart();kMsg(KG.auto?'🤖 자동 진행 ON — 봇이 콘을 피해 몰아요!':'🤖 자동 진행 OFF — 직접 몰아 보세요!');paintBtns();}
  else if(k==='holdl'){KG.targetX-=26;}
  else if(k==='holdr'){KG.targetX+=26;}
  return;
 }
},false);

/* 드래그로 카트 조종 */
D.addEventListener('pointerdown',function(e){
 var cv=e.target&&e.target.closest?e.target.closest('#v68KartCv'):null;
 if(cv)kDrag(e,cv);
},true);
D.addEventListener('pointermove',function(e){
 var cv=e.target&&e.target.closest?e.target.closest('#v68KartCv'):null;
 if(cv&&e.buttons)kDrag(e,cv);
},true);
function kDrag(ev,cv){
 try{
  var r=cv.getBoundingClientRect();if(!r.width)return;
  KG.targetX=(ev.clientX-r.left)/r.width*KW;
 }catch(e){}
}


/* ── 탭 렌더 훅 + V68.games API (원본 v68_p6 등록부와 동일 키) ── */
try{
 var R=W.GDF_TAB_RENDER=W.GDF_TAB_RENDER||{};
 if(!R.v68kart)R.v68kart=[];
 if(R.v68kart.indexOf('v68RenderKart')<0)R.v68kart.push('v68RenderKart');
 W.v68RenderKart=renderKart;
}catch(e){}
V.games=V.games||{};
V.games.kart={start:kStart,stop:kStop,state:KG,auto:function(){KG.auto=!KG.auto;if(KG.auto&&!KG.run)kStart();}};
function stopAllKart(){
 try{if(KG.raf){clearInterval(KG.raf);KG.raf=null;}}catch(e){}
 KG.run=false;KG.active=false;KG.auto=false;
}
(function(){var prev=V.games.stopAll;V.games.stopAll=function(){try{if(prev)prev();}catch(e){}try{stopAllKart();}catch(e){}};})();
try{D.addEventListener('visibilitychange',function(){if(D.hidden)stopAllKart();});}catch(e){}
try{W.addEventListener('pagehide',stopAllKart);}catch(e){}
/* ── 주기 갱신 + 화면 이탈 시 정지 ── */
function kartTick(){
 try{renderKart();}catch(e){}
 if(D.hidden){try{if(KG.run)kStop('⏸ 화면을 나갔어요 — «🏎️ 출발!»로 다시!');}catch(e){}return;}
 try{
  var ks=Q('v68kart');
  if((!ks||ks.hidden)&&KG.run){kStop('⏸ 화면을 나갔어요 — «🏎️ 출발!»로 다시!');}
 }catch(e){}
}
try{secKart();}catch(e){}
setTimeout(function(){try{renderKart();}catch(e){}},60);
setInterval(kartTick,1300);
})();

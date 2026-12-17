/* ══════════════════════════════════════════════════════════════════════
   🍗 초록배그 v1 (원본 v64.5 · p2)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v645_p2.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v64.5 · p2 — 🍗 초록배그 v1 (그린스 오락실 신작 · 2D 탑다운 미니 배틀로얄)
   work/chorok_pubg_v1.html 원본을 독립 IIFE 모달·캔버스 모듈로 통합
   · 모바일 세로 터치/드래그 이동(가상 조이스틱) · 🤖 자동 사격 ON/OFF · 발사!
   · 자기장 축소 · 📦 보급 상자(체력+무기) · AI 적 9명 · 최후의 1인 🍗 치킨 우승
   · 우승 시 게임당 1회만 코인/XP 보상(XP 는 v64 전역 10% 상한 자동 적용)
   · 모달 닫기(✕ / ← 뒤로) · 탭 이탈 시 running=false 로 루프 완전 정지
   ══════════════════════════════════════════════════════════════════════ */
(function(){
var D=document,W=window;
var V=W.V645=W.V645||{};
function Q(id){return D.getElementById(id);}
function C(){return W.V58CORE||{};}
function fmt(n){try{return (C().fmt||function(x){return Number(x).toLocaleString('ko-KR');})(n);}catch(e){return String(n);}}
function toast(m,ms){try{W.showToast(m,ms||3600);}catch(e){}}
function coins(n){n=Math.round(Number(n)||0);if(n<=0)return;try{if(W.V60&&W.V60.coinsAdd){W.V60.coinsAdd(n);return;}}catch(e){}try{W.eval('coinsAdd('+n+')');}catch(e){}}
function xp(n){n=Math.round(Number(n)||0);if(n<=0)return;try{if(C().xpAdd){C().xpAdd(n);return;}}catch(e){}try{W.eval('xpAdd('+n+')');}catch(e){}}

/* ── 저장(통계) ── */
var AK='gdf_v645_arcade';
function store(){
 var d=null;try{d=JSON.parse(W.localStorage.getItem(AK)||'null');}catch(e){}
 if(!d||typeof d!=='object'||Array.isArray(d))d={};
 ['pubg','snake','lol'].forEach(function(k){
  if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))d[k]={plays:0,wins:0,best:0,coin:0};
  ['plays','wins','best','coin'].forEach(function(f){d[k][f]=Math.max(0,Math.floor(Number(d[k][f])||0));});
 });
 return d;
}
function saveStore(d){try{W.localStorage.setItem(AK,JSON.stringify(d));}catch(e){}}
function addPlay(k){var d=store();d[k].plays++;saveStore(d);return d;}
function addResult(k,win,coin,best){var d=store();if(win)d[k].wins++;if(coin)d[k].coin=(Number(d[k].coin)||0)+Math.round(coin);if(best!==undefined&&best>0&&(best<Number(d[k].best||0)||!d[k].best))d[k].best=best;saveStore(d);return d;}
V.store=store;

/* ═════════════ 🍗 초록배그 v1 ═════════════ */
var Wd=360,Hd=560;
var P={run:0,raf:0,over:0,last:0,auto:true,fireHeld:0,elapsed:0,frame:0,crateTimer:0,
 zone:{x:Wd/2,y:Hd/2,r:290},player:null,players:[],bullets:[],crates:[],paid:false,kills:0,
 joy:{active:false,id:null,x:0,y:0,dx:0,dy:0}};

function pubgHtml(){
 var d=store();
 return '<h2>🍗 초록배그 v1 <span class="v64vb">v1</span></h2>'+
  '<p class="muted" style="font-size:11.5px;line-height:1.55">AI 적 9명과 <b>최후의 생존자</b>에 도전! '+
  '<b>화면을 드래그하면 그 방향으로 이동</b>하고, <b>🤖 자동 사격</b>을 켜 두면 가까운 적을 알아서 쏴요. '+
  '<b>📦 보급 상자</b>를 먹으면 체력 회복 + 무기 강화! 마지막 1인이 되면 🍗 치킨과 보상이 와요.</p>'+
  '<div class="v645g" id="v645PubgWrap">'+
   '<canvas id="v645PubgCv" width="'+Wd+'" height="'+Hd+'" aria-label="초록배그 게임 화면"></canvas>'+
   '<div class="v645g-top"><span id="v645PAlive">생존 10명</span><span id="v645PHp">❤️ 100</span><span id="v645PWp">🔫 Lv.1</span></div>'+
   '<div class="v645g-ctrl"><button type="button" id="v645PAuto">🤖 자동 사격 ON</button><button type="button" id="v645PFire">발사!</button></div>'+
   '<div class="v645g-ov" id="v645POv"><div class="v645g-panel" id="v645PPanel">'+
    '<h3>🍗 초록배그 v1</h3><p>AI 적 9명과 최후의 생존자가 되어라!</p>'+
    '<p>화면을 드래그해서 이동하세요.</p><p>📦 보급 상자를 먹으면 체력과 무기가 강화됩니다.</p>'+
    '<button type="button" class="pri" id="v645PStart">전투 시작!</button></div></div>'+
  '</div>'+
  '<div class="v64g-hud"><span class="chip">🥇 최고 <b id="v645PBest">'+(d.pubg.best?fmt(d.pubg.best)+'위':'—')+'</b></span>'+
   '<span class="chip">🍗 치킨 <b id="v645PWins">'+fmt(d.pubg.wins)+'</b>번</span>'+
   '<span class="chip">🎮 <b id="v645PPlays">'+fmt(d.pubg.plays)+'</b>판</span></div>'+
  '<p class="v64g-msg" id="v645PMsg">«전투 시작!»을 누르면 초록 섬에 낙하해요. (우승하면 게임당 1회만 코인·경험치 보상!)</p>';
}

function pMsg(t){var m=Q('v645PMsg');if(m)m.textContent=t;}
function pOverlay(on,html){
 var ov=Q('v645POv');if(!ov)return;
 if(html){var pn=Q('v645PPanel');if(pn)pn.innerHTML=html;}
 if(on){ov.hidden=false;}else{ov.hidden=true;}
}
function pIsHidden(){
 var sec=Q('v645pubg');if(!sec||sec.hidden)return true;
 var sh=Q('gdfPanelSheet');if(sh&&sh.hidden)return true;
 if(!D.body.classList.contains('gdf-sheet-open'))return true;
 if(!D.body.classList.contains('v63-ar'))return true;
 return false;
}
function pRand(a,b){return a+Math.random()*(b-a);}
function pDist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
function pClamp(v,a,b){return Math.max(a,Math.min(b,v));}

function newUnit(x,y,human){
 return {x:x,y:y,hp:100,maxHp:100,speed:human?150:pRand(64,96),human:!!human,alive:true,
  angle:0,cooldown:0,level:1,color:human?'#ffe35c':('hsl('+Math.round(pRand(0,360))+',65%,58%)')};
}

function pStart(){
 if(P.run)return;
 var sec=Q('v645pubg');if(!sec)return;
 P.paid=false;P.kills=0;P.elapsed=0;P.frame=0;P.crateTimer=7;
 P.player=newUnit(Wd/2,Hd/2,true);
 P.players=[P.player];
 for(var i=0;i<9;i++){
  var a=pRand(0,Math.PI*2),r=pRand(90,230);
  P.players.push(newUnit(pClamp(Wd/2+Math.cos(a)*r,22,Wd-22),pClamp(Hd/2+Math.sin(a)*r,48,Hd-48),false));
 }
 P.bullets=[];P.crates=[];
 P.zone={x:Wd/2,y:Hd/2,r:290};
 P.joy.active=false;P.joy.id=null;P.joy.dx=0;P.joy.dy=0;
 P.auto=true;P.fireHeld=0;
 var ab=Q('v645PAuto');if(ab){ab.textContent='🤖 자동 사격 ON';ab.classList.remove('off');}
 P.run=1;P.over=0;P.last=0;
 pOverlay(false);
 pMsg('🪂 낙하 완료! 화면을 드래그해 이동하고 적 9명을 모두 쓰러뜨려요.');
 var d=addPlay('pubg');var pl=Q('v645PPlays');if(pl)pl.textContent=fmt(d.pubg.plays);
 P.raf=requestAnimationFrame(pLoop);
}

function pHalt(){
 if(!P.run)return;
 P.run=0;
 try{cancelAnimationFrame(P.raf);}catch(e){}
 P.joy.active=false;P.joy.id=null;P.joy.dx=0;P.joy.dy=0;P.fireHeld=0;
 /* 다시 열었을 때 «전투 시작!»으로 새 출전할 수 있게 첫 화면으로 */
 pOverlay(true,'<h3>🍗 초록배그 v1</h3><p>전투가 멈췄어요.</p><p>AI 적 9명과 최후의 생존자가 되어라!</p>'+
  '<button type="button" class="pri" id="v645PStart">전투 시작!</button>');
 return;
}
V.pubgHalt=pHalt;

function pNearestEnemy(p){
 var best=null,d=Infinity;
 for(var i=0;i<P.players.length;i++){
  var e=P.players[i];if(!e.alive||e===p)continue;
  var n=pDist(p,e);if(n<d){d=n;best=e;}
 }
 return best;
}
function pShoot(p,target){
 if(p.cooldown>0||!target)return;
 var a=Math.atan2(target.y-p.y,target.x-p.x);p.angle=a;
 var speed=p.human?350:225;
 P.bullets.push({x:p.x+Math.cos(a)*12,y:p.y+Math.sin(a)*12,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,
  owner:p,damage:p.human?18+5*(p.level-1):10});
 p.cooldown=p.human?0.22:pRand(0.8,1.5);
}

function pUpdate(dt){
 P.elapsed+=dt;P.frame++;
 P.zone.r=Math.max(46,290-P.elapsed*2.4);
 var i,p,b;
 for(i=0;i<P.players.length;i++){
  p=P.players[i];if(!p.alive)continue;
  p.cooldown=Math.max(0,p.cooldown-dt);
  if(p.human){
   var dx=P.joy.dx,dy=P.joy.dy;var len=Math.hypot(dx,dy);
   if(len>1){dx/=len;dy/=len;}
   p.x+=dx*p.speed*dt;p.y+=dy*p.speed*dt;
   p.x=pClamp(p.x,12,Wd-12);p.y=pClamp(p.y,40,Hd-38);
   var t=pNearestEnemy(p);
   if(P.auto&&t&&pDist(p,t)<215)pShoot(p,t);
   if(P.fireHeld&&t&&pDist(p,t)<420)pShoot(p,t);
  }else{
   var tg=pNearestEnemy(p);if(!tg)continue;
   var d=pDist(p,tg),a=Math.atan2(tg.y-p.y,tg.x-p.x);p.angle=a;
   var mv=d>100?1:(d<62?-0.65:0);
   p.x+=Math.cos(a)*p.speed*mv*dt;p.y+=Math.sin(a)*p.speed*mv*dt;
   p.x=pClamp(p.x,12,Wd-12);p.y=pClamp(p.y,40,Hd-38);
   if(d<195)pShoot(p,tg);
  }
  if(Math.hypot(p.x-P.zone.x,p.y-P.zone.y)>P.zone.r)p.hp-=dt*8;
  if(p.hp<=0)p.alive=false;
 }
 for(i=0;i<P.bullets.length;i++){
  b=P.bullets[i];if(b.dead)continue;
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  for(var j=0;j<P.players.length;j++){
   var q=P.players[j];
   if(!q.alive||q===b.owner)continue;
   if(Math.hypot(q.x-b.x,q.y-b.y)<14){
    q.hp-=b.damage;b.dead=true;
    if(q.hp<=0&&q.alive){q.alive=false;if(b.owner===P.player)P.kills++;}
    break;
   }
  }
  if(b.x<0||b.x>Wd||b.y<0||b.y>Hd)b.dead=true;
 }
 P.bullets=P.bullets.filter(function(x){return !x.dead;});

 P.crateTimer-=dt;
 if(P.crateTimer<=0&&P.crates.length<3){P.crates.push({x:pRand(36,Wd-36),y:pRand(70,Hd-110)});P.crateTimer=pRand(12,18);}
 for(i=0;i<P.crates.length;i++){
  var c=P.crates[i];
  if(P.player.alive&&pDist(P.player,c)<24){
   P.player.hp=Math.min(P.player.maxHp,P.player.hp+40);
   P.player.level=Math.min(5,P.player.level+1);
   c.dead=true;
   pMsg('📦 보급 상자 획득! ❤️ 체력 회복 + 🔫 무기 Lv.'+P.player.level);
  }
 }
 P.crates=P.crates.filter(function(x){return !x.dead;});

 var alive=0;for(i=0;i<P.players.length;i++)if(P.players[i].alive)alive++;
 var ae=Q('v645PAlive'),he=Q('v645PHp'),we=Q('v645PWp');
 if(ae)ae.textContent='생존 '+alive+'명';
 if(he)he.textContent='❤️ '+Math.max(0,Math.ceil(P.player.hp));
 if(we)we.textContent='🔫 Lv.'+P.player.level;

 if(!P.player.alive)pFinish(false,alive+1);
 else if(alive===1)pFinish(true,1);
}

function pDraw(){
 var cv=Q('v645PubgCv');if(!cv)return;
 var ctx=cv.getContext('2d');
 ctx.setTransform(1,0,0,1,0,0);
 ctx.clearRect(0,0,Wd,Hd);
 /* 잔디·나무 패턴 */
 ctx.fillStyle='#416a3d';ctx.fillRect(0,0,Wd,Hd);
 for(var i=0;i<64;i++){
  var x=(i*79+((i*37)%17))%Wd,y=(i*113+((i*29)%23))%Hd;
  ctx.fillStyle=i%2?'#4d7744':'#375e37';
  ctx.beginPath();ctx.arc(x,y,4+(i%4),0,Math.PI*2);ctx.fill();
 }
 /* 자기장 바깥 */
 ctx.fillStyle='rgba(66,139,208,.30)';ctx.fillRect(0,0,Wd,Hd);
 ctx.save();
 ctx.beginPath();ctx.arc(P.zone.x,P.zone.y,P.zone.r,0,Math.PI*2);ctx.clip();
 ctx.fillStyle='#477e3d';ctx.fillRect(0,0,Wd,Hd);
 for(var k=0;k<34;k++){
  var x2=(k*97)%Wd,y2=(k*131)%Hd;
  ctx.fillStyle='#3f7439';ctx.beginPath();ctx.arc(x2,y2,3+(k%3),0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
 ctx.strokeStyle='#79caff';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(P.zone.x,P.zone.y,P.zone.r,0,Math.PI*2);ctx.stroke();

 /* 보급 상자 */
 for(i=0;i<P.crates.length;i++){
  var c=P.crates[i];
  ctx.fillStyle='#e4b43e';ctx.fillRect(c.x-11,c.y-10,22,20);
  ctx.strokeStyle='#75451b';ctx.lineWidth=2;ctx.strokeRect(c.x-11,c.y-10,22,20);
  ctx.fillStyle='#fff';ctx.fillRect(c.x-2.5,c.y-10,5,20);
  ctx.font='15px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('📦',c.x,c.y-22);
 }
 /* 탄환 */
 ctx.fillStyle='#ffe58b';
 for(i=0;i<P.bullets.length;i++){var b=P.bullets[i];ctx.beginPath();ctx.arc(b.x,b.y,3,0,Math.PI*2);ctx.fill();}
 /* 캐릭터 */
 ctx.textAlign='center';ctx.textBaseline='alphabetic';
 for(i=0;i<P.players.length;i++){
  var p=P.players[i];if(!p.alive)continue;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);
  ctx.fillStyle='#252525';ctx.fillRect(0,-3,19,6);
  ctx.restore();
  ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,11,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#222';ctx.fillRect(p.x-12,p.y-19,24,4);
  ctx.fillStyle=p.hp>50?'#62ef67':'#ff4a45';
  ctx.fillRect(p.x-12,p.y-19,24*pClamp(p.hp/p.maxHp,0,1),4);
  ctx.fillStyle='#fff';ctx.font='bold 10px sans-serif';
  ctx.fillText(p.human?'나':'AI',p.x,p.y+24);
 }
 /* 조이스틱 */
 if(P.joy.active){
  ctx.fillStyle='rgba(255,255,255,.20)';ctx.beginPath();ctx.arc(P.joy.x,P.joy.y,35,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.arc(P.joy.x+P.joy.dx*25,P.joy.y+P.joy.dy*25,13,0,Math.PI*2);ctx.fill();
 }
}

function pFinish(win,rank){
 if(!P.run)return;
 P.run=0;P.over=1;
 try{cancelAnimationFrame(P.raf);}catch(e){}
 P.joy.active=false;P.joy.id=null;P.joy.dx=0;P.joy.dy=0;P.fireHeld=0;
 var d=store(),html='';
 if(win){
  var reward=12000+P.kills*600;var xpN=Math.min(99999,30+P.kills*4);
  var got='';
  if(!P.paid){P.paid=true;coins(reward);xp(xpN);got='<p class="win">🪙 +'+fmt(reward)+' · ⭐ 경험치 +'+fmt(xpN)+'</p>';}
  d=addResult('pubg',true,reward,1);
  html='<h3>🍗 이겼닭! 오늘 저녁은 치킨이닭! 🍗</h3>'+
   '<p class="win">최후의 1인 · 🏆 초록배그 챔피언!</p>'+
   '<p>처치 '+P.kills+'명 · 생존 1위</p>'+got+
   '<button type="button" class="pri" id="v645PRestart">다시 도전!</button>';
  toast('🍗 초록배그 치킨 우승! 🪙 +'+fmt(reward),4200);
  pMsg('🏆 치킨 우승! 처치 '+P.kills+'명 · 🪙 +'+fmt(reward)+' · ⭐ +'+fmt(xpN)+' (게임당 1회 보상)');
 }else{
  d=addResult('pubg',false,0,rank&&rank<=10?rank:0);
  html='<h3>💥 아쉽다!</h3><p>이번에는 생존에 실패했어요.</p>'+
   '<p>생존 순위 '+rank+'위</p><p>다음에는 치킨을 먹어 봐요!</p>'+
   '<button type="button" class="pri" id="v645PRestart">재도전!</button>';
  pMsg('💥 생존 실패 — '+rank+'위 · «재도전!»으로 다시 출전!');
 }
 pOverlay(true,html);
 var b=Q('v645PBest');if(b)b.textContent=fmt(d.pubg.best)+'위';
 var w=Q('v645PWins');if(w)w.textContent=fmt(d.pubg.wins);
 var pl=Q('v645PPlays');if(pl)pl.textContent=fmt(d.pubg.plays);
}

function pLoop(now){
 if(!P.run)return;
 if(pIsHidden()){pHalt();return;}
 if(!P.last)P.last=now;
 var dt=Math.min((now-P.last)/1000,0.04);P.last=now;
 pUpdate(dt);
 if(P.run)pDraw();
 if(P.run)P.raf=requestAnimationFrame(pLoop);
}

/* ── 입력(pointer/touch) ── */
function pCvPt(e){
 var cv=Q('v645PubgCv');var r=cv.getBoundingClientRect();
 return {x:(e.clientX-r.left)/r.width*Wd,y:(e.clientY-r.top)/r.height*Hd};
}
function pBind(s){
 var cv=Q('v645PubgCv');if(!cv||cv.dataset.v645)return;cv.dataset.v645='1';
 cv.addEventListener('pointerdown',function(e){
  if(!P.run)return;
  var pt=pCvPt(e);
  P.joy.active=true;P.joy.id=e.pointerId;P.joy.x=pt.x;P.joy.y=pt.y;P.joy.dx=0;P.joy.dy=0;
  try{cv.setPointerCapture(e.pointerId);}catch(err){}
  e.preventDefault();
 });
 cv.addEventListener('pointermove',function(e){
  if(!P.joy.active||e.pointerId!==P.joy.id)return;
  var pt=pCvPt(e),dx=pt.x-P.joy.x,dy=pt.y-P.joy.y,len=Math.hypot(dx,dy);
  var sc=Math.max(1,len/35);
  P.joy.dx=dx/sc/35;P.joy.dy=dy/sc/35;
  e.preventDefault();
 });
 function stop(e){if(e.pointerId!==P.joy.id)return;P.joy.active=false;P.joy.id=null;P.joy.dx=0;P.joy.dy=0;}
 cv.addEventListener('pointerup',stop);cv.addEventListener('pointercancel',stop);
 cv.addEventListener('contextmenu',function(e){e.preventDefault();});

 var ab=Q('v645PAuto');
 if(ab&&!ab.dataset.v645){ab.dataset.v645='1';
  ab.addEventListener('click',function(e){
   e.preventDefault();P.auto=!P.auto;
   ab.textContent=P.auto?'🤖 자동 사격 ON':'🤖 자동 사격 OFF';
   ab.classList.toggle('off',!P.auto);
  });}
 var fb=Q('v645PFire');
 if(fb&&!fb.dataset.v645){fb.dataset.v645='1';
  fb.addEventListener('pointerdown',function(e){e.preventDefault();P.fireHeld=1;try{fb.setPointerCapture(e.pointerId);}catch(err){}});
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){fb.addEventListener(ev,function(){P.fireHeld=0;});});
 }
 s.addEventListener('click',function(e){
  if(e.target.closest&&(e.target.closest('#v645PStart')||e.target.closest('#v645PRestart'))){e.preventDefault();pStart();}
 });
}

function pEnsure(){
 var s=Q('v645pubg');
 if(!s){
  s=D.createElement('section');s.id='v645pubg';s.className='panel';s.setAttribute('data-cat','arcade');s.hidden=true;
  s.innerHTML=pubgHtml();
  var body=Q('gdfSheetBody');if(body)body.appendChild(s);
 }
 pBind(s);
 return s;
}
V.pubgEnsure=pEnsure;
V.pubgState=function(){return {run:P.run,over:P.over,elapsed:P.elapsed,alive:P.players.filter(function(p){return p.alive;}).length,
 kills:P.kills,paid:P.paid,auto:P.auto,player:P.player?{x:Math.round(P.player.x),y:Math.round(P.player.y),hp:Math.round(P.player.hp),level:P.player.level}:null};};
V.pubgStart=pStart;V.pubgStop=pHalt;
V.pubgDebug={winNow:function(){if(!P.run)return false;P.players.forEach(function(x){if(x!==P.player)x.alive=false;});return true;}};

/* 숨겨지면 즉시 정지(탭 이탈·모달 닫기) */
function watchPubg(){
 var s=Q('v645pubg');if(!s||s.__v645w)return;s.__v645w=1;
 try{new MutationObserver(function(){if(P.run&&pIsHidden())pHalt();}).observe(s,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 var sh=Q('gdfPanelSheet');
 if(sh&&!sh.__v645pw){sh.__v645pw=1;
  try{new MutationObserver(function(){if(P.run&&pIsHidden())pHalt();}).observe(sh,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 }
 var bd=D.body;
 if(bd&&!bd.__v645bw){bd.__v645bw=1;
  try{new MutationObserver(function(){if(P.run&&pIsHidden())pHalt();}).observe(bd,{attributes:true,attributeFilter:['class']});}catch(e){}
 }
}
function pBoot(){
 pEnsure();watchPubg();
 setTimeout(function(){pEnsure();watchPubg();},1000);
 setTimeout(function(){pEnsure();watchPubg();},2600);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',pBoot);else pBoot();
})();


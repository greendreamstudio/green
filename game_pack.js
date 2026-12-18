/* ══════════════════════════════════════════════════════════════════════
   🎮 초록꿈 왕국 v70 — 미니게임 7종 묶음(game_pack.js)
   · v69 경량판에서 game_*.js 로 나뉘어 있던 7종을 파일 칸을 아끼려고 한 묶음으로 모았어요.
   · 어느 게임이든 처음 열 때 이 한 파일만 내려받고, 7종이 함께 준비됩니다(내용은 원본 그대로).
   ══════════════════════════════════════════════════════════════════════ */

/* ── ▶ game_pubg.js ── */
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



/* ── ▶ game_snake.js ── */
/* ══════════════════════════════════════════════════════════════════════
   🐍 초록 뱀게임 v1 (원본 v64.5 · p3)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v645_p3.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v64.5 · p3 — 🐍 초록 뱀게임 v1 (그린스 오락실 신작)
   work/chorok_snake_v1.html 기반 + 보완:
   · 머리/꼬리 순서 정상(머리=index 0) · 게임오버 시 draw() 호출
   · PC 마우스/키보드 화살표 + 모바일 터치 버튼 + 화면 쓸어 넘기기
   · 캔버스가 하단 컨트롤에 가리지 않게 일반 흐름 배치
   · 🍎 둥근 사과(줄기·잎·광택) 그리기
   · 점수 기반 코인/XP 보상(게임당 1회 · XP 는 10% 상한 자동 적용)
   · 모달 닫기·탭 이탈 시 clearInterval 완전 정리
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
function addResult(k,coin,best){var d=store();d[k].wins=(Number(d[k].wins)||0)+1;d[k].coin=(Number(d[k].coin)||0)+Math.round(coin);if(best>Number(d[k].best||0))d[k].best=best;saveStore(d);return d;}

var CW=360,CH=480,CELL=20,COLS=CW/CELL /*18*/,ROWS=CH/CELL /*24*/;
var S={started:false,run:false,paused:false,gameOver:false,paid:false,interval:null,
 snake:[],dir:'right',nextDir:'right',apple:{x:10,y:10},score:0,
 swipe:null};

function snakeHtml(){
 var d=store();
 return '<h2>🐍 초록 뱀게임 v1 <span class="v64vb">v1</span></h2>'+
  '<p class="muted" style="font-size:11.5px;line-height:1.55">초록 뱀이 <b>🍎 사과</b>를 먹을수록 길어져요. 벽이나 자기 몸에 부딪히면 게임 오버! '+
  '아래 <b>▲ ◀ ▼ ▶ 버튼</b>, <b>키보드 화살표</b>, <b>화면 쓸어 넘기기</b> 모두 돼요.</p>'+
  '<div class="v645g v645sn-wrap"><canvas id="v645SnCv" width="'+CW+'" height="'+CH+'" aria-label="초록 뱀게임 화면"></canvas></div>'+
  '<div class="v64g-hud"><span class="chip">🍎 점수 <b id="v645SnScore">0</b></span>'+
   '<span class="chip">🏆 최고 <b id="v645SnBest">'+fmt(d.snake.best)+'</b></span>'+
   '<span class="chip">🎮 <b id="v645SnPlays">'+fmt(d.snake.plays)+'</b>판</span></div>'+
  '<div class="v64g-pad v645sn-pad">'+
   '<button type="button" data-v645sn="up" aria-label="위">▲</button>'+
   '<button type="button" data-v645sn="left" aria-label="왼쪽">◀</button>'+
   '<button type="button" data-v645sn="down" aria-label="아래">▼</button>'+
   '<button type="button" data-v645sn="right" aria-label="오른쪽">▶</button>'+
  '</div>'+
  '<div class="v64g-btns"><button type="button" class="pri" id="v645SnStart">🐍 시작!</button>'+
   '<button type="button" id="v645SnStop">⏸ 정지</button></div>'+
  '<p class="v64g-msg" id="v645SnMsg">«🐍 시작!»을 누르면 사과를 먹으러 출발해요! (게임이 끝나면 점수만큼 코인·경험치 1회 보상)</p>';
}
function sMsg(t){var m=Q('v645SnMsg');if(m)m.textContent=t;}
function sIsHidden(){
 var sec=Q('v645snake');if(!sec||sec.hidden)return true;
 var sh=Q('gdfPanelSheet');if(sh&&sh.hidden)return true;
 if(!D.body.classList.contains('gdf-sheet-open'))return true;
 if(!D.body.classList.contains('v63-ar'))return true;
 return false;
}

function findEmptyCell(){
 var tries=0,x,y;
 do{x=Math.floor(Math.random()*COLS);y=Math.floor(Math.random()*ROWS);tries++;}
 while(S.snake.some(function(s){return s.x===x&&s.y===y;})&&tries<500);
 return {x:x,y:y};
}

function drawApple(ctx,cx,cy,r){
 ctx.save();
 /* 줄기 */
 ctx.strokeStyle='#6b4226';ctx.lineWidth=2;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(cx,cy-r*0.72);ctx.quadraticCurveTo(cx+0.5,cy-r*1.12,cx+3,cy-r*1.18);ctx.stroke();
 /* 잎 */
 ctx.fillStyle='#53a653';
 ctx.beginPath();ctx.ellipse(cx+5.2,cy-r*0.98,4.4,2.3,-0.55,0,Math.PI*2);ctx.fill();
 /* 둥근 사과 몸통 */
 var g=ctx.createRadialGradient(cx-2.6,cy-2.8,1,cx,cy,r*1.2);
 g.addColorStop(0,'#ff9a86');g.addColorStop(0.52,'#e8343a');g.addColorStop(1,'#a9131c');
 ctx.fillStyle=g;
 ctx.beginPath();
 ctx.arc(cx-r*0.30,cy+0.2,r*0.78,0,Math.PI*2);
 ctx.arc(cx+r*0.30,cy+0.2,r*0.78,0,Math.PI*2);
 ctx.fill();
 /* 광택 */
 ctx.fillStyle='rgba(255,255,255,.68)';
 ctx.beginPath();ctx.ellipse(cx-3.4,cy-3.2,2.1,3.2,-0.5,0,Math.PI*2);ctx.fill();
 ctx.restore();
}

function drawSnakeGame(){
 var cv=Q('v645SnCv');if(!cv)return;
 var ctx=cv.getContext('2d');
 /* 배경 */
 ctx.fillStyle='#153322';ctx.fillRect(0,0,CW,CH);
 for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){
  if((r+c)%2===0){ctx.fillStyle='rgba(255,255,255,.032)';ctx.fillRect(c*CELL,r*CELL,CELL,CELL);}
 }
 /* 사과 */
 drawApple(ctx,S.apple.x*CELL+CELL/2,S.apple.y*CELL+CELL/2,8.6);
 /* 뱀 — 머리가 index 0 */
 for(var i=S.snake.length-1;i>=0;i--){
  var seg=S.snake[i];var x=seg.x*CELL,y=seg.y*CELL;
  var rr=i===0?9:7;
  ctx.fillStyle=i===0?'#a8ff8f':(i%2?'#62d968':'#57c95f');
  var rad=rr;
  ctx.beginPath();
  var px=x+1.5,py=y+1.5,pw=CELL-3,ph=CELL-3;
  if(ctx.roundRect){ctx.roundRect(px,py,pw,ph,Math.min(rad,8));ctx.fill();}
  else{ctx.fillRect(px,py,pw,ph);}
 }
 /* v66: 진행 방향(상·하·좌·우)에 따라 머리의 눈·입(혀)이 해당 방향으로 회전 */
 if(S.snake.length){
  var h=S.snake[0],hx=h.x*CELL+CELL/2,hy=h.y*CELL+CELL/2;
  var ang=S.dir==='up'?-Math.PI/2:S.dir==='down'?Math.PI/2:S.dir==='left'?Math.PI:0;
  W.__v66SnakeDir=S.dir;W.__v66SnakeAngle=Math.round(ang*180/Math.PI);
  ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);
  /* 눈 — 앞쪽 두 개 */
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(4.4,-3.6,2.7,0,7);ctx.arc(4.4,3.6,2.7,0,7);ctx.fill();
  ctx.fillStyle='#12351e';ctx.beginPath();ctx.arc(5.2,-3.6,1.35,0,7);ctx.arc(5.2,3.6,1.35,0,7);ctx.fill();
  /* 입 + 혀(날름) */
  ctx.strokeStyle='#12351e';ctx.lineWidth=1.5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(5.2,0);ctx.lineTo(8.6,0);ctx.stroke();
  var wig=Math.sin(Date.now()/120)*2.6;
  ctx.strokeStyle='#e8455a';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(8.6,0);ctx.lineTo(11.2,0);ctx.lineTo(13.4,-2+wig*0.2);ctx.moveTo(11.2,0);ctx.lineTo(13.4,2-wig*0.2);ctx.stroke();
  ctx.restore();
 }
 /* 게임오버 */
 if(S.gameOver){
  ctx.fillStyle='rgba(8,24,14,.72)';ctx.fillRect(0,0,CW,CH);
  ctx.textAlign='center';ctx.fillStyle='#ffe58b';ctx.font='900 27px system-ui,sans-serif';
  ctx.fillText('💥 Game Over',CW/2,CH/2-26);
  ctx.fillStyle='#fff';ctx.font='900 19px system-ui,sans-serif';
  ctx.fillText('점수: '+S.score,CW/2,CH/2+18);
  ctx.font='800 12.5px system-ui,sans-serif';ctx.fillStyle='#c9f2b8';
  ctx.fillText('«🐍 다시 시작!» 버튼으로 재도전!',CW/2,CH/2+50);
 }else if(!S.started){
  ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='900 18px system-ui,sans-serif';
  ctx.fillText('🐍 초록 뱀게임 v1',CW/2,CH/2-8);
  ctx.font='800 12.5px system-ui,sans-serif';ctx.fillStyle='#c9f2b8';
  ctx.fillText('아래 «🐍 시작!»을 눌러 출발!',CW/2,CH/2+22);
 }else if(S.paused){
  ctx.fillStyle='rgba(8,24,14,.5)';ctx.fillRect(0,0,CW,CH);
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 20px system-ui,sans-serif';
  ctx.fillText('⏸ 일시정지',CW/2,CH/2);
 }
}

function updateSnakeHud(){
 var sc=Q('v645SnScore');if(sc)sc.textContent=fmt(S.score);
 var b=Q('v645SnBest');if(b)b.textContent=fmt(store().snake.best);
 var pl=Q('v645SnPlays');if(pl)pl.textContent=fmt(store().snake.plays);
 var sb=Q('v645SnStart');if(sb)sb.textContent=(S.started&&!S.gameOver&&S.paused)?'▶ 계속':'🐍 새로 시작!';
}

function clearSnakeTimer(){
 if(S.interval){try{clearInterval(S.interval);}catch(e){}S.interval=null;}
}

function startSnake(){
 var sec=Q('v645snake');if(!sec)return;
 clearSnakeTimer();
 S.snake=[{x:7,y:5},{x:6,y:5},{x:5,y:5}];
 S.dir='right';S.nextDir='right';S.score=0;S.gameOver=false;S.paused=false;S.paid=false;
 S.apple=findEmptyCell();
 if(S.apple.x===7&&S.apple.y===5)S.apple=findEmptyCell();
 S.started=true;S.run=true;
 var d=addPlay('snake');var pl=Q('v645SnPlays');if(pl)pl.textContent=fmt(d.snake.plays);
 sMsg('🍎 사과를 먹으면 길어져요! 벽과 자기 몸을 조심하세요.');
 drawSnakeGame();updateSnakeHud();
 S.interval=setInterval(snakeStep,120);
}

function snakeStop(silent){
 if(!S.started)return;
 clearSnakeTimer();
 S.run=false;
 if(silent){
  /* 화면 이탈·모달 닫기 — 조용히 완전 정지 */
  S.started=false;S.paused=false;
  drawSnakeGame();updateSnakeHud();
  sMsg('⏸ 화면을 나가서 멈췄어요 — «🐍 새로 시작!»을 누르면 다시 출발!');
  return;
 }
 /* ⏸ 정지 버튼 — 일시정지(이어서 하기) */
 if(S.gameOver)return;
 S.paused=true;
 drawSnakeGame();updateSnakeHud();
 sMsg('⏸ 일시정지 — «▶ 계속»을 누르면 이어서 출발!');
}
function resumeSnake(){
 var sec=Q('v645snake');if(!sec||sIsHidden())return;
 if(!S.started||S.gameOver)return;
 if(S.interval)return;
 S.paused=false;S.run=true;
 drawSnakeGame();updateSnakeHud();
 sMsg('▶ 이어서 출발!');
 S.interval=setInterval(snakeStep,120);
}

function setDir(d){
 if(!S.started||S.gameOver||S.paused)return;
 if(d===S.dir||d===S.nextDir)return;
 var opp={up:'down',down:'up',left:'right',right:'left'};
 if(d===opp[S.dir]||d===opp[S.nextDir])return;
 S.nextDir=d;
}

function snakeStep(){
 if(!S.started||S.gameOver||S.paused)return;
 if(sIsHidden()){snakeStop(true);return;}
 S.dir=S.nextDir;
 var head={x:S.snake[0].x+(S.dir==='right'?1:S.dir==='left'?-1:0),
           y:S.snake[0].y+(S.dir==='down'?1:S.dir==='up'?-1:0)};
 if(head.x<0||head.x>=COLS||head.y<0||head.y>=ROWS){endSnake();return;}
 if(S.snake.some(function(s){return s.x===head.x&&s.y===head.y;})){endSnake();return;}
 S.snake.unshift(head);
 if(head.x===S.apple.x&&head.y===S.apple.y){
  S.score++;
  S.apple=findEmptyCell();
 }else{
  S.snake.pop();
 }
 drawSnakeGame();updateSnakeHud();
}

function endSnake(){
 if(S.gameOver)return;
 S.gameOver=true;S.run=false;
 clearSnakeTimer();
 drawSnakeGame();  /* 게임오버 화면 확실히 그림 */
 var reward=300+S.score*220;
 var xpN=Math.max(4,S.score*3);
 if(!S.paid){
  S.paid=true;
  if(S.score>0){coins(reward);xp(xpN);}
  var d=addResult('snake',S.score>0?reward:0,S.score);
  var b=Q('v645SnBest');if(b)b.textContent=fmt(d.snake.best);
 }
 updateSnakeHud();
 if(S.score>0){
  sMsg('💥 게임 오버 — 점수 '+S.score+' 🍎 · 🪙 +'+fmt(reward)+' · ⭐ +'+fmt(xpN)+' (게임당 1회 보상)');
  toast('🐍 초록 뱀게임 — 점수 '+S.score+' · 🪙 +'+fmt(reward),3600);
 }else{
  sMsg('💥 게임 오버 — 점수 0 · «🐍 다시 시작!»으로 재도전!');
 }
}

/* ── 입력 ── */
function sBind(s){
 var cv=Q('v645SnCv');
 if(cv&&!cv.dataset.v645){cv.dataset.v645='1';
  cv.addEventListener('pointerdown',function(e){
   if(!e.isPrimary)return;
   var r=cv.getBoundingClientRect();
   S.swipe={id:e.pointerId,x:(e.clientX-r.left)/r.width*CW,y:(e.clientY-r.top)/r.height*CH};
   try{cv.setPointerCapture(e.pointerId);}catch(err){}
  });
  cv.addEventListener('pointermove',function(e){
   if(!S.swipe||e.pointerId!==S.swipe.id)return;
   var r=cv.getBoundingClientRect();
   var x=(e.clientX-r.left)/r.width*CW,y=(e.clientY-r.top)/r.height*CH;
   var dx=x-S.swipe.x,dy=y-S.swipe.y;
   if(Math.max(Math.abs(dx),Math.abs(dy))>=18){
    if(Math.abs(dx)>=Math.abs(dy))setDir(dx>0?'right':'left');else setDir(dy>0?'down':'up');
    S.swipe=null;
   }
  });
  function end(e){if(S.swipe&&e.pointerId===S.swipe.id)S.swipe=null;}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('contextmenu',function(e){e.preventDefault();});
 }
 if(!s.dataset.v645){
  s.dataset.v645='1';
  s.addEventListener('click',function(e){
   if(e.target.closest&&e.target.closest('#v645SnStart')){
    e.preventDefault();
    if(S.started&&!S.gameOver&&S.paused)resumeSnake();else startSnake();
    return;
   }
   if(e.target.closest&&e.target.closest('#v645SnStop')){
    e.preventDefault();
    if(S.started&&S.paused)resumeSnake();else snakeStop(false);
    return;
   }
  });
  /* 터치·마우스 버튼(pointerdown 즉시 반응) */
  s.addEventListener('pointerdown',function(e){
   var b=e.target.closest&&e.target.closest('[data-v645sn]');
   if(!b)return;
   e.preventDefault();
   if(!S.started||S.gameOver)return;
   if(S.paused)resumeSnake();
   setDir(b.dataset.v645sn);
  });
 }
 /* 키보드 화살표(+WASD) */
 if(!D.__v645SnKeys){
  D.__v645SnKeys=1;
  D.addEventListener('keydown',function(e){
   if(!S.started||S.gameOver)return;
   if(sIsHidden())return;
   var t=e.target;var tag=t&&t.tagName?String(t.tagName).toUpperCase():'';
   if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
   var k=e.key;var d=null;
   if(k==='ArrowUp'||k==='w'||k==='W')d='up';
   else if(k==='ArrowDown'||k==='s'||k==='S')d='down';
   else if(k==='ArrowLeft'||k==='a'||k==='A')d='left';
   else if(k==='ArrowRight'||k==='d'||k==='D')d='right';
   if(!d)return;
   e.preventDefault();
   if(S.paused)resumeSnake();
   setDir(d);
  },true);
 }
}

function sEnsure(){
 var s=Q('v645snake');
 if(!s){
  s=D.createElement('section');s.id='v645snake';s.className='panel';s.setAttribute('data-cat','arcade');s.hidden=true;
  s.innerHTML=snakeHtml();
  var body=Q('gdfSheetBody');if(body)body.appendChild(s);
 }
 sBind(s);
 try{updateSnakeHud();drawSnakeGame();}catch(e){}
 return s;
}
V.snakeEnsure=sEnsure;
V.snakeState=function(){return {started:S.started,run:S.run,paused:S.paused,gameOver:S.gameOver,score:S.score,
 dir:S.dir,nextDir:S.nextDir,len:S.snake.length,apple:S.apple,interval:!!S.interval,paid:S.paid,
 snake:S.snake.map(function(x){return [x.x,x.y];})};};
V.snakeStart=startSnake;V.snakeStop=snakeStop;V.snakeDir=setDir;
V.snakeDebug={feed:function(){var h=S.snake[0];S.apple={x:Math.min(COLS-1,h.x+1),y:h.y};return true;},
 placeApple:function(x,y){S.apple={x:Math.max(0,Math.min(COLS-1,x)),y:Math.max(0,Math.min(ROWS-1,y))};drawSnakeGame();return S.apple;},
 endNow:function(){if(S.started&&!S.gameOver)endSnake();return S.gameOver;}};

function watchSnake(){
 var s=Q('v645snake');if(!s||s.__v645w)return;s.__v645w=1;
 try{new MutationObserver(function(){if(S.started&&sIsHidden())snakeStop(true);}).observe(s,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 var sh=Q('gdfPanelSheet');
 if(sh&&!sh.__v645sw){sh.__v645sw=1;
  try{new MutationObserver(function(){if(S.started&&sIsHidden())snakeStop(true);}).observe(sh,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 }
 if(D.body&&!D.body.__v645sb){D.body.__v645sb=1;
  try{new MutationObserver(function(){if(S.started&&sIsHidden())snakeStop(true);}).observe(D.body,{attributes:true,attributeFilter:['class']});}catch(e){}
 }
}
function sBoot(){
 sEnsure();watchSnake();
 setTimeout(function(){sEnsure();watchSnake();},1000);
 setTimeout(function(){sEnsure();watchSnake();},2600);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',sBoot);else sBoot();
})();



/* ── ▶ game_lol.js ── */
/* ══════════════════════════════════════════════════════════════════════
   ⚔️ 초록롤 v1 (원본 v64.5 · p4)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v645_p4.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v64.5 · p4 — ⚔️ 초록롤 v1 (그린스 오락실 신작 · 초록꿈 왕국식 미니 AOS/MOBA)
   대화 #25141 스펙 그대로 독립 IIFE 모달/캔버스 모듈로 직접 구현
   · 아군 본진(아래) ↔ 적 본진(위) · 탑·미드·바텀 3개 공격로 · 타워 6개
   · 미니언 웨이브 주기 생성(양쪽 본진) · 미니언끼리·타워가 사거리 안 적 공격
   · 내 영웅 터치/드래그 이동 · 사거리 안 자동 공격 · HP/MP
   · 적 AI 영웅 1명 — 이동·자동 공격·강타 스킬·체력 낮으면 후퇴/부활
   · 하단 Q(강타) · W(회복/보호막) · R(광역 궁극기) 버튼 + 쿨타임 표시
   · 적 넥서스 파괴 → «👑 VICTORY! 넥서스 파괴!» 승리 / 아군 넥서스 파괴 → 패배
   · 승리 시 게임당 1회만 코인/XP 보상(XP 10% 상한 자동) · 재도전 버튼
   · 모달 닫기(✕ / ← 뒤로)·탭 이탈 시 루프 완전 정지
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
function addResult(k,win,coin){var d=store();if(win)d[k].wins=(Number(d[k].wins)||0)+1;if(coin)d[k].coin=(Number(d[k].coin)||0)+Math.round(coin);saveStore(d);return d;}

var CW=360,CH=560;
var LANES=[
 {id:'top',path:[[180,512],[52,470],[52,90],[180,48]],towers:[[52,372],[52,178]]},
 {id:'mid',path:[[180,512],[180,48]],towers:[[180,386],[180,176]]},
 {id:'bot',path:[[180,512],[308,470],[308,90],[180,48]],towers:[[308,372],[308,178]]}
];
var L={run:0,raf:0,last:0,over:0,paid:false,time:0,waveT:0,waveN:0,kills:0,
 hero:null,ehero:null,nexus:[],towers:[],minions:[],effects:[],
 blueDef:[],redDef:[],blueAll:[],redAll:[],
 cds:{q:0,w:0,r:0},joy:{active:false,id:null,x:0,y:0,dx:0,dy:0},keys:{},uiT:0};

function mmss(s){s=Math.max(0,Math.floor(s));var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x;}

function lolHtml(){
 var d=store();
 return '<h2>⚔️ 초록롤 v1 <span class="v64vb">v1</span></h2>'+
  '<p class="muted" style="font-size:11.5px;line-height:1.55">아군 본진(<b>아래</b>) ↔ 적 본진(<b>위</b>) · <b>탑·미드·바텀 3개 공격로</b>! '+
  '<b>화면을 터치·드래그</b>해 영웅을 움직이고, 사거리 안의 적은 자동 공격해요. 아래 <b>Q 강타 · W 회복/보호막 · R 광역 궁극기</b> 버튼으로 싸우고 '+
  '<b>적 넥서스</b>를 부수면 승리! (PC 에선 화살표 이동 + Q/W/R 키도 돼요)</p>'+
  '<div class="v645g" id="v645LolWrap">'+
   '<canvas id="v645LolCv" width="'+CW+'" height="'+CH+'" aria-label="초록롤 게임 화면"></canvas>'+
   '<div class="v645g-ov" id="v645LolOv"><div class="v645g-panel" id="v645LolPanel">'+
    '<h3>⚔️ 초록롤 v1</h3><p>아군 본진은 아래, 적 본진은 위!</p>'+
    '<p>탑·미드·바텀 미니언과 타워가 알아서 싸워요.</p>'+
    '<p>드래그 이동 · 사거리 안 자동 공격 · <b>Q W R</b> 스킬!</p>'+
    '<button type="button" class="pri" id="v645LolStart">⚔️ 전투 시작!</button></div></div>'+
  '</div>'+
  '<div class="v64g-hud">'+
   '<span class="chip">❤️ HP <b id="v645LolHp">320/320</b></span>'+
   '<span class="chip">💧 MP <b id="v645LolMp">100</b></span>'+
   '<span class="chip hot">🏰 적 넥서스 <b id="v645LolNex">700</b></span>'+
   '<span class="chip">💥 킬 <b id="v645LolKills">0</b></span>'+
   '<span class="chip">👑 승리 <b id="v645LolWins">'+fmt(d.lol.wins)+'</b></span></div>'+
  '<div class="v645lol-sk" id="v645LolSkills">'+
   '<button type="button" data-v645lol="q"><b>Q 강타</b><span>단일 강피해</span><i id="v645LolCq"></i></button>'+
   '<button type="button" data-v645lol="w"><b>W 회복</b><span>회복+보호막</span><i id="v645LolCw"></i></button>'+
   '<button type="button" data-v645lol="r"><b>R 궁극기</b><span>광역 피해</span><i id="v645LolCr"></i></button>'+
  '</div>'+
  '<p class="v64g-msg" id="v645LolMsg">«⚔️ 전투 시작!»을 누르면 미니언 웨이브가 출발해요. (적 넥서스를 부수면 게임당 1회 보상!)</p>';
}
function lmsg(t){var m=Q('v645LolMsg');if(m)m.textContent=t;L._msg=t||'';}
function lIsHidden(){
 var sec=Q('v645lol');if(!sec||sec.hidden)return true;
 var sh=Q('gdfPanelSheet');if(sh&&sh.hidden)return true;
 if(!D.body.classList.contains('gdf-sheet-open'))return true;
 if(!D.body.classList.contains('v63-ar'))return true;
 return false;
}
function overlay(on,html){
 var ov=Q('v645LolOv');if(!ov)return;
 if(html){var pn=Q('v645LolPanel');if(pn)pn.innerHTML=html;}
 ov.hidden=!on;
}

/* ── 전투 초기화(재도전 시 전투 상태만 새로) ── */
function initBattle(){
 L.nexus=[
  {team:0,isNexus:1,x:180,y:508,hp:700,maxHp:700,r:26,range:80,dmg:26,atkCd:0,aspd:1.3,alive:true},
  {team:1,isNexus:1,x:180,y:52,hp:700,maxHp:700,r:26,range:80,dmg:26,atkCd:0,aspd:1.3,alive:true}
 ];
 L.towers=[];
 for(var i=0;i<LANES.length;i++){
  var ln=LANES[i];
  for(var k=0;k<2;k++){
   var p=ln.towers[k];
   L.towers.push({team:k,isTower:1,lane:ln.id,x:p[0],y:p[1],hp:420,maxHp:420,r:15,range:70,dmg:24,atkCd:0,aspd:1.4,alive:true});
  }
 }
 L.hero={team:0,isHero:1,name:'나',x:180,y:466,hp:320,maxHp:320,mp:100,maxMp:100,atk:17,range:62,aspd:0.62,atkCd:0,
  speed:88,shield:0,shieldT:0,dead:false,resp:0,combatT:0,spawnX:180,spawnY:466};
 L.ehero={team:1,isHero:1,name:'적',x:180,y:92,hp:340,maxHp:340,mp:80,maxMp:80,atk:12,range:58,aspd:0.78,atkCd:0,
  speed:63,shield:0,shieldT:0,dead:false,resp:0,combatT:0,skillCd:5,retreat:false,spawnX:180,spawnY:92};
 L.minions=[];L.effects=[];
 L.time=0;L.waveT=1.2;L.waveN=0;L.kills=0;
 L.cds={q:0,w:0,r:0};
 L.joy.active=false;L.joy.id=null;L.joy.dx=0;L.joy.dy=0;L.keys={};L.uiT=0;
 L.blueDef=[];L.redDef=[];L.blueAll=[];L.redAll=[];
}

function spawnMinion(team,ln,i){
 var path=ln.path;
 var p0=team===0?path[0]:path[path.length-1];
 var p1=team===0?path[1]:path[path.length-2];
 var dx=p1[0]-p0[0],dy=p1[1]-p0[1],len=Math.hypot(dx,dy)||1;
 var off=18+i*13;
 var px=-dy/len*(i-1)*7,py=dx/len*(i-1)*7;
 L.minions.push({team:team,isMinion:1,lane:ln.id,laneRef:ln,wp:team===0?1:path.length-2,
  x:p0[0]+dx/len*off+px,y:p0[1]+dy/len*off+py,
  hp:46,maxHp:46,dmg:6,range:26,aspd:1.0,atkCd:0,speed:27,alive:true,r:6});
}
function spawnWave(){
 L.waveN++;
 for(var i=0;i<LANES.length;i++){
  for(var k=0;k<3;k++){spawnMinion(0,LANES[i],k);spawnMinion(1,LANES[i],k);}
 }
 lmsg('🌊 미니언 웨이브 '+L.waveN+' 출발! 탑·미드·바텀에서 서로 싸워요.');
}

function buildLists(){
 var bd=[],rd=[],ba=[],ra=[];
 if(L.hero&&!L.hero.dead&&L.hero.hp>0)bd.push(L.hero);
 if(L.ehero&&!L.ehero.dead&&L.ehero.hp>0)rd.push(L.ehero);
 for(var i=0;i<L.minions.length;i++){
  var m=L.minions[i];if(!m.alive)continue;
  if(m.team===0)bd.push(m);else rd.push(m);
 }
 ba=bd.slice();ra=rd.slice();
 for(i=0;i<L.towers.length;i++){var t=L.towers[i];if(!t.alive)continue;if(t.team===0)ba.push(t);else ra.push(t);}
 if(L.nexus[0].alive)ba.push(L.nexus[0]);
 if(L.nexus[1].alive)ra.push(L.nexus[1]);
 L.blueDef=bd;L.redDef=rd;L.blueAll=ba;L.redAll=ra;
}
function alive(u){return !!u&&u.hp>0&&!u.dead&&u.alive!==false;}
function nearestTo(x,y,arr,range){
 var best=null,bd=Infinity;
 for(var i=0;i<arr.length;i++){
  var u=arr[i];if(!alive(u))continue;
  var d=Math.hypot(u.x-x,u.y-y);
  if(d<=range&&d<bd){bd=d;best=u;}
 }
 return best;
}
function addEffect(x,y,kind,text){
 L.effects.push({x:x,y:y,t:0,life:kind==='r'?0.65:kind==='death'?0.7:0.45,kind:kind||'hit',text:text||''});
 if(L.effects.length>40)L.effects.shift();
}
function dmg(target,amount,team,src){
 if(!target||target.hp<=0)return;
 if(target.alive===false||target.dead)return;
 amount=Math.max(0,Number(amount)||0);
 if(target.shield>0){
  var s=Math.min(target.shield,amount);target.shield-=s;amount-=s;
  if(target.shield<=0){target.shield=0;target.shieldT=0;}
 }
 if(amount<=0)return;
 target.hp-=amount;
 if(target.isHero)target.combatT=3;
 if(target.hp>0)return;
 target.hp=0;
 if(target.isHero){
  target.dead=true;target.resp=4.5;
  addEffect(target.x,target.y,'death');
  if(target===L.ehero&&team===0){L.kills++;/* 적 영웅 처치 */}
  if(target===L.hero)lmsg('💀 쓰러졌어요! 4.5초 뒤 아군 본진에서 부활해요.');
  else lmsg('🎉 적 영웅 처치! 💥 킬 +1');
 }else if(target.isMinion){
  target.alive=false;
 }else if(target.isTower){
  target.alive=false;addEffect(target.x,target.y,'boom');
  lmsg((target.team===1?'🏰 적 타워 파괴! 공격로가 열려요!':'⚠️ 아군 타워가 무너졌어요!'));
 }else if(target.isNexus){
  target.alive=false;addEffect(target.x,target.y,'boom');
  endBattle(team===0);
 }
}
function moveToward(u,tx,ty,spd,dt){
 var dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);
 if(d<0.001)return;
 var step=Math.min(d,spd*dt);
 u.x+=dx/d*step;u.y+=dy/d*step;
}

function updateMinions(dt){
 for(var i=0;i<L.minions.length;i++){
  var m=L.minions[i];if(!m.alive)continue;
  m.atkCd=Math.max(0,m.atkCd-dt);
  var foes=m.team===0?L.redAll:L.blueAll;
  var t=nearestTo(m.x,m.y,foes,m.range);
  if(t){
   if(m.atkCd<=0){dmg(t,m.dmg,m.team,m);m.atkCd=m.aspd;addEffect(t.x,t.y,'hit');}
   continue;
  }
  var path=m.laneRef.path;
  var wp=path[m.wp];
  var dx=wp[0]-m.x,dy=wp[1]-m.y,d=Math.hypot(dx,dy);
  if(d<5){
   if(m.team===0){if(m.wp<path.length-1)m.wp++;}
   else{if(m.wp>0)m.wp--;}
   continue;
  }
  var step=Math.min(d,m.speed*dt);
  m.x+=dx/d*step;m.y+=dy/d*step;
 }
}

function updateHero(h,dt,isAI){
 if(h.dead){
  h.resp-=dt;
  if(h.resp<=0){
   h.dead=false;h.hp=h.maxHp;h.mp=h.maxMp;h.shield=0;h.shieldT=0;h.atkCd=0;h.combatT=0;
   h.x=h.spawnX;h.y=h.spawnY;
   if(h===L.hero)lmsg('✨ 부활! 다시 싸워요!');
   else lmsg('👿 적 영웅이 부활했어요!');
  }
  return;
 }
 h.combatT=Math.max(0,h.combatT-dt);
 if(h.shieldT>0){h.shieldT-=dt;if(h.shieldT<=0){h.shieldT=0;h.shield=0;}}
 h.mp=Math.min(h.maxMp,h.mp+(isAI?4:6)*dt);
 if(h.combatT<=0)h.hp=Math.min(h.maxHp,h.hp+(isAI?2:3)*dt);
 h.atkCd=Math.max(0,h.atkCd-dt);
 var foes=h.team===0?L.redAll:L.blueAll;

 if(!isAI){
  var dx=L.joy.dx,dy=L.joy.dy;
  if(L.keys.up)dy-=1;if(L.keys.down)dy+=1;if(L.keys.left)dx-=1;if(L.keys.right)dx+=1;
  var len=Math.hypot(dx,dy);
  if(len>1){dx/=len;dy/=len;}
  if(len>0.01){
   h.x+=dx*h.speed*dt;h.y+=dy*h.speed*dt;
   h.x=Math.max(16,Math.min(CW-16,h.x));h.y=Math.max(26,Math.min(CH-26,h.y));
  }
  if(h.atkCd<=0){
   var t=nearestTo(h.x,h.y,foes,h.range);
   if(t){dmg(t,h.atk,0,h);h.atkCd=h.aspd;addEffect(t.x,t.y,'hit');}
  }
  return;
 }

 /* 적 AI 영웅 */
 if(!h.retreat&&h.hp<h.maxHp*0.28)h.retreat=true;
 if(h.retreat&&h.hp>h.maxHp*0.62)h.retreat=false;
 var t2=nearestTo(h.x,h.y,foes,h.range+4);
 if(t2){
  if(h.atkCd<=0){dmg(t2,h.atk,1,h);h.atkCd=h.aspd;addEffect(t2.x,t2.y,'hit');}
 }else{
  if(h.retreat)moveToward(h,180,64,h.speed*1.25,dt);
  else moveToward(h,180,470,h.speed,dt);
 }
 if(h.retreat&&Math.hypot(h.x-180,h.y-62)<72)h.hp=Math.min(h.maxHp,h.hp+50*dt);
 h.skillCd=Math.max(0,(h.skillCd||0)-dt);
 if(h.skillCd<=0&&!h.retreat){
  var t3=nearestTo(h.x,h.y,foes,58);
  if(t3){dmg(t3,38,1,h);h.skillCd=5.5;addEffect(t3.x,t3.y,'q');}
 }
}

function updateStructure(s,dt,foes){
 if(!s.alive)return;
 s.atkCd=Math.max(0,s.atkCd-dt);
 if(s.atkCd<=0){
  var t=nearestTo(s.x,s.y,foes,s.range);
  if(t){dmg(t,s.dmg,s.team,s);s.atkCd=s.aspd;addEffect(t.x,t.y,'hit');}
 }
}

function updateBattle(dt){
 L.time+=dt;
 if(L.time>900)return; /* 안전 상한 */
 /* 웨이브 */
 L.waveT-=dt;
 if(L.waveT<=0){L.waveT=7;spawnWave();}
 /* 스킬 쿨타임 */
 L.cds.q=Math.max(0,L.cds.q-dt);L.cds.w=Math.max(0,L.cds.w-dt);L.cds.r=Math.max(0,L.cds.r-dt);

 buildLists();
 updateMinions(dt);
 if(!L.run)return;
 buildLists();
 updateHero(L.hero,dt,false);
 if(!L.run)return;
 updateHero(L.ehero,dt,true);
 if(!L.run)return;
 buildLists();
 for(var i=0;i<L.towers.length;i++)if(L.towers[i].alive)updateStructure(L.towers[i],dt,L.towers[i].team===0?L.redDef:L.blueDef);
 if(!L.run)return;
 if(L.nexus[0].alive)updateStructure(L.nexus[0],dt,L.redDef);
 if(!L.run)return;
 if(L.nexus[1].alive)updateStructure(L.nexus[1],dt,L.blueDef);
 if(!L.run)return;
 /* 죽은 미니언 정리 */
 if(L.minions.length>90){L.minions=L.minions.filter(function(m){return m.alive;});}
 else if(L.minions.length&&Math.random()<0.05){L.minions=L.minions.filter(function(m){return m.alive;});}
 /* 이펙트 */
 for(i=0;i<L.effects.length;i++)L.effects[i].t+=dt;
 L.effects=L.effects.filter(function(e){return e.t<e.life;});
}

/* ── 스킬 ── */
function castSkill(k){
 if(!L.run||L.over)return;
 var h=L.hero;if(!h)return;
 if(h.dead){lmsg('💀 부활을 기다리는 중이에요…');return;}
 if(k==='q'){
  if(L.cds.q>0){lmsg('⏳ Q 강타 쿨타임 '+L.cds.q.toFixed(1)+'초');return;}
  if(h.mp<25){lmsg('💧 마나가 부족해요 (Q 강타 25 필요)');return;}
  buildLists();
  var t=nearestTo(h.x,h.y,L.redAll,88);
  if(!t){lmsg('🎯 Q 강타 — 88px 안에 적이 없어요');return;}
  h.mp-=25;L.cds.q=5;
  dmg(t,72,0,h);addEffect(t.x,t.y,'q');
  lmsg('⚡ Q 강타! '+(t.isHero?'적 영웅':t.isTower?'적 타워':t.isNexus?'적 넥서스':'적 미니언')+'에게 72 피해!');
 }else if(k==='w'){
  if(L.cds.w>0){lmsg('⏳ W 회복·보호막 쿨타임 '+L.cds.w.toFixed(1)+'초');return;}
  if(h.mp<30){lmsg('💧 마나가 부족해요 (W 회복 30 필요)');return;}
  h.mp-=30;L.cds.w=9;
  var heal=Math.min(90,h.maxHp-h.hp);h.hp+=heal;h.shield=60;h.shieldT=4;
  addEffect(h.x,h.y,'heal');
  lmsg('💚 W 회복·보호막! 체력 +'+Math.round(heal)+' · 보호막 60 (4초)');
 }else if(k==='r'){
  if(L.cds.r>0){lmsg('⏳ R 광역 궁극기 쿨타임 '+L.cds.r.toFixed(1)+'초');return;}
  if(h.mp<50){lmsg('💧 마나가 부족해요 (R 궁극기 50 필요)');return;}
  buildLists();
  var hit=0;
  var arr=L.redAll.slice();
  if(!hit&&arr.length===0){lmsg('🌀 R 광역 궁극기 — 주변에 적이 없어요');return;}
  arr.forEach(function(u){
   if(!alive(u))return;
   if(Math.hypot(u.x-h.x,u.y-h.y)<=96){dmg(u,88,0,h);hit++;}
  });
  if(!hit){lmsg('🌀 R 광역 궁극기 — 96px 안에 적이 없어요');return;}
  if(!L.run)return;
  h.mp-=50;L.cds.r=20;addEffect(h.x,h.y,'r');
  lmsg('🌀 R 광역 궁극기! 주변 적 '+hit+'명에게 88 피해!');
 }
}
V.lolCast=castSkill;

/* ── 그리기 ── */
function drawBar(g,x,y,w,h,ratio,col,bg){
 g.fillStyle=bg||'#00000066';g.fillRect(x,y,w,h);
 g.fillStyle=col;g.fillRect(x,y,Math.max(0,Math.min(1,ratio))*w,h);
}
function drawBattle(){
 var cv=Q('v645LolCv');if(!cv)return;
 var g=cv.getContext('2d');
 g.setTransform(1,0,0,1,0,0);
 /* 들판 */
 g.fillStyle='#dff0d8';g.fillRect(0,0,CW,CH);
 for(var i=0;i<70;i++){
  var x=(i*73+((i*31)%19))%CW,y=(i*109+((i*17)%29))%CH;
  g.fillStyle=i%2?'rgba(96,160,96,.13)':'rgba(60,130,70,.10)';
  g.beginPath();g.arc(x,y,3+(i%3),0,Math.PI*2);g.fill();
 }
 /* 공격로 */
 for(var li=0;li<LANES.length;li++){
  var path=LANES[li].path;
  g.lineJoin='round';g.lineCap='round';
  g.strokeStyle='#c3dfa6';g.lineWidth=26;
  g.beginPath();g.moveTo(path[0][0],path[0][1]);
  for(i=1;i<path.length;i++)g.lineTo(path[i][0],path[i][1]);
  g.stroke();
  g.strokeStyle='#e2f2c9';g.lineWidth=17;
  g.beginPath();g.moveTo(path[0][0],path[0][1]);
  for(i=1;i<path.length;i++)g.lineTo(path[i][0],path[i][1]);
  g.stroke();
 }
 /* 본진 바닥 */
 g.fillStyle='rgba(70,130,220,.16)';g.beginPath();g.arc(180,512,52,0,Math.PI*2);g.fill();
 g.fillStyle='rgba(220,70,70,.16)';g.beginPath();g.arc(180,48,52,0,Math.PI*2);g.fill();

 /* 구조물 */
 function drawStructure(s){
  if(!s.alive)return;
  var col=s.team===0?'#2f6fd0':'#d64545';
  var light=s.team===0?'#dbeaff':'#ffe0e0';
  if(s.isNexus){
   g.fillStyle=light;g.beginPath();g.arc(s.x,s.y,s.r,0,Math.PI*2);g.fill();
   g.strokeStyle=col;g.lineWidth=4;g.stroke();
   g.textAlign='center';g.textBaseline='middle';g.font='20px sans-serif';
   g.fillText(s.team===0?'🏰':'👑',s.x,s.y+1);
   drawBar(g,s.x-26,s.y-s.r-10,52,5,s.hp/s.maxHp,s.team===0?'#3b82f6':'#ef4444');
  }else{
   g.fillStyle=light;g.beginPath();g.arc(s.x,s.y,s.r,0,Math.PI*2);g.fill();
   g.strokeStyle=col;g.lineWidth=2.5;g.stroke();
   g.textAlign='center';g.textBaseline='middle';g.font='15px sans-serif';
   g.fillText('🗼',s.x,s.y+0.5);
   drawBar(g,s.x-16,s.y-s.r-8,32,4,s.hp/s.maxHp,s.team===0?'#3b82f6':'#ef4444');
  }
 }
 for(i=0;i<L.towers.length;i++)drawStructure(L.towers[i]);
 for(i=0;i<L.nexus.length;i++)drawStructure(L.nexus[i]);

 /* 미니언 */
 for(i=0;i<L.minions.length;i++){
  var m=L.minions[i];if(!m.alive)continue;
  g.fillStyle=m.team===0?'#3b82f6':'#ef4444';
  g.beginPath();g.arc(m.x,m.y,m.r,0,Math.PI*2);g.fill();
  g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();
  drawBar(g,m.x-6,m.y-m.r-5,12,2.5,m.hp/m.maxHp,m.team===0?'#93c5fd':'#fca5a5');
 }
 /* 영웅 */
 function drawHero(h,label,me){
  if(!h||h.dead)return;
  if(h.shield>0){
   g.strokeStyle='rgba(90,200,255,.9)';g.lineWidth=2.5;
   g.beginPath();g.arc(h.x,h.y,16,0,Math.PI*2);g.stroke();
  }
  g.fillStyle=h.team===0?'#1f6fd0':'#d93b3b';
  g.beginPath();g.arc(h.x,h.y,11,0,Math.PI*2);g.fill();
  g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke();
  g.fillStyle='#08240f';
  g.beginPath();g.arc(h.x-3.5,h.y-2,1.6,0,7);g.arc(h.x+3.5,h.y-2,1.6,0,7);g.fill();
  g.textAlign='center';g.textBaseline='alphabetic';
  g.font='900 10px system-ui,sans-serif';g.fillStyle='#173a20';
  g.fillText(label,h.x,h.y+24);
  drawBar(g,h.x-15,h.y-21,30,5,h.hp/h.maxHp,h.team===0?'#22c55e':'#f87171');
  if(h.shield>0)drawBar(g,h.x-15,h.y-21-5,30,2.5,Math.min(1,h.shield/60),'#38bdf8');
 }
 drawHero(L.hero,'나',true);drawHero(L.ehero,'적',false);

 /* 이펙트 */
 for(i=0;i<L.effects.length;i++){
  var e=L.effects[i],pr=e.t/e.life;
  if(e.kind==='hit'){
   g.strokeStyle='rgba(255,255,255,'+(1-pr)+')';g.lineWidth=2;
   g.beginPath();g.arc(e.x,e.y,4+pr*10,0,Math.PI*2);g.stroke();
  }else if(e.kind==='q'){
   g.strokeStyle='rgba(255,180,40,'+(1-pr)+')';g.lineWidth=4;
   g.beginPath();g.arc(e.x,e.y,8+pr*26,0,Math.PI*2);g.stroke();
  }else if(e.kind==='r'){
   g.strokeStyle='rgba(140,90,255,'+(1-pr)+')';g.lineWidth=5;
   g.beginPath();g.arc(e.x,e.y,20+pr*80,0,Math.PI*2);g.stroke();
   g.fillStyle='rgba(140,90,255,'+(0.22*(1-pr))+')';g.beginPath();g.arc(e.x,e.y,20+pr*80,0,Math.PI*2);g.fill();
  }else if(e.kind==='heal'){
   g.strokeStyle='rgba(60,210,120,'+(1-pr)+')';g.lineWidth=4;
   g.beginPath();g.arc(e.x,e.y,10+pr*26,0,Math.PI*2);g.stroke();
  }else if(e.kind==='death'||e.kind==='boom'){
   g.fillStyle='rgba(255,120,60,'+(0.6*(1-pr))+')';g.beginPath();g.arc(e.x,e.y,8+pr*24,0,Math.PI*2);g.fill();
  }
 }
 /* 조이스틱 표시 */
 if(L.joy.active){
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(L.joy.x,L.joy.y,32,0,Math.PI*2);g.fill();
  g.fillStyle='rgba(60,120,60,.65)';g.beginPath();g.arc(L.joy.x+L.joy.dx*24,L.joy.y+L.joy.dy*24,12,0,Math.PI*2);g.fill();
 }
 /* 체력·마나 HUD(캔버스 왼쪽 위) */
 var h=L.hero;
 if(h){
  g.fillStyle='rgba(255,255,255,.82)';g.fillRect(6,6,134,32);
  g.strokeStyle='#b9d6b0';g.lineWidth=1.5;g.strokeRect(6,6,134,32);
  drawBar(g,11,11,124,9,Math.max(0,h.hp)/h.maxHp,'#22c55e');
  drawBar(g,11,24,124,7,Math.max(0,h.mp)/h.maxMp,'#3b82f6');
  g.fillStyle='#173a20';g.font='900 9px system-ui,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';
  g.fillText('❤️ '+Math.max(0,Math.ceil(h.hp))+'/'+h.maxHp+'  💧 '+Math.floor(h.mp)+'/'+h.maxMp,11,44);
 }
 if(L.hero&&L.hero.dead&&L.run){
  g.fillStyle='rgba(10,25,15,.55)';g.fillRect(0,CH/2-30,CW,60);
  g.fillStyle='#fff';g.font='900 16px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText('💀 부활까지 '+Math.max(0,L.hero.resp).toFixed(1)+'초',CW/2,CH/2);
 }
 g.textAlign='left';g.textBaseline='alphabetic';
}

/* ── HUD DOM 갱신 ── */
function updateLolDom(){
 var h=L.hero,en=L.nexus[1];
 if(h){
  var hp=Q('v645LolHp');if(hp)hp.textContent=Math.max(0,Math.ceil(h.hp))+'/'+h.maxHp;
  var mp=Q('v645LolMp');if(mp)mp.textContent=String(Math.floor(h.mp));
 }
 if(en){var nx=Q('v645LolNex');if(nx)nx.textContent=String(Math.max(0,Math.ceil(en.hp)));}
 var kl=Q('v645LolKills');if(kl)kl.textContent=String(L.kills);
 var map={q:'v645LolCq',w:'v645LolCw',r:'v645LolCr'};
 ['q','w','r'].forEach(function(k){
  var el=Q(map[k]);if(!el)return;
  var cd=L.cds[k]||0;
  el.textContent=cd>0?cd.toFixed(1)+'s':'준비!';
  var btn=el.parentNode?el.closest('button'):null;
  if(btn)btn.classList.toggle('cd',cd>0);
 });
 var wl=Q('v645LolWins');if(wl)wl.textContent=fmt(store().lol.wins);
}

/* ── 시작·정지·승패 ── */
function startBattle(){
 if(L.run)return;
 var sec=Q('v645lol');if(!sec)return;
 L.paid=false;L.over=0;L.last=0;
 initBattle();
 L.run=1;
 overlay(false);
 var d=addPlay('lol');
 lmsg('⚔️ 전투 시작! 미니언 웨이브가 곧 출발해요. 적 넥서스를 부수세요!');
 updateLolDom();
 L.raf=requestAnimationFrame(lolLoop);
}
function lolHalt(){
 if(!L.run)return;
 L.run=0;
 try{cancelAnimationFrame(L.raf);}catch(e){}
 L.joy.active=false;L.joy.id=null;L.joy.dx=0;L.joy.dy=0;L.keys={};
 overlay(true,'<h3>⚔️ 초록롤 v1</h3><p>전투가 멈췄어요.</p><p>다시 «전투 시작!»으로 출전해요.</p>'+
  '<button type="button" class="pri" id="v645LolStart">⚔️ 전투 시작!</button>');
}
function endBattle(win){
 if(!L.run)return;
 L.run=0;L.over=1;
 try{cancelAnimationFrame(L.raf);}catch(e){}
 L.joy.active=false;L.joy.id=null;L.joy.dx=0;L.joy.dy=0;L.keys={};
 var html='',msg='';
 if(win){
  var reward=22000+L.kills*1500,xpN=40+L.kills*5,got='';
  if(!L.paid){L.paid=true;coins(reward);xp(xpN);got='<p class="win">🪙 +'+fmt(reward)+' · ⭐ 경험치 +'+fmt(xpN)+'</p>';}
  addResult('lol',true,reward);
  html='<h3>👑 VICTORY! 넥서스 파괴!</h3>'+
   '<p class="win">적 넥서스를 부쉈어요! 🏆</p>'+
   '<p>처치 '+L.kills+' · 전투 시간 '+mmss(L.time)+'</p>'+got+
   '<button type="button" class="pri" id="v645LolRestart">⚔️ 재도전</button>';
  msg='🏆 초록롤 승리! '+L.kills+'킬 · 🪙 +'+fmt(reward)+' · ⭐ +'+fmt(xpN)+' (게임당 1회 보상)';
  toast('👑 VICTORY! 넥서스 파괴! 🪙 +'+fmt(reward),4200);
 }else{
  addResult('lol',false,0);
  html='<h3>💥 DEFEAT…</h3><p>아군 본진 넥서스가 함락됐어요.</p>'+
   '<p>처치 '+L.kills+' · 전투 시간 '+mmss(L.time)+'</p>'+
   '<button type="button" class="pri" id="v645LolRestart">⚔️ 재도전</button>';
  msg='💥 아쉽게 패배 — 처치 '+L.kills+' · «⚔️ 재도전»으로 다시 도전!';
 }
 overlay(true,html);
 lmsg(msg);
 updateLolDom();
}

function lolLoop(ts){
 if(!L.run)return;
 if(lIsHidden()){lolHalt();return;}
 if(!L.last)L.last=ts;
 var dt=Math.min(0.05,Math.max(0,(ts-L.last)/1000));L.last=ts;
 updateBattle(dt);
 if(!L.run)return;
 drawBattle();
 L.uiT+=dt;
 if(L.uiT>=0.1){L.uiT=0;updateLolDom();}
 L.raf=requestAnimationFrame(lolLoop);
}

/* ── 입력 ── */
function lCvPt(e){
 var cv=Q('v645LolCv');var r=cv.getBoundingClientRect();
 return {x:(e.clientX-r.left)/r.width*CW,y:(e.clientY-r.top)/r.height*CH};
}
function resetJoy(){L.joy.active=false;L.joy.id=null;L.joy.dx=0;L.joy.dy=0;}
function bindLol(s){
 var cv=Q('v645LolCv');
 if(cv&&!cv.dataset.v645){
  cv.dataset.v645='1';
  cv.addEventListener('pointerdown',function(e){
   if(!L.run||!e.isPrimary)return;
   var pt=lCvPt(e);
   L.joy.active=true;L.joy.id=e.pointerId;L.joy.x=pt.x;L.joy.y=pt.y;L.joy.dx=0;L.joy.dy=0;
   try{cv.setPointerCapture(e.pointerId);}catch(err){}
   e.preventDefault();
  });
  cv.addEventListener('pointermove',function(e){
   if(!L.joy.active||e.pointerId!==L.joy.id)return;
   var pt=lCvPt(e),dx=pt.x-L.joy.x,dy=pt.y-L.joy.y,len=Math.hypot(dx,dy);
   if(len<4){L.joy.dx=0;L.joy.dy=0;return;}
   var mag=Math.min(1,len/38);
   L.joy.dx=dx/len*mag;L.joy.dy=dy/len*mag;
   e.preventDefault();
  });
  function stop(e){if(e.pointerId===L.joy.id)resetJoy();}
  cv.addEventListener('pointerup',stop);cv.addEventListener('pointercancel',stop);
  cv.addEventListener('contextmenu',function(e){e.preventDefault();});
 }
 if(!s.dataset.v645){
  s.dataset.v645='1';
  s.addEventListener('click',function(e){
   if(e.target.closest&&e.target.closest('#v645LolStart')){e.preventDefault();startBattle();return;}
   if(e.target.closest&&e.target.closest('#v645LolRestart')){e.preventDefault();startBattle();return;}
   var b=e.target.closest&&e.target.closest('[data-v645lol]');
   if(b){e.preventDefault();castSkill(b.dataset.v645lol);}
  });
  s.addEventListener('pointerdown',function(e){
   var b=e.target.closest&&e.target.closest('[data-v645lol]');
   if(b)e.preventDefault();
  });
 }
 if(!D.__v645LolKeys){
  D.__v645LolKeys=1;
  D.addEventListener('keydown',function(e){
   if(!L.run||lIsHidden())return;
   var t=e.target,tag=t&&t.tagName?String(t.tagName).toUpperCase():'';
   if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
   var k=String(e.key||'').toLowerCase();
   if(k==='w'||k==='arrowup'||k==='s'||k==='arrowdown'){
    /* w 는 W 스킬? — 이동은 WASD, 스킬은 Q·E·R? 스펙은 W 스킬 버튼! 키보드는 화살표 이동 + Q/W/R 스킬은 버튼과 동일하게 유지 */
   }
   if(k==='arrowup'){L.keys.up=1;e.preventDefault();}
   else if(k==='arrowdown'){L.keys.down=1;e.preventDefault();}
   else if(k==='arrowleft'){L.keys.left=1;e.preventDefault();}
   else if(k==='arrowright'){L.keys.right=1;e.preventDefault();}
   else if(k==='q'){castSkill('q');}
   else if(k==='w'){castSkill('w');}
   else if(k==='r'){castSkill('r');}
  });
  D.addEventListener('keyup',function(e){
   var k=String(e.key||'').toLowerCase();
   if(k==='arrowup')L.keys.up=0;else if(k==='arrowdown')L.keys.down=0;
   else if(k==='arrowleft')L.keys.left=0;else if(k==='arrowright')L.keys.right=0;
  });
 }
}

function lEnsure(){
 var s=Q('v645lol');
 if(!s){
  s=D.createElement('section');s.id='v645lol';s.className='panel';s.setAttribute('data-cat','arcade');s.hidden=true;
  s.innerHTML=lolHtml();
  var body=Q('gdfSheetBody');if(body)body.appendChild(s);
 }
 bindLol(s);
 return s;
}
V.lolEnsure=lEnsure;
V.lolState=function(){
 var en=L.nexus[1],an=L.nexus[0];
 return {run:L.run,over:L.over,paid:L.paid,kills:L.kills,time:L.time,waveN:L.waveN,
  hero:L.hero?{hp:Math.round(L.hero.hp),mp:Math.round(L.hero.mp),dead:L.hero.dead,x:Math.round(L.hero.x),y:Math.round(L.hero.y),shield:L.hero.shield}:null,
  ehero:L.ehero?{hp:Math.round(L.ehero.hp),dead:L.ehero.dead,x:Math.round(L.ehero.x),y:Math.round(L.ehero.y)}:null,
  nexusEnemy:en?Math.round(en.hp):-1,nexusAlly:an?Math.round(an.hp):-1,
  towers:L.towers.filter(function(t){return t.alive;}).length,minions:L.minions.filter(function(m){return m.alive;}).length,
  cds:{q:+L.cds.q.toFixed(2),w:+L.cds.w.toFixed(2),r:+L.cds.r.toFixed(2)}};
};
V.lolStart=startBattle;V.lolStop=lolHalt;
V.lolDebug={hitEnemyNexus:function(n){buildLists();var en=L.nexus[1];if(en&&en.alive)dmg(en,Number(n)||100,0,L.hero);return V.lolState();},
 hitAllyNexus:function(n){buildLists();var an=L.nexus[0];if(an&&an.alive)dmg(an,Number(n)||100,1,L.ehero);return V.lolState();}};

function watchLol(){
 var s=Q('v645lol');if(!s||s.__v645w)return;s.__v645w=1;
 try{new MutationObserver(function(){if(L.run&&lIsHidden())lolHalt();}).observe(s,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 var sh=Q('gdfPanelSheet');
 if(sh&&!sh.__v645lw){sh.__v645lw=1;
  try{new MutationObserver(function(){if(L.run&&lIsHidden())lolHalt();}).observe(sh,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 }
 if(D.body&&!D.body.__v645lb){D.body.__v645lb=1;
  try{new MutationObserver(function(){if(L.run&&lIsHidden())lolHalt();}).observe(D.body,{attributes:true,attributeFilter:['class']});}catch(e){}
 }
}
function lBoot(){
 lEnsure();watchLol();
 setTimeout(function(){lEnsure();watchLol();},1000);
 setTimeout(function(){lEnsure();watchLol();},2600);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',lBoot);else lBoot();
})();



/* ── ▶ game_snow.js ── */
/* ══════════════════════════════════════════════════════════════════════
   🌱❄️ 몽글몽글 눈송이 대작전 v1 (원본 v66 · p2 ①)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v66_p2.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v66 · p2 — 🎮 오락실 대개편
   · 🌱❄️ 그린스 신작 «몽글몽글 눈송이 대작전 v1» (1단계 코코아 → 2단계 겨울놀이)
   · 🟡🍒 신작 «초록팩맨 v1» (방향 따라 뻐끔뻐끔 입 + 미로 점 + 파워 알약 + 유령 4)
   · 🎮📋 전체 오락실 게임 한눈에 큰 격자 메뉴판 (전체/그린스 신작/추억 고전/보드)
   · 🐍 초록 뱀게임 v1 머리 회전 개선은 빌드에서 drawSnakeGame 픽셀 교체
   ══════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V66=W.V66||{};
function Q(id){return D.getElementById(id);}
var esc=V.esc, fmt=V.fmt, toast=V.toast;
function getJ(k,def){return V.getJ(k,def);}
function setJ(k,v){return V.setJ(k,v);}
function coinsAdd(n){return V.addCoins(n);}
function xpAdd(n){return V.xp(n);}
function autoOn(){
 try{var a=JSON.parse(W.localStorage.getItem('gdf_v63_arcade')||'null');return !!(a&&a.auto);}catch(e){return false;}
}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}

var AK='gdf_v66_games';
function gst(){
 var d=getJ(AK,{});
 ['snow','pacman'].forEach(function(k){
  if(!d[k]||typeof d[k]!=='object')d[k]={plays:0,wins:0,best:0,coin:0};
  d[k].plays=Number(d[k].plays)||0;d[k].wins=Number(d[k].wins)||0;d[k].best=Number(d[k].best)||0;d[k].coin=Number(d[k].coin)||0;
 });
 if(!d.cocoa||typeof d.cocoa!=='object')d.cocoa={day:'',n:0,total:0};
 return d;
}
function gsave(d){setJ(AK,d);}

/* ═════════════ 탭 등록 도우미 ═════════════ */
function addArcadeTab(id,name){
 try{
  if(typeof GDF_CATEGORIES!=='undefined'){
   var c=GDF_CATEGORIES.filter(function(x){return x.id==='arcade';})[0];
   if(c&&c.tabs.indexOf(id)<0)c.tabs.push(id);
  }
  if(typeof GDF_ALL_TABS!=='undefined'&&GDF_ALL_TABS.indexOf(id)<0)GDF_ALL_TABS.push(id);
  if(typeof GDF_TUTORIAL_TABS!=='undefined'&&GDF_TUTORIAL_TABS.indexOf(id)<0)GDF_TUTORIAL_TABS.push(id);
  if(typeof GDF_MG_UNLOCK!=='undefined'&&GDF_MG_UNLOCK[id]===undefined)GDF_MG_UNLOCK[id]=1;
  if(typeof GDF_MG_NAMES!=='undefined')GDF_MG_NAMES[id]=name;
  if(typeof GDF_MG_ALIAS!=='undefined')GDF_MG_ALIAS[id]=id;
  var sb=Q('subTabs');
  if(sb&&!sb.querySelector('button[data-tab="'+id+'"]')){
   var b=D.createElement('button');b.type='button';b.hidden=true;b.dataset.tab=id;b.dataset.cat='arcade';b.dataset.name=name;
   b.setAttribute('aria-pressed','false');b.textContent=name;sb.appendChild(b);
   b.addEventListener('click',function(){gdfShowTab(id,'arcade');});
  }
 }catch(e){}
}
function secEnsure(id,html){
 var s=Q(id);
 if(!s){
  s=D.createElement('section');s.id=id;s.className='panel';s.setAttribute('data-cat','arcade');s.hidden=true;
  s.innerHTML=html;
  var body=Q('gdfSheetBody');
  if(body)body.appendChild(s);else D.body.appendChild(s);
 }
 return s;
}

/* ═════════════════════════════════════════════════════════════
   1) 🌱❄️ 몽글몽글 눈송이 대작전 v1
   ═════════════════════════════════════════════════════════════ */
var SNW=360,SNH=420;
var SN={started:false,run:false,gameOver:false,paid:false,score:0,lives:3,cocoa:0,time:0,
 interval:null,playerX:180,flakes:[],icicles:[],keys:{left:false,right:false},lastSpawn:0,auto:false,tickN:0};
V.snowAuto=function(){return autoOn();};
function snowHtml(){
 var g=gst();
 return '<h2>🌱❄️ 몽글몽글 눈송이 대작전 <span class="v64vb">v1</span></h2>'+
  '<p class="muted" style="font-size:11.5px;line-height:1.55">그린스 겨울 신작! <b>1단계 ☕ 코코아 냠냠</b>으로 마음을 데우고, <b>2단계 ❄️ 몽글이와 퐁당 겨울놀이</b>에서 좌우로 움직여 눈송이를 받아 보세요. 🧊 고드름에 맞으면 ❤️ −1!</p>'+
  '<div class="v66g-stage">'+
   '<button type="button" id="v66SnowSt1" class="on" data-v66snowst="1">1단계 ☕ 코코아 냠냠<small>먼저 따뜻한 코코아 받기</small></button>'+
   '<button type="button" id="v66SnowSt2" data-v66snowst="2">2단계 ❄️ 퐁당 겨울놀이<small>눈송이 받기 · 좌우 조작</small></button>'+
  '</div>'+
  '<div class="v66cocoa" id="v66SnowCocoa">'+
   '<img src="mongle_w4.webp" alt="코코아 몽글이"><div><b>☕ 코코아 냠냠 받기</b><small>오늘 마신 코코아 <b id="v66SnowCocoaN">'+g.cocoa.total+'</b>잔 · 스테이지 2가 열려요!</small></div>'+
   '<button type="button" id="v66SnowCocoaBtn" data-v66cocoa="1">냠냠 받기</button>'+
  '</div>'+
  '<div class="v66g-wrap"><canvas id="v66SnowCv" width="'+SNW+'" height="'+SNH+'" aria-label="몽글몽글 눈송이 대작전 화면"></canvas></div>'+
  '<div class="v66g-hud"><span class="chip">❄️ 눈송이 <b id="v66SnowScore">0</b></span><span class="chip">❤️ <b id="v66SnowLives">3</b></span>'+
   '<span class="chip">🏆 최고 <b id="v66SnowBest">'+fmt(g.snow.best)+'</b></span><span class="chip">🎮 <b id="v66SnowPlays">'+fmt(g.snow.plays)+'</b>판</span></div>'+
  '<div class="v66g-pad"><button type="button" data-v66snowmove="left" aria-label="왼쪽">◀</button><button type="button" data-v66snowmove="right" aria-label="오른쪽">▶</button></div>'+
  '<div class="v66g-btns"><button type="button" class="pri" id="v66SnowStart">❄️ 시작!</button>'+
   '<button type="button" id="v66SnowStop">⏸ 정지</button>'+
   '<button type="button" id="v66SnowAutoBtn" class="'+(autoOn()?'on':'')+'">🤖 자동 진행</button></div>'+
  '<p class="v66g-msg" id="v66SnowMsg">«냠냠 받기»로 코코아를 마시고 «❄️ 시작!»을 누르면 눈송이가 내려요! (게임당 1회 · 코인·경험치 10% 상한)</p>';
}
function snowMsg(t){var m=Q('v66SnowMsg');if(m)m.textContent=t;}
function snowIsHidden(){
 var sec=Q('v66snow');if(!sec||sec.hidden)return true;
 var sh=Q('gdfPanelSheet');if(sh&&sh.hidden)return true;
 if(!D.body.classList.contains('gdf-sheet-open'))return true;
 if(!D.body.classList.contains('v63-ar'))return true;
 return false;
}
function snowHud(){
 var a=Q('v66SnowScore');if(a)a.textContent=fmt(SN.score);
 var b=Q('v66SnowLives');if(b)b.textContent=String(SN.lives);
 var c=Q('v66SnowBest');if(c)c.textContent=fmt(gst().snow.best);
 var d=Q('v66SnowPlays');if(d)d.textContent=fmt(gst().snow.plays);
 var e=Q('v66SnowCocoaN');if(e)e.textContent=fmt(gst().cocoa.total);
}
function drawMongle(ctx,x,y,dir){
 ctx.save();ctx.translate(x,y);
 /* 그림자 */
 ctx.fillStyle='rgba(8,30,20,.25)';ctx.beginPath();ctx.ellipse(0,20,20,5,0,0,7);ctx.fill();
 /* 몸통 */
 ctx.fillStyle='#d7f2c8';ctx.strokeStyle='#7fbf86';ctx.lineWidth=1.6;
 ctx.beginPath();ctx.ellipse(0,4,19,17,0,0,7);ctx.fill();ctx.stroke();
 /* 새싹 */
 ctx.strokeStyle='#4e9a52';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(0,-20);ctx.stroke();
 ctx.fillStyle='#7fd27e';ctx.beginPath();ctx.ellipse(-4,-22,5,3,-0.5,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(4,-22,5,3,0.5,0,7);ctx.fill();
 /* 산타 모자 */
 ctx.fillStyle='#e0504b';ctx.beginPath();ctx.moveTo(-16,-10);ctx.quadraticCurveTo(-2,-30,14,-16);ctx.closePath();ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(-18,-13,31,5);ctx.beginPath();ctx.arc(14,-16,4,0,7);ctx.fill();
 /* 눈·입 */
 ctx.fillStyle='#2b3a2c';ctx.beginPath();ctx.arc(-6+dir*2,0,2.2,0,7);ctx.arc(6+dir*2,0,2.2,0,7);ctx.fill();
 ctx.fillStyle='#f08b8b';ctx.beginPath();ctx.arc(-10+dir*2,6,3,0,7);ctx.arc(10+dir*2,6,3,0,7);ctx.fill();
 ctx.strokeStyle='#7a4d3a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(dir*2,4,3.5,0.15,Math.PI-0.15);ctx.stroke();
 ctx.restore();
}
function snowDraw(){
 var cv=Q('v66SnowCv');if(!cv)return;
 var ctx=cv.getContext('2d');
 var grd=ctx.createLinearGradient(0,0,0,SNH);
 grd.addColorStop(0,'#cfe9ff');grd.addColorStop(0.65,'#eef8ff');grd.addColorStop(1,'#ffffff');
 ctx.fillStyle=grd;ctx.fillRect(0,0,SNW,SNH);
 /* 눈 언덕 */
 ctx.fillStyle='#f7fcff';ctx.beginPath();ctx.moveTo(0,SNH);ctx.lineTo(0,SNH-34);
 ctx.quadraticCurveTo(90,SNH-70,180,SNH-38);ctx.quadraticCurveTo(280,SNH-76,SNW,SNH-36);ctx.lineTo(SNW,SNH);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e6f4ff';ctx.beginPath();ctx.ellipse(60,SNH-16,52,10,0,0,7);ctx.fill();
 /* 눈송이 */
 SN.flakes.forEach(function(f){
  ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.strokeStyle='#6fb4e8';ctx.lineWidth=2;ctx.lineCap='round';
  for(var i=0;i<3;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(0,7);ctx.stroke();
   ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(-2.4,-6);ctx.moveTo(0,-4);ctx.lineTo(2.4,-6);ctx.stroke();}
  ctx.restore();
 });
 /* 고드름 */
 SN.icicles.forEach(function(ic){
  ctx.save();ctx.translate(ic.x,ic.y);
  ctx.fillStyle='#9fd8f5';ctx.strokeStyle='#5aa7d6';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(-9,-12);ctx.lineTo(9,-12);ctx.lineTo(0,14);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.restore();
 });
 /* 플레이어 */
 var dir=SN.keys.left?-1:(SN.keys.right?1:0);
 drawMongle(ctx,SN.playerX,SNH-66,dir);
 if(SN.gameOver){
  ctx.fillStyle='rgba(10,35,25,.62)';ctx.fillRect(0,0,SNW,SNH);
  ctx.textAlign='center';ctx.fillStyle='#ffe58b';ctx.font='900 26px system-ui,sans-serif';
  ctx.fillText('❄️ 겨울놀이 끝!',SNW/2,SNH/2-18);
  ctx.fillStyle='#fff';ctx.font='900 18px system-ui,sans-serif';
  ctx.fillText('받은 눈송이: '+SN.score,SNW/2,SNH/2+18);
 }else if(!SN.started){
  ctx.textAlign='center';ctx.fillStyle='#3c6b8a';ctx.font='900 19px system-ui,sans-serif';
  ctx.fillText('❄️ 몽글몽글 눈송이 대작전',SNW/2,SNH/2-8);
  ctx.font='800 12.5px system-ui,sans-serif';ctx.fillStyle='#5d86a0';
  ctx.fillText('◀ ▶ 로 몽글이를 움직여 눈송이를 받아요!',SNW/2,SNH/2+22);
 }
}
function clearSnowTimer(){if(SN.interval){try{clearInterval(SN.interval);}catch(e){}SN.interval=null;}}
function snowSpawn(t){
 if(t-SN.lastSpawn>460){
  SN.lastSpawn=t;
  SN.flakes.push({x:26+Math.random()*(SNW-52),y:-12,vy:2.1+Math.random()*1.5,rot:Math.random()*6});
  if(Math.random()<0.36)SN.icicles.push({x:26+Math.random()*(SNW-52),y:-14,vy:2.6+Math.random()*1.4});
 }
}
function snowStep(){
 if(!SN.started||SN.gameOver)return;
 if(snowIsHidden()){snowStop(true);return;}
 SN.tickN++;
 var t=SN.tickN*60;
 /* 자동 진행: 가장 가까운 눈송이를 향해 이동 */
 if(autoOn()){
  var target=null,best=9999;
  SN.flakes.forEach(function(f){var d=Math.abs(f.x-SN.playerX)+f.y*0.1;if(d<best){best=d;target=f;}});
  if(target){SN.keys.left=target.x<SN.playerX-6;SN.keys.right=target.x>SN.playerX+6;}
  else{SN.keys.left=SN.keys.right=false;}
 }else if(SN.autoPilot){
  var tf=null,bd=9999;SN.flakes.forEach(function(f){var d=Math.abs(f.x-SN.playerX)+f.y*0.1;if(d<bd){bd=d;tf=f;}});
  if(tf){SN.keys.left=tf.x<SN.playerX-6;SN.keys.right=tf.x>SN.playerX+6;}
 }
 if(SN.keys.left)SN.playerX-=4.6;
 if(SN.keys.right)SN.playerX+=4.6;
 SN.playerX=Math.max(24,Math.min(SNW-24,SN.playerX));
 snowSpawn(t);
 var px=SN.playerX,py=SNH-66;
 SN.flakes.forEach(function(f){f.y+=f.vy;f.rot+=0.03;});
 SN.icicles.forEach(function(ic){ic.y+=ic.vy;});
 /* 눈송이 받기 */
 SN.flakes=SN.flakes.filter(function(f){
  if(Math.abs(f.x-px)<22&&Math.abs(f.y-py)<24){SN.score++;return false;}
  if(f.y>SNH+12){SN.lives=Math.max(0,SN.lives-1);return false;}
  return true;
 });
 SN.icicles=SN.icicles.filter(function(ic){
  if(Math.abs(ic.x-px)<18&&Math.abs(ic.y-py)<22){SN.lives=Math.max(0,SN.lives-1);return false;}
  return ic.y<SNH+20;
 });
 snowHud();
 if(SN.lives<=0)endSnow();
 if(SN.score>=45)endSnow(true);
 snowDraw();
}
function startSnow(){
 var sec=Q('v66snow');if(!sec)return;
 if(SN.started&&!SN.gameOver){return;}
 clearSnowTimer();
 SN.started=true;SN.run=true;SN.gameOver=false;SN.paid=false;SN.score=0;SN.lives=3;
 SN.time=0;SN.flakes=[];SN.icicles=[];SN.playerX=SNW/2;SN.lastSpawn=0;SN.tickN=0;SN.keys.left=false;SN.keys.right=false;
 var d=gst();d.snow.plays++;gsave(d);snowHud();
 /* 자동 진행이면 코코아 먼저 자동으로 */
 if(autoOn())claimCocoa(true);
 snowMsg('❄️ 눈송이가 내려요! ◀ ▶ · 키보드 ← → · 화면 쓸어넘기기로 받아요.');
 snowDraw();
 SN.interval=setInterval(snowStep,60);
}
function snowStop(silent){
 if(!SN.started)return;
 clearSnowTimer();SN.run=false;
 if(silent){SN.started=false;snowDraw();snowHud();snowMsg('⏸ 화면을 나가서 멈췄어요 — «❄️ 시작!»으로 다시!');return;}
 SN.started=false;snowDraw();snowHud();snowMsg('⏸ 멈췄어요 — «❄️ 시작!»으로 다시 시작!');
}
function endSnow(win){
 if(SN.gameOver)return;
 SN.gameOver=true;SN.run=false;clearSnowTimer();
 snowDraw();
 var coins=Math.round(500+SN.score*120);
 var xp=Math.round(20+SN.score*2);
 if(!SN.paid){
  SN.paid=true;
  if(SN.score>0){coinsAdd(coins);xpAdd(xp);}
  var d=gst();d.snow.wins++;d.snow.coin+=SN.score>0?coins:0;if(SN.score>d.snow.best)d.snow.best=SN.score;gsave(d);
 }
 snowHud();
 if(SN.score>0){snowMsg((win?'🎉 45개 완주! ':'❄️ 끝! ')+'받은 눈송이 '+SN.score+'개 · 🪙+'+fmt(coins)+' · ⭐+'+fmt(xp)+' (게임당 1회 보상)');toast('❄️ 몽글몽글 눈송이 대작전 — '+SN.score+'개!',3200);}
 else snowMsg('❄️ 끝! 눈송이를 하나도 못 받았어요 — 다시 도전!');
}
function claimCocoa(silent){
 var d=gst(),tk=todayKey();
 if(d.cocoa.day!==tk){d.cocoa.day=tk;d.cocoa.n=0;}
 if(d.cocoa.n>=10){if(!silent)toast('☕ 오늘 코코아는 10잔까지 마셨어요! 내일 또 마셔요',3000);return false;}
 d.cocoa.n++;d.cocoa.total++;gsave(d);
 coinsAdd(250);xpAdd(12);
 if(!silent)toast('☕ 냠냠! 코코아 한 모금 · 🪙+250 · ⭐+12XP · 2단계 겨울놀이가 열렸어요!',3200);
 snowHud();snowMsg('☕ 코코아를 냠냠 마셨어요! 이제 «❄️ 시작!»으로 몽글이와 퐁당 겨울놀이!');
 return true;
}
V.snow={
 start:startSnow,stop:snowStop,claimCocoa:claimCocoa,
 move:function(dir){if(dir==='left'){SN.keys.left=true;SN.keys.right=false;}else{SN.keys.right=true;SN.keys.left=false;}},
 release:function(){SN.keys.left=false;SN.keys.right=false;},
 state:function(){return {started:SN.started,gameOver:SN.gameOver,score:SN.score,lives:SN.lives,paid:SN.paid,px:Math.round(SN.playerX),flakes:SN.flakes.length,icicles:SN.icicles.length,auto:autoOn()};},
 debug:{spawnFlake:function(x,y){SN.flakes.push({x:x===undefined?SN.playerX:x,y:y===undefined?SNH-70:y,vy:0,rot:0});},endNow:function(){endSnow();}}
};
function snowEnsure(){
 var s=secEnsure('v66snow',snowHtml());
 if(!s.dataset.v66b){
  s.dataset.v66b='1';
  s.addEventListener('click',function(e){
   var t=e.target;if(!t||!t.closest)return;
   if(t.closest('[data-v66cocoa]')){claimCocoa(false);return;}
   var st=t.closest('[data-v66snowst]');
   if(st){
    var n=st.dataset.v66snowst;
    s.querySelectorAll('[data-v66snowst]').forEach(function(b){b.classList.toggle('on',b===st);});
    var c=Q('v66SnowCocoa');if(c)c.style.display=n==='1'?'':'none';
    var cv=Q('v66SnowCv');if(cv&&cv.parentNode)cv.parentNode.style.display=n==='1'?'none':'';
    var pad=s.querySelector('.v66g-pad');if(pad)pad.style.display=n==='1'?'none':'';
    snowMsg(n==='1'?'1단계 — ☕ 코코아를 냠냠 받아요!':'2단계 — ❄️ 몽글이와 퐁당 겨울놀이! «❄️ 시작!»을 눌러요.');
    return;
   }
   if(t.closest('#v66SnowStart')){startSnow();return;}
   if(t.closest('#v66SnowStop')){snowStop(false);return;}
   if(t.closest('#v66SnowAutoBtn')){
    var a=JSON.parse(W.localStorage.getItem('gdf_v63_arcade')||'{}');a.auto=a.auto?0:1;
    W.localStorage.setItem('gdf_v63_arcade',JSON.stringify(a));
    var ab=Q('v66SnowAutoBtn');if(ab){ab.classList.toggle('on',!!a.auto);}
    toast(a.auto?'🤖 자동 진행 ON — 몽글이가 알아서 눈송이를 받아요!':'🤖 자동 진행 OFF',2600);
    return;
   }
  });
  /* 좌우 버튼 — 누르는 동안 이동 */
  s.querySelectorAll('[data-v66snowmove]').forEach(function(b){
   var d=b.dataset.v66snowmove;
   b.addEventListener('pointerdown',function(e){e.preventDefault();V.snow.move(d);});
   b.addEventListener('pointerup',function(){V.snow.release();});
   b.addEventListener('pointerleave',function(){V.snow.release();});
   b.addEventListener('pointercancel',function(){V.snow.release();});
  });
  var cv=s.querySelector('#v66SnowCv');
  if(cv){
   var sw=null;
   cv.addEventListener('pointerdown',function(e){sw={x:e.clientX};V.snow.move(e.clientX<cv.getBoundingClientRect().left+cv.getBoundingClientRect().width/2?'left':'right');});
   cv.addEventListener('pointerup',function(){sw=null;V.snow.release();});
   cv.addEventListener('pointercancel',function(){sw=null;V.snow.release();});
  }
  if(!D.__v66SnowKeys){
   D.__v66SnowKeys=1;
   D.addEventListener('keydown',function(e){
    var sec=Q('v66snow');if(!sec||sec.hidden||snowIsHidden())return;
    var t=e.target,tag=t&&t.tagName?String(t.tagName).toUpperCase():'';
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
    if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){V.snow.move('left');e.preventDefault();}
    else if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){V.snow.move('right');e.preventDefault();}
   },true);
   D.addEventListener('keyup',function(e){
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='a'||e.key==='d'||e.key==='A'||e.key==='D'){V.snow.release();}
   },true);
  }
  try{new MutationObserver(function(){if(SN.started&&snowIsHidden())snowStop(true);}).observe(s,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 }
 snowHud();snowDraw();
 return s;
}


/* ── 동적 로드 직후: 섹션 생성 + 탭 렌더 훅 등록 (원본 v66_p2 훅과 동일) ── */
try{
 W.v66RenderSnow=function(){snowEnsure();};
 W.GDF_TAB_RENDER=W.GDF_TAB_RENDER||{};
 W.GDF_TAB_RENDER.v66snow=['v66RenderSnow'];
}catch(e){}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){try{snowEnsure();}catch(e){}});
else{try{snowEnsure();}catch(e){}}
setInterval(function(){try{snowEnsure();}catch(e){}},1200);
})();


/* ── ▶ game_pacman.js ── */
/* ══════════════════════════════════════════════════════════════════════
   🟡🍒 초록팩맨 v1 (원본 v66 · p2 ②)
   ⚡ v69 경량판 — index.html에서 분리한 독립 미니게임 파일 (원본 코드 그대로 · 탭을 열 때 동적 로드)
   ══════════════════════════════════════════════════════════════════════ */
/* ── v66_p2.js ── */
/* ══════════════════════════════════════════════════════════════════════
   v66 · p2 — 🎮 오락실 대개편
   · 🌱❄️ 그린스 신작 «몽글몽글 눈송이 대작전 v1» (1단계 코코아 → 2단계 겨울놀이)
   · 🟡🍒 신작 «초록팩맨 v1» (방향 따라 뻐끔뻐끔 입 + 미로 점 + 파워 알약 + 유령 4)
   · 🎮📋 전체 오락실 게임 한눈에 큰 격자 메뉴판 (전체/그린스 신작/추억 고전/보드)
   · 🐍 초록 뱀게임 v1 머리 회전 개선은 빌드에서 drawSnakeGame 픽셀 교체
   ══════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V66=W.V66||{};
function Q(id){return D.getElementById(id);}
var esc=V.esc, fmt=V.fmt, toast=V.toast;
function getJ(k,def){return V.getJ(k,def);}
function setJ(k,v){return V.setJ(k,v);}
function coinsAdd(n){return V.addCoins(n);}
function xpAdd(n){return V.xp(n);}
function autoOn(){
 try{var a=JSON.parse(W.localStorage.getItem('gdf_v63_arcade')||'null');return !!(a&&a.auto);}catch(e){return false;}
}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}

var AK='gdf_v66_games';
function gst(){
 var d=getJ(AK,{});
 ['snow','pacman'].forEach(function(k){
  if(!d[k]||typeof d[k]!=='object')d[k]={plays:0,wins:0,best:0,coin:0};
  d[k].plays=Number(d[k].plays)||0;d[k].wins=Number(d[k].wins)||0;d[k].best=Number(d[k].best)||0;d[k].coin=Number(d[k].coin)||0;
 });
 if(!d.cocoa||typeof d.cocoa!=='object')d.cocoa={day:'',n:0,total:0};
 return d;
}
function gsave(d){setJ(AK,d);}

/* ═════════════ 탭 등록 도우미 ═════════════ */
function addArcadeTab(id,name){
 try{
  if(typeof GDF_CATEGORIES!=='undefined'){
   var c=GDF_CATEGORIES.filter(function(x){return x.id==='arcade';})[0];
   if(c&&c.tabs.indexOf(id)<0)c.tabs.push(id);
  }
  if(typeof GDF_ALL_TABS!=='undefined'&&GDF_ALL_TABS.indexOf(id)<0)GDF_ALL_TABS.push(id);
  if(typeof GDF_TUTORIAL_TABS!=='undefined'&&GDF_TUTORIAL_TABS.indexOf(id)<0)GDF_TUTORIAL_TABS.push(id);
  if(typeof GDF_MG_UNLOCK!=='undefined'&&GDF_MG_UNLOCK[id]===undefined)GDF_MG_UNLOCK[id]=1;
  if(typeof GDF_MG_NAMES!=='undefined')GDF_MG_NAMES[id]=name;
  if(typeof GDF_MG_ALIAS!=='undefined')GDF_MG_ALIAS[id]=id;
  var sb=Q('subTabs');
  if(sb&&!sb.querySelector('button[data-tab="'+id+'"]')){
   var b=D.createElement('button');b.type='button';b.hidden=true;b.dataset.tab=id;b.dataset.cat='arcade';b.dataset.name=name;
   b.setAttribute('aria-pressed','false');b.textContent=name;sb.appendChild(b);
   b.addEventListener('click',function(){gdfShowTab(id,'arcade');});
  }
 }catch(e){}
}
function secEnsure(id,html){
 var s=Q(id);
 if(!s){
  s=D.createElement('section');s.id=id;s.className='panel';s.setAttribute('data-cat','arcade');s.hidden=true;
  s.innerHTML=html;
  var body=Q('gdfSheetBody');
  if(body)body.appendChild(s);else D.body.appendChild(s);
 }
 return s;
}

/* ═════════════════════════════════════════════════════════════
   2) 🟡🍒 초록팩맨 v1
   ═════════════════════════════════════════════════════════════ */
var PMAZE=[
 '###############',
 '#o...........o#',
 '#.###.###.###.#',
 '#.............#',
 '#.###.#.#.###.#',
 '#.....#.#.....#',
 '###.#.#.#.#.###',
 '#......#......#',
 '###.#.#.#.#.###',
 '#.....#.#.....#',
 '#.###.#.#.###.#',
 '#.............#',
 '#.###.###.###.#',
 '#o.....P.....o#',
 '###############'
];
var PC=24, PCOLS=15, PROWS=15, PW=PC*PCOLS, PH=PC*PROWS;
var PC_DIRS={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
var PM={started:false,run:false,gameOver:false,win:false,paid:false,score:0,lives:3,interval:null,
 grid:[],pac:{x:7,y:13,dir:'left',next:'left'},ghosts:[],power:0,frame:0,dotsLeft:0,swipe:null};
function pacHtml(){
 var g=gst();
 return '<h2>🟡🍒 초록팩맨 <span class="v64vb">v1</span></h2>'+
  '<p class="muted" style="font-size:11.5px;line-height:1.55">노란 팩맨이 <b>방향에 따라 입을 뻐끔뻐끔</b> 벌리며 미로의 점을 먹어요! <b>파워 알약(큰 점)</b>을 먹으면 유령 4마리가 파래져요. 키보드 방향키·터치 방향 버튼·화면 쓸어넘기기 모두 돼요.</p>'+
  '<div class="v66g-wrap"><canvas id="v66PacCv" width="'+PW+'" height="'+PH+'" aria-label="초록팩맨 미로 화면"></canvas></div>'+
  '<div class="v66g-hud"><span class="chip">🍒 점수 <b id="v66PacScore">0</b></span><span class="chip">❤️ <b id="v66PacLives">3</b></span>'+
   '<span class="chip hot">⚡ 파워 <b id="v66PacPower">0</b></span><span class="chip">🏆 최고 <b id="v66PacBest">'+fmt(g.pacman.best)+'</b></span>'+
   '<span class="chip">🎮 <b id="v66PacPlays">'+fmt(g.pacman.plays)+'</b>판</span></div>'+
  '<div class="v66g-pad">'+
   '<button type="button" data-v66pacdir="left" aria-label="왼쪽">◀</button>'+
   '<button type="button" data-v66pacdir="up" aria-label="위">▲</button>'+
   '<button type="button" data-v66pacdir="down" aria-label="아래">▼</button>'+
   '<button type="button" data-v66pacdir="right" aria-label="오른쪽">▶</button></div>'+
  '<div class="v66g-btns"><button type="button" class="pri" id="v66PacStart">🟡 시작!</button>'+
   '<button type="button" id="v66PacStop">⏸ 정지</button>'+
   '<button type="button" id="v66PacAutoBtn" class="'+(autoOn()?'on':'')+'">🤖 자동 진행</button></div>'+
  '<p class="v66g-msg" id="v66PacMsg">«🟡 시작!»을 누르면 점을 먹으러 출발! (게임당 1회 보상 · 경험치 10% 상한)</p>';
}
function pacMsg(t){var m=Q('v66PacMsg');if(m)m.textContent=t;}
function pacIsHidden(){
 var sec=Q('v66pacman');if(!sec||sec.hidden)return true;
 var sh=Q('gdfPanelSheet');if(sh&&sh.hidden)return true;
 if(!D.body.classList.contains('gdf-sheet-open'))return true;
 if(!D.body.classList.contains('v63-ar'))return true;
 return false;
}
function pacInitGrid(){
 PM.grid=[];var dots=0;
 for(var y=0;y<PROWS;y++){
  var row=[];
  for(var x=0;x<PCOLS;x++){
   var ch=PMAZE[y].charAt(x);
   if(ch==='P'){PM.pac.x=x;PM.pac.y=y;ch=' ';}
   row.push(ch==='#'?'#':ch==='o'?'o':ch==='.'?'.':' ');
   if(ch==='.'||ch==='o')dots++;
  }
  PM.grid.push(row);
 }
 PM.dotsLeft=dots;
}
function pacHud(){
 var a=Q('v66PacScore');if(a)a.textContent=fmt(PM.score);
 var b=Q('v66PacLives');if(b)b.textContent=String(PM.lives);
 var c=Q('v66PacPower');if(c)c.textContent=String(Math.max(0,Math.ceil(PM.power/1000)));
 var d=Q('v66PacBest');if(d)d.textContent=fmt(gst().pacman.best);
 var e=Q('v66PacPlays');if(e)e.textContent=fmt(gst().pacman.plays);
}
function pacPassable(x,y){if(x<0||x>=PCOLS||y<0||y>=PROWS)return false;return PM.grid[y][x]!=='#';}
function pacCanGo(x,y,dir){var d=PC_DIRS[dir];if(!d)return false;return pacPassable(x+d[0],y+d[1]);}
function pacSetDir(dir){
 if(!PC_DIRS[dir])return;
 PM.pac.next=dir;
}
function pacSpawnGhosts(){
 PM.ghosts=[
  {x:7,y:6,dir:'left',color:'#e2504b',home:{x:7,y:6},fright:0,eaten:0},
  {x:6,y:6,dir:'right',color:'#f08bb0',home:{x:6,y:6},fright:0,eaten:0},
  {x:8,y:6,dir:'up',color:'#4fc3e8',home:{x:8,y:6},fright:0,eaten:0},
  {x:7,y:7,dir:'down',color:'#f0a63c',home:{x:7,y:7},fright:0,eaten:0}
 ];
}
function drawPacShape(ctx,cx,cy,ang,mouth,r){
 ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);
 ctx.fillStyle='#ffd84a';ctx.strokeStyle='#c99a12';ctx.lineWidth=1.6;
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,mouth,Math.PI*2-mouth);ctx.closePath();ctx.fill();ctx.stroke();
 /* 눈 */
 ctx.fillStyle='#5a3c08';ctx.beginPath();ctx.arc(-r*0.05,-r*0.52,1.9,0,7);ctx.fill();
 ctx.restore();
}
function drawGhost(ctx,gx,gy,g){
 var cx=gx*PC+PC/2,cy=gy*PC+PC/2,r=9.5;
 var col=frightNow()?'#4d7fe0':g.color;
 if(g.eaten>0)col='#cfd8e0';
 ctx.save();ctx.translate(cx,cy);
 ctx.fillStyle=col;ctx.beginPath();
 ctx.arc(0,-2,r,Math.PI,0);ctx.lineTo(r,8);
 for(var i=0;i<4;i++){var w=r/2;ctx.lineTo(r-w*(i*2+1),4);ctx.lineTo(r-w*(i*2+2),8);}
 ctx.closePath();ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-3.6,-2,3,0,7);ctx.arc(3.6,-2,3,0,7);ctx.fill();
 ctx.fillStyle='#26406e';ctx.beginPath();ctx.arc(-3.6,-2,1.5,0,7);ctx.arc(3.6,-2,1.5,0,7);ctx.fill();
 ctx.restore();
}
function frightNow(){return PM.power>0;}
function pacDraw(){
 var cv=Q('v66PacCv');if(!cv)return;
 var ctx=cv.getContext('2d');
 ctx.fillStyle='#0f2a1c';ctx.fillRect(0,0,PW,PH);
 /* 미로 벽 */
 for(var y=0;y<PROWS;y++)for(var x=0;x<PCOLS;x++){
  var ch=PM.grid[y]?PM.grid[y][x]:'#';
  var cx=x*PC,cy=y*PC;
  if(ch==='#'){
   ctx.fillStyle='#1f5c3c';ctx.fillRect(cx+1,cy+1,PC-2,PC-2);
   ctx.fillStyle='#2f7a52';ctx.fillRect(cx+2,cy+2,PC-4,4);
   ctx.strokeStyle='#123a26';ctx.lineWidth=1;ctx.strokeRect(cx+1.5,cy+1.5,PC-3,PC-3);
  }else{
   if(ch==='.'){ctx.fillStyle='#ffe6b0';ctx.beginPath();ctx.arc(cx+PC/2,cy+PC/2,2.4,0,7);ctx.fill();}
   else if(ch==='o'){
    var pr=4.2+Math.sin(PM.frame/2)*1.1;
    ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(cx+PC/2,cy+PC/2,pr,0,7);ctx.fill();
    ctx.strokeStyle='#fff3b8';ctx.lineWidth=1.2;ctx.stroke();
   }
  }
 }
 /* 유령 */
 PM.ghosts.forEach(function(g){
  if(g.eaten>0&&g.eaten<6)return;
  var gx=g.x,gy=g.y;
  if(g.eaten>0){gx=g.home.x;gy=g.home.y;}
  drawGhost(ctx,gx,gy,g);
 });
 /* 팩맨 — 방향 따라 입이 뻐끔뻐끔 */
 var ang=PM.pac.dir==='right'?0:PM.pac.dir==='down'?Math.PI/2:PM.pac.dir==='left'?Math.PI:PM.pac.dir==='up'?-Math.PI/2:0;
 var mouth=0.12+Math.abs(Math.sin(PM.frame*0.35))*(PM.started&&!PM.gameOver?0.62:0.25);
 drawPacShape(ctx,PM.pac.x*PC+PC/2,PM.pac.y*PC+PC/2,ang,mouth,10.2);
 if(PM.power>0){
  ctx.strokeStyle='rgba(120,220,255,'+(0.35+0.25*Math.sin(PM.frame/2))+')';ctx.lineWidth=3;ctx.strokeRect(2,2,PW-4,PH-4);
 }
 if(PM.gameOver){
  ctx.fillStyle='rgba(8,24,14,.72)';ctx.fillRect(0,0,PW,PH);
  ctx.textAlign='center';ctx.fillStyle='#ffe58b';ctx.font='900 26px system-ui,sans-serif';
  ctx.fillText(PM.win?'🏆 미로 클리어!':'💥 Game Over',PW/2,PH/2-16);
  ctx.fillStyle='#fff';ctx.font='900 18px system-ui,sans-serif';
  ctx.fillText('점수: '+PM.score,PW/2,PH/2+20);
 }else if(!PM.started){
  ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='900 19px system-ui,sans-serif';
  ctx.fillText('🟡 초록팩맨 v1',PW/2,PH/2-8);
  ctx.font='800 12.5px system-ui,sans-serif';ctx.fillStyle='#c9f2b8';
  ctx.fillText('«🟡 시작!»을 눌러 출발!',PW/2,PH/2+22);
 }
}
function clearPacTimer(){if(PM.interval){try{clearInterval(PM.interval);}catch(e){}PM.interval=null;}}
function pacMovePac(){
 /* 방향 전환: 다음 방향이 열려 있으면 즉시 */
 if(PM.pac.next!==PM.pac.dir&&pacCanGo(PM.pac.x,PM.pac.y,PM.pac.next))PM.pac.dir=PM.pac.next;
 if(!pacCanGo(PM.pac.x,PM.pac.y,PM.pac.dir)){
  /* 자동 진행: 갈 수 있는 방향 중 점/유령 회피 선택 */
  if(autoOn()){
   var opts=Object.keys(PC_DIRS).filter(function(d){return pacCanGo(PM.pac.x,PM.pac.y,d);});
   if(opts.length){PM.pac.dir=opts[Math.floor((PM.frame)%opts.length)];PM.pac.next=PM.pac.dir;}
   else return;
  }else return;
 }
 var d=PC_DIRS[PM.pac.dir];
 PM.pac.x+=d[0];PM.pac.y+=d[1];
 /* 점 먹기 */
 var cell=PM.grid[PM.pac.y][PM.pac.x];
 if(cell==='.'||cell==='o'){
  PM.grid[PM.pac.y][PM.pac.x]=' ';PM.dotsLeft--;PM.score+=(cell==='o'?50:10);
  if(cell==='o'){PM.power=6500;toast('⚡ 파워 알약! 유령 4마리가 파래졌어요',2200);}
  if(PM.dotsLeft<=0){endPac(true);return;}
 }
}
function pacMoveGhosts(){
 var fright=frightNow();
 PM.ghosts.forEach(function(g){
  if(g.eaten>0){g.eaten--;if(g.eaten===0){g.x=g.home.x;g.y=g.home.y;}return;}
  /* 바닥 길이 아니면 통과 아닌 쪽으로 */
  var dirs=Object.keys(PC_DIRS).filter(function(d){return pacCanGo(g.x,g.y,d);});
  if(!dirs.length)return;
  var rev={left:'right',right:'left',up:'down',down:'up'}[g.dir];
  var back=dirs.filter(function(d){return d!==rev;});
  if(back.length)dirs=back;
  var nd=null;
  if(!fright&&Math.random()<0.6){
   /* 팩맨 쪽으로 한 걸음(탐욕) */
   var best=9999;dirs.forEach(function(d){var dd=PC_DIRS[d];var nx=g.x+dd[0],ny=g.y+dd[1];
    var man=Math.abs(nx-PM.pac.x)+Math.abs(ny-PM.pac.y)+Math.random()*0.8;if(man<best){best=man;nd=d;}});
  }else{
   nd=dirs[Math.floor(Math.random()*dirs.length)];
  }
  g.dir=nd;var dd=PC_DIRS[nd];g.x+=dd[0];g.y+=dd[1];
 });
}
function pacCollisions(){
 for(var i=0;i<PM.ghosts.length;i++){
  var g=PM.ghosts[i];
  if(g.eaten>0)continue;
  if(Math.abs(g.x-PM.pac.x)<=0&&Math.abs(g.y-PM.pac.y)<=0){
   if(frightNow()){
    g.eaten=18;PM.score+=200;toast('👻 유령 잡았다! +200점',2000);
   }else{
    PM.lives--;
    if(PM.lives<=0){endPac(false);return;}
    PM.pac.x=7;PM.pac.y=13;PM.pac.dir='left';PM.pac.next='left';
    pacSpawnGhosts();toast('💥 유령한테 잡혔다! ❤️ '+PM.lives+' 남음',2600);
    return;
   }
  }
 }
}
function pacStep(){
 if(!PM.started||PM.gameOver)return;
 if(pacIsHidden()){pacStop(true);return;}
 PM.frame++;
 if(PM.power>0)PM.power-=120;
 /* 자동: 가장 가까운 점 방향으로 다음 방향 예약 */
 if(autoOn()){
  var best=9999,bd=PM.pac.dir;
  Object.keys(PC_DIRS).forEach(function(d){
   if(!pacCanGo(PM.pac.x,PM.pac.y,d))return;
   var dd=PC_DIRS[d],nx=PM.pac.x+dd[0],ny=PM.pac.y+dd[1];
   for(var y=0;y<PROWS;y++)for(var x=0;x<PCOLS;x++){
    var c=PM.grid[y][x];if(c==='.'||c==='o'){var m=Math.abs(nx-x)+Math.abs(ny-y);if(d===PM.pac.dir)m-=1.5;if(m<best){best=m;bd=d;}}
   }
  });
  PM.pac.next=bd;
 }
 pacMovePac();
 if(PM.gameOver)return;
 if(PM.frame%2===0)pacMoveGhosts();
 pacCollisions();
 pacHud();
 pacDraw();
}
function startPac(){
 var sec=Q('v66pacman');if(!sec)return;
 if(PM.started&&!PM.gameOver)return;
 clearPacTimer();
 pacInitGrid();pacSpawnGhosts();
 PM.started=true;PM.run=true;PM.gameOver=false;PM.win=false;PM.paid=false;PM.score=0;PM.lives=3;PM.power=0;PM.frame=0;
 var d=gst();d.pacman.plays++;gsave(d);pacHud();
 pacMsg('🟡 방향키·터치로 점을 모두 먹으면 클리어! ⚡ 파워 알약을 먹으면 유령을 잡을 수 있어요.');
 pacDraw();
 PM.interval=setInterval(pacStep,150);
}
function pacStop(silent){
 if(!PM.started)return;
 clearPacTimer();PM.run=false;PM.started=false;
 pacDraw();pacHud();pacMsg('⏸ 멈췄어요 — «🟡 시작!»으로 다시 시작!');
}
function endPac(win){
 if(PM.gameOver)return;
 PM.gameOver=true;PM.win=!!win;PM.run=false;clearPacTimer();
 pacDraw();
 var coins=Math.round(600+PM.score*0.9);
 var xp=Math.round(20+PM.score/25);
 if(!PM.paid){
  PM.paid=true;
  if(PM.score>0){coinsAdd(coins);xpAdd(xp);}
  var d=gst();if(win)d.pacman.wins++;d.pacman.coin+=PM.score>0?coins:0;if(PM.score>d.pacman.best)d.pacman.best=PM.score;gsave(d);
 }
 pacHud();
 if(PM.score>0)pacMsg((win?'🏆 미로 클리어! ':'💥 게임 오버 — ')+'점수 '+fmt(PM.score)+' · 🪙+'+fmt(coins)+' · ⭐+'+fmt(xp)+' (게임당 1회 보상)');
 else pacMsg('💥 게임 오버 — «🟡 시작!»으로 재도전!');
}
V.pacman={
 start:startPac,stop:pacStop,setDir:pacSetDir,
 state:function(){return {started:PM.started,gameOver:PM.gameOver,win:PM.win,score:PM.score,lives:PM.lives,power:PM.power,paid:PM.paid,
  pac:{x:PM.pac.x,y:PM.pac.y,dir:PM.pac.dir,next:PM.pac.next},ghosts:PM.ghosts.length,dotsLeft:PM.dotsLeft,auto:autoOn()};},
 debug:{eatAll:function(){for(var y=0;y<PROWS;y++)for(var x=0;x<PCOLS;x++){if(PM.grid[y][x]==='.'||PM.grid[y][x]==='o'){PM.grid[y][x]=' ';PM.dotsLeft--;}}if(PM.dotsLeft<=0)endPac(true);return PM.dotsLeft;},
  clearCell:function(x,y){if(PM.grid[y][x]==='.'||PM.grid[y][x]==='o'){PM.grid[y][x]=' ';PM.dotsLeft--;}},
  power:function(){PM.power=6500;},endNow:function(){endPac(PM.score>0);}}
};
function pacEnsure(){
 var s=secEnsure('v66pacman',pacHtml());
 if(!s.dataset.v66b){
  s.dataset.v66b='1';
  s.addEventListener('click',function(e){
   var t=e.target;if(!t||!t.closest)return;
   var db=t.closest('[data-v66pacdir]');if(db){pacSetDir(db.dataset.v66pacdir);return;}
   if(t.closest('#v66PacStart')){startPac();return;}
   if(t.closest('#v66PacStop')){pacStop(false);return;}
   if(t.closest('#v66PacAutoBtn')){
    var a=JSON.parse(W.localStorage.getItem('gdf_v63_arcade')||'{}');a.auto=a.auto?0:1;
    W.localStorage.setItem('gdf_v63_arcade',JSON.stringify(a));
    var ab=Q('v66PacAutoBtn');if(ab)ab.classList.toggle('on',!!a.auto);
    toast(a.auto?'🤖 자동 진행 ON — 팩맨이 알아서 점을 먹어요!':'🤖 자동 진행 OFF',2600);
    return;
   }
  });
  var cv=s.querySelector('#v66PacCv');
  if(cv){
   cv.addEventListener('pointerdown',function(e){if(!e.isPrimary)return;var r=cv.getBoundingClientRect();PM.swipe={id:e.pointerId,x:(e.clientX-r.left)/r.width*PW,y:(e.clientY-r.top)/r.height*PH};try{cv.setPointerCapture(e.pointerId);}catch(err){}});
   cv.addEventListener('pointerup',function(e){
    if(!PM.swipe||PM.swipe.id!==e.pointerId)return;
    var r=cv.getBoundingClientRect();var dx=(e.clientX-r.left)/r.width*PW-PM.swipe.x,dy=(e.clientY-r.top)/r.height*PH-PM.swipe.y;PM.swipe=null;
    if(Math.abs(dx)<8&&Math.abs(dy)<8)return;
    pacSetDir(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
   });
   cv.addEventListener('pointercancel',function(){PM.swipe=null;});
  }
  if(!D.__v66PacKeys){
   D.__v66PacKeys=1;
   D.addEventListener('keydown',function(e){
    var sec=Q('v66pacman');if(!sec||sec.hidden||pacIsHidden())return;
    var t=e.target,tag=t&&t.tagName?String(t.tagName).toUpperCase():'';
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
    var k=e.key,d=null;
    if(k==='ArrowLeft'||k==='a'||k==='A')d='left';else if(k==='ArrowRight'||k==='d'||k==='D')d='right';
    else if(k==='ArrowUp'||k==='w'||k==='W')d='up';else if(k==='ArrowDown'||k==='s'||k==='S')d='down';
    if(!d)return;e.preventDefault();pacSetDir(d);
   },true);
  }
  try{new MutationObserver(function(){if(PM.started&&pacIsHidden())pacStop(true);}).observe(s,{attributes:true,attributeFilter:['hidden']});}catch(e){}
 }
 pacHud();pacDraw();
 return s;
}


/* ── 동적 로드 직후: 섹션 생성 + 탭 렌더 훅 등록 (원본 v66_p2 훅과 동일) ── */
try{
 W.v66RenderPac=function(){pacEnsure();};
 W.GDF_TAB_RENDER=W.GDF_TAB_RENDER||{};
 W.GDF_TAB_RENDER.v66pacman=['v66RenderPac'];
}catch(e){}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){try{pacEnsure();}catch(e){}});
else{try{pacEnsure();}catch(e){}}
setInterval(function(){try{pacEnsure();}catch(e){}},1200);
})();


/* ── ▶ game_gem.js ── */
/* ══════════════════════════════════════════════════════════════════════
   💎 보석 퍼즐 (3매치) (원본 v68 · p6 ①)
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

/* ══════════════════════════════════════════════════════════════════════
   ① 💎 보석 퍼즐 (3매치)
   ══════════════════════════════════════════════════════════════════════ */
var N=7, GEMS=['💎','💚','🍓','🌼','🔷'];
var PB={cells:[],sel:-1,score:0,moves:15,active:false,auto:false,paid:true,combo:0,run:false,over:true,busy:false,timer:null,msg:'',shuf:0};
function pst(){var g=V.getJ(GK,{});if(!g||typeof g!=='object')g={};if(!g.puzzle||typeof g.puzzle!=='object')g.puzzle={plays:0,best:0,coin:0};if(!g.kart||typeof g.kart!=='object')g.kart={plays:0,best:0,wins:0,coin:0};return g;}
function psave(g){V.setJ(GK,g);}

function idx(r,c){return r*N+c;}
function pNewBoard(){
 var b=new Array(N*N);
 for(var i=0;i<b.length;i++){
  var t;
  var guard=0;
  do{t=Math.floor(Math.random()*GEMS.length);guard++;}
  while(guard<40&&(
   (i%N>=2&&b[i-1]===t&&b[i-2]===t)||
   (i>=2*N&&b[i-N]===t&&b[i-2*N]===t)));
  b[i]=t;
 }
 PB.cells=b;
}
function pMatchSet(b){
 var mark={};
 for(var r=0;r<N;r++){
  var run=1;
  for(var c=1;c<=N;c++){
   var same=(c<N&&b[idx(r,c)]===b[idx(r,c-1)]&&b[idx(r,c)]!=null);
   if(same)run++;
   else{
    if(run>=3){for(var k=c-run;k<c;k++)mark[idx(r,k)]=1;}
    run=1;
   }
  }
 }
 for(var c2=0;c2<N;c2++){
  var run2=1;
  for(var r2=1;r2<=N;r2++){
   var same2=(r2<N&&b[idx(r2,c2)]===b[idx(r2-1,c2)]&&b[idx(r2,c2)]!=null);
   if(same2)run2++;
   else{
    if(run2>=3){for(var k2=r2-run2;k2<r2;k2++)mark[idx(k2,c2)]=1;}
    run2=1;
   }
  }
 }
 return mark;
}
function pCollapse(){
 var b=PB.cells,total=0,guard=0;
 while(guard++<30){
  var m=pMatchSet(b),keys=Object.keys(m);
  if(!keys.length)break;
  PB.combo=Math.min(6,guard);
  /* 이번 연쇄에서 새로 사라진 보석만큼만 점수를 계산해 콤보 배율을 적용해요 */
  var step=0;
  keys.forEach(function(kk){b[Number(kk)]=null;step+=10;});
  /* 아래로 떨어뜨리기 */
  for(var c=0;c<N;c++){
   var write=N-1;
   for(var r=N-1;r>=0;r--){
    var v=b[idx(r,c)];
    if(v!=null){b[idx(write,c)]=v;write--;}
   }
   for(var r2=write;r2>=0;r2--)b[idx(r2,c)]=Math.floor(Math.random()*GEMS.length);
  }
  PB.score+=step*(1+(PB.combo-1)*0.5);
  total+=step;
 }
 return total;
}
function pDraw(){
 var host=Q('v68Puzzle');if(!host)return;
 if(host.children.length!==N*N){
  host.innerHTML='';
  for(var i=0;i<N*N;i++){
   var b=D.createElement('button');
   b.type='button';b.dataset.v68cell=String(i);b.setAttribute('aria-label','보석 칸 '+(i+1));
   host.appendChild(b);
  }
 }
 for(var j=0;j<N*N;j++){
  var el=host.children[j];
  var v=PB.cells[j];
  var txt=(v==null?'':GEMS[v]);
  if(el.textContent!==txt)el.textContent=txt;
  el.classList.toggle('sel',PB.sel===j);
 }
 pHud();
}
function pHud(){
 try{
  var a=Q('v68PzScore'),b=Q('v68PzMoves'),c=Q('v68PzStats'),d=Q('v68PzMsg');
  if(a)a.textContent=fmt(Math.round(PB.score));
  if(b)b.textContent=String(PB.moves);
  if(c){var g=pst().puzzle;c.textContent='🎮 '+fmt(g.plays)+'판 · 🏆 최고 '+fmt(g.best)+'점';}
  if(d&&PB.msg)d.textContent=PB.msg;
 }catch(e){}
}
function pStart(){
 PB.cells=[];pNewBoard();pCollapse();
 PB.sel=-1;PB.score=0;PB.moves=15;PB.combo=0;PB.active=true;PB.over=false;PB.paid=false;PB.busy=false;PB.shuf=0;PB.msg='💎 시작! 인접한 두 보석을 눌러 3개 이상 맞추면 사라져요.';
 pDraw();
 var g=pst();g.puzzle.plays=(Number(g.puzzle.plays)||0)+1;psave(g);
}
function pStop(msg){
 PB.active=false;PB.auto=false;
 if(PB.timer){clearInterval(PB.timer);PB.timer=null;}
 if(msg)PB.msg=msg;
 pHud();paintBtns();
}
function pEnd(){
 if(PB.over)return;
 PB.over=true;PB.active=false;PB.auto=false;
 if(PB.timer){clearInterval(PB.timer);PB.timer=null;}
 if(PB.moves<0)PB.moves=0;
 var sc=Math.round(PB.score);
 var base=200+sc*2.2;
 var xp=Math.min(400,Math.round(20+sc/40));
 var coins=0,xpg=0;
 if(!PB.paid){
  PB.paid=true;                       /* 한 판에 보상은 딱 1번(자동·직접 동일 규칙) */
  coins=V.addCoins(base);if(typeof coins!=='number'||!isFinite(coins)||coins<=0)coins=Math.round(base);
  xpg=V.xp(xp);if(typeof xpg!=='number'||!isFinite(xpg)||xpg<=0)xpg=xp;
  var g=pst();
  if(sc>(Number(g.puzzle.best)||0))g.puzzle.best=sc;
  g.puzzle.coin=(Number(g.puzzle.coin)||0)+coins;psave(g);
 }
 PB.msg='🏁 퍼즐 종료! 점수 '+fmt(sc)+'점 · 🪙 +'+fmt(coins)+' · ⭐ +'+fmt(xpg)+'XP (판당 1회 보상)';
 toast('💎 보석 퍼즐 — '+fmt(sc)+'점 · 🪙 +'+fmt(coins),3600);
 pDraw();paintBtns();
}
function pSwap(a,b){
 var t=PB.cells[a];PB.cells[a]=PB.cells[b];PB.cells[b]=t;
}
function pTrySwap(a,b){
 if(!PB.active||PB.busy)return;
 /* 인접 확인 */
 var ra=Math.floor(a/N),ca=a%N,rb=Math.floor(b/N),cb=b%N;
 if(Math.abs(ra-rb)+Math.abs(ca-cb)!==1)return;
 if(PB.moves<=0){pEnd();return;}
 PB.busy=true;
 pSwap(a,b);
 var m=pMatchSet(PB.cells);
 if(!Object.keys(m).length){
  pSwap(a,b);
  PB.msg='💡 그 자리는 맞출 수 없어요 — 다른 보석을 골라 보세요!';
  PB.busy=false;pDraw();
  return;
 }
 PB.moves=Math.max(0,PB.moves-1);
 PB.shuf=0;
 pCollapse();
 PB.busy=false;
 pDraw();
 if(PB.moves<=0){pEnd();}
}
function pClickCell(i){
 if(!PB.active){toast('💎 «시작!»을 먼저 눌러 주세요',2200);return;}
 if(PB.sel<0){PB.sel=i;pDraw();return;}
 if(PB.sel===i){PB.sel=-1;pDraw();return;}
 var prev=PB.sel;PB.sel=-1;
 pTrySwap(prev,i);
}
function pAutoStep(){
 if(!PB.active||PB.busy){return;}
 var hint=null;
 /* 첫 수: 매치가 되는 교환 찾기 */
 for(var i=0;i<N*N&&!hint;i++){
  var r=Math.floor(i/N),c=i%N;
  var cand=[[r,c+1],[r+1,c]];
  for(var k=0;k<cand.length;k++){
   var p=cand[k];if(p[0]>=N||p[1]>=N)continue;
   var j=p[0]*N+p[1];
   pSwap(i,j);
   var ok=Object.keys(pMatchSet(PB.cells)).length>0;
   pSwap(i,j);
   if(ok){hint={a:i,b:j};break;}
  }
 }
 if(!hint){
  /* 둘 수 있는 곳이 없으면 판을 새로 섞어요(점수·수가 새지 않게) — 두 번 계속 막히면 한 수 사용 */
  PB.shuf=(Number(PB.shuf)||0)+1;
  pNewBoard();pDraw();
  if(PB.shuf>=3){PB.shuf=0;PB.moves=Math.max(0,PB.moves-1);pHud();if(PB.moves<=0){pEnd();return;}}
  return;
 }
 pTrySwap(hint.a,hint.b);
}
function pToggleAuto(){
 if(!PB.active){pStart();}
 PB.auto=!PB.auto;
 if(PB.auto){
  painterMsg('🤖 자동 진행 ON — 봇이 알아서 3매치를 찾아요!');
  if(PB.timer)clearInterval(PB.timer);
  PB.timer=setInterval(function(){
   var sec=Q('v68gem');
   if(!PB.active||!PB.auto||!sec||sec.hidden){clearInterval(PB.timer);PB.timer=null;PB.auto=false;paintBtns();return;}
   pAutoStep();
  },560);
 }else{
  if(PB.timer){clearInterval(PB.timer);PB.timer=null;}
  painterMsg('🤖 자동 진행 OFF — 직접 골라 보세요!');
 }
 paintBtns();
}
function painterMsg(m){PB.msg=m;pHud();}

function gemHtml(){
 return '<div class="v67-card"><h3>💎 보석 퍼즐 (3매치) <span class="v67-badge">v68 신작</span></h3>'+
  '<p class="v65-sub">인접한 두 보석을 눌러 <b>3개 이상</b> 맞추면 사라지고 위에서 새 보석이 떨어져요. <b>15수</b> 안에 최고 점수에 도전! (쉬운 난이도 · 5가지 보석 · 7×7)</p>'+
  '<div class="v68-gbar">'+
   '<button type="button" class="pri" data-v68pz="start">💎 시작!</button>'+
   '<button type="button" data-v68pz="stop">⏸ 정지</button>'+
   '<button type="button" class="'+ (PB.auto?'on':'') +'" data-v68pz="auto">'+(PB.auto?'🤖 자동 진행 ON':'🤖 자동 진행 OFF')+'</button>'+
  '</div>'+
  '<div class="v68-gchips"><span>점수 <b id="v68PzScore">'+fmt(Math.round(PB.score))+'</b></span><span>남은 수 <b id="v68PzMoves">'+PB.moves+'</b></span><span id="v68PzStats"></span></div>'+
  '<div class="v68-puzzle" id="v68Puzzle" role="grid" aria-label="보석 퍼즐 판"></div>'+
  '<div class="v68-gmsg" id="v68PzMsg">'+(esc(PB.msg)||'«💎 시작!»을 누르고 보석을 맞춰 보세요. 🤖 자동 진행을 켜면 봇이 대신 찾아요!')+'</div></div>';
}
function secGem(){return V7.secEnsure?V7.secEnsure('v68gem','<h2>💎 보석 퍼즐 <span class="ver-badge v67-badge">v68 신작</span></h2><div id="v68GemBody"></div>','arcade'):null;}
function renderGem(){
 var sec=secGem();if(!sec||sec.hidden)return;
 var host=Q('v68GemBody');if(!host)return;
 if(host.__v68done)return;
 host.__v68done=1;
 host.innerHTML=gemHtml();
 if(!PB.cells.length){pNewBoard();pCollapse();PB.score=0;PB.moves=15;}
 pDraw();
}
function paintBtns(){try{Array.prototype.forEach.call(D.querySelectorAll('[data-v68pz="auto"]'),function(b){b.className=(PB.auto?'on':'');b.textContent=(PB.auto?'🤖 자동 진행 ON':'🤖 자동 진행 OFF');});}catch(e){}}

D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var cell=t.closest('[data-v68cell]');
 if(cell){pClickCell(Number(cell.dataset.v68cell));return;}
 var pz=t.closest('[data-v68pz]');
 if(pz){
  var a=pz.dataset.v68pz;
  if(a==='start'){pStart();paintBtns();}
  else if(a==='stop'){pStop('⏸ 잠깐 멈췄어요 — «💎 시작!»으로 새 판을 시작해요.');}
  else if(a==='auto'){pToggleAuto();}
  return;
 }
},false);

/* ── 탭 렌더 훅 + V68.games API (원본 v68_p6 등록부와 동일 키) ── */
try{
 var R=W.GDF_TAB_RENDER=W.GDF_TAB_RENDER||{};
 if(!R.v68gem)R.v68gem=[];
 if(R.v68gem.indexOf('v68RenderGem')<0)R.v68gem.push('v68RenderGem');
 W.v68RenderGem=renderGem;
}catch(e){}
V.games=V.games||{};
V.games.puzzle={start:pStart,stop:pStop,auto:pToggleAuto,state:PB,collapse:pCollapse,trySwap:pTrySwap,end:pEnd,draw:pDraw,hud:pHud};
function stopAllGem(){try{if(PB.timer){clearInterval(PB.timer);PB.timer=null;}}catch(e){}}
(function(){var prev=V.games.stopAll;V.games.stopAll=function(){try{if(prev)prev();}catch(e){}try{stopAllGem();}catch(e){}};})();
try{D.addEventListener('visibilitychange',function(){if(D.hidden)stopAllGem();});}catch(e){}
try{W.addEventListener('pagehide',stopAllGem);}catch(e){}
/* ── 주기 갱신 + 화면 이탈 시 정지 ── */
function gemTick(){
 try{renderGem();}catch(e){}
 if(D.hidden){try{if(PB.timer){clearInterval(PB.timer);PB.timer=null;}if(PB.active)pStop('⏸ 화면을 나갔어요 — «💎 시작!»으로 다시!');}catch(e){}return;}
 try{
  var gs=Q('v68gem');
  if((!gs||gs.hidden)&&PB.timer){clearInterval(PB.timer);PB.timer=null;PB.auto=false;}
  if((!gs||gs.hidden)&&PB.active){pStop('⏸ 화면을 나갔어요 — «💎 시작!»으로 다시!');}
 }catch(e){}
}
try{secGem();}catch(e){}
setTimeout(function(){try{renderGem();}catch(e){}},60);
setInterval(gemTick,1300);
})();


/* ── ▶ game_kart.js ── */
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


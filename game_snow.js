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

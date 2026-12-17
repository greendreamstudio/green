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


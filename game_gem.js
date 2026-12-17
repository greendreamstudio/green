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

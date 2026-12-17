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

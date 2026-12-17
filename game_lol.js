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


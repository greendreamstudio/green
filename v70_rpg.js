/* ══════════════════════════════════════════════════════════════════════════
   v70 · ⚔️ 왕국 모험 RPG — 던전 탐험 · 몬스터 · 🐗 황금 멧돼지 보스전 · 🤖 자동 사냥
     · 기존 데이터 연동: 냉장고 물약(V68.potion · 자동으로 체력 물약을 마셔요)
       · 냉장고 요리(🍱 도시락) · 주민 돌봄(gdf_v66_care → 응원 배율) · 창고(작물 드롭)
     · 톡톡박사 대사 15줄(02_rpg_adventure) 반영
     · 새 키 gdf_v70_rpg · 페널티 없음(쓰러져도 HP만 회복)
   ══════════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V70||(W.V70={});
var Q=V.Q||function(id){return D.getElementById(id);};
var esc=V.esc||function(s){return String(s==null?'':s);};
var fmt=V.fmt||function(n){return String(n);};
var toast=V.toast||function(m){try{W.showToast&&W.showToast(m,2600);}catch(e){}};
var getJ=V.getJ||function(k,d){try{var v=JSON.parse(W.localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:d;}catch(e){return d;}};
var setJ=V.setJ||function(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
(W.V70.MODS=W.V70.MODS||{}).rpg=1;

var RK='gdf_v70_rpg';
function st(){
 var s=getJ(RK,{});if(!s||typeof s!=='object')s={};
 if(typeof s.lv!=='number'||s.lv<1)s.lv=1;
 ['xp','kills','boss','runs','wins'].forEach(function(k){if(typeof s[k]!=='number')s[k]=0;});
 if(typeof s.hp!=='number'||!isFinite(s.hp))s.hp=-1;
 s.auto=!!s.auto;
 if(!Array.isArray(s.log))s.log=[];
 return s;
}
function sv(s){setJ(RK,s);}

var MONSTERS=[
 {ic:'🫧',nm:'슬라임',hp:34,atk:6,coin:180,xp:22},
 {ic:'🦉',nm:'작은 부엉이 몬스터',hp:46,atk:8,coin:240,xp:28},
 {ic:'🐚',nm:'조개 괴물',hp:58,atk:10,coin:320,xp:36},
 {ic:'🍄',nm:'버섯 몬스터',hp:44,atk:9,coin:260,xp:30},
 {ic:'🕷️',nm:'작은 거미',hp:40,atk:9,coin:230,xp:26},
 {ic:'🐗',nm:'멧돼지 새끼',hp:52,atk:9,coin:300,xp:32}
];

function careAvg(){
 try{var c=getJ('gdf_v66_care',{});var a=['hunger','energy','happy','health'].map(function(k){return Number(c[k])||0;});
  return Math.round(a.reduce(function(x,y){return x+y;},0)/4);}catch(e){return 0;}
}
function fridgeFood(){
 try{var a=getJ('gdf_v66_appl',{}).fridge||{};return (Number(a.food)||0)+(Number(a.meat)||0)+(Number(a.fish)||0);}catch(e){return 0;}
}
function takeFood(){
 try{var k='gdf_v66_appl';var a=getJ(k,{});var f=a.fridge||{};
  if((Number(f.food)||0)>0){f.food--;}else if((Number(f.meat)||0)>0){f.meat--;}else if((Number(f.fish)||0)>0){f.fish--;}else return false;
  setJ(k,a);return true;}catch(e){return false;}
}
function potionHw(){
 try{return Number((W.V68&&W.V68.potion&&W.V68.potion.counts)?W.V68.potion.counts().hw:0)||0;}catch(e){return 0;}
}
function maxHp(){var s=st();return 80+s.lv*12+Math.round(careAvg()*0.4);}
function heroAtk(){var s=st();var kl=1;try{kl=V.lv?V.lv():1;}catch(e){}return 14+s.lv*3+Math.round(careAvg()/12)+Math.floor(kl/8);}

function pushLog(s,arr){
 arr.forEach(function(x){s.log.unshift(x);});
 if(s.log.length>40)s.log.length=40;
}
function monLine(){return V.line?V.line('rpg_monster'):'';}

/* ── 한 판 전투 ── */
function battle(kind){
 var s=st();
 if(s.hp<0||s.hp>maxHp())s.hp=maxHp();
 /* 체력 물약 자동 연동 — HP가 35% 아래면 냉장고의 체력 물약을 한 병 마셔요 */
 if(s.hp < maxHp()*0.35 && potionHw()>0){
  try{if(W.V68&&W.V68.potion&&W.V68.potion.drink)W.V68.potion.drink('hw');}catch(e){}
  s.hp=Math.min(maxHp(),s.hp+Math.round(maxHp()*0.3));
  pushLog(s,['❤️ 냉장고의 체력 물약을 한 병 마셨어요 — HP가 회복됐어요!']);
 }
 var isBoss=(kind==='boss');
 var m=isBoss?{ic:'🐗',nm:'황금 멧돼지 보스',hp:120+s.lv*30,atk:10+s.lv*2,coin:1600+s.lv*90,xp:120+s.lv*10}:MONSTERS[Math.floor(Math.random()*MONSTERS.length)];
 var eat=false;
 if(!isBoss){eat=takeFood();}
 var atk=heroAtk()+(eat?6:0);
 var lines=[];
 lines.push(isBoss?(V.line('rpg_boss',0)||'🐗 황금 멧돼지 보스가 나타났다!'):(monLine()||(m.ic+' '+m.nm+' 등장!')));
 if(eat)lines.push('🍱 냉장고 도시락을 챙겨 먹고 출발! 공격력 +6');
 var mhp=Math.round(m.hp*(isBoss?1:1));
 var turns=0;
 while(s.hp>0&&mhp>0&&turns<30){
  turns++;
  var dmg=Math.max(1,atk+Math.floor(Math.random()*7)-3);
  mhp-=dmg;
  if(turns===1||isBoss)lines.push('⚔️ '+m.ic+' '+m.nm+'에게 '+dmg+' 피해!');
  if(mhp<=0)break;
  var md=Math.max(1,m.atk+Math.floor(Math.random()*5)-2);
  s.hp-=md;
  if(turns<=2||s.hp<=0)lines.push('💥 '+m.nm+'의 반격 — '+md+' 피해 (내 HP '+Math.max(0,s.hp)+')');
 }
 s.runs++;
 if(mhp<=0){
  s.kills++;if(isBoss)s.boss++;
  s.wins++;
  var coin=Math.round(m.coin*(1+(eat?0.15:0))),xpv=m.xp;
  try{V.addCoins(coin);V.addXp(xpv);}catch(e){}
  if(s.xp+xpv>=s.lv*100){s.xp+=xpv-s.lv*100;s.lv++;lines.push('🎉 레벨 업! 모험가 Lv.'+s.lv+' — 최대 HP·공격력이 올랐어요');}else s.xp+=xpv;
  if(isBoss){
   lines.push(V.line('rpg_boss',1)||'');
   lines.push(V.line('rpg_boss',3)||'');
   if(V.bagAdd)V.bagAdd('gem',2);
   else lines.push('');
  }else{
   /* 창고 작물 드롭 — 기존 창고(gdf_crop_stock)에 실제로 들어가요 */
   try{V.addSeed('lettuce',1);lines.push('🎁 창고에 상추 씨앗 +1 이 들어왔어요');}catch(e){}
  }
  lines.push('🪙 코인 +'+fmt(coin)+' · ⭐ 경험치 +'+fmt(xpv));
 }else{
  if(s.hp<0)s.hp=0;
  lines.push('😅 쓰러졌어요 — 페널티는 없어요. 잠시 쉬고 다시 출발해요! (HP 40% 회복)');
  s.hp=Math.max(1,Math.round(maxHp()*0.4));
 }
 s.log=[];
 pushLog(s,lines.filter(Boolean).reverse());
 sv(s);
 return {win:mhp<=0,isBoss:isBoss,name:m.nm,ic:m.ic};
}

/* ── 자동 사냥 ── */
var autoTimer=null;
function visible(){try{var sec=Q('v70rpg');if(!sec)return false;if(sec.hidden)return false;if(!sec.closest('[hidden]')&&sec.offsetParent===null)return false;return true;}catch(e){return false;}}
function autoStep(){
 var s=st();if(!s.auto)return;
 if(!visible())return;
 var r=battle('normal');
 render();
}
function setAuto(on){
 var s=st();s.auto=!!on;sv(s);
 if(autoTimer){clearInterval(autoTimer);autoTimer=null;}
 if(on){autoTimer=setInterval(autoStep,1100);toast('🤖 자동 사냥 시작! — HP가 낮으면 냉장고 체력 물약을 스스로 마셔요',3000);}
 else toast('⏸ 자동 사냥을 멈췄어요',2000);
 render();
}

function logHtml(s){
 if(!s.log.length)return '<p class="v70rpg-empty">⚔️ «탐험 시작»을 누르면 모험 기록이 여기에 쌓여요.</p>';
 return s.log.slice(0,14).map(function(x){return '<div class="v70rpg-log">'+esc(x)+'</div>';}).join('');
}
function render(){
 var body=Q('v70RpgBody');if(!body)return;
 var s=st();
 var mh=maxHp(),hp=(s.hp<0||s.hp>mh)?mh:s.hp;
 var pct=Math.max(0,Math.min(100,Math.round(hp/mh*100)));
 body.innerHTML='<div class="v70rpg-wrap">'+
  '<div class="v70rpg-hero">'+
   '<div class="v70rpg-av">🧝‍♀️</div>'+
   '<div class="v70rpg-heroinfo"><b>초록꿈 모험가 <span class="lv">Lv.'+s.lv+'</span></b>'+
    '<div class="v70rpg-bar"><i style="width:'+pct+'%"></i><span>HP '+fmt(hp)+' / '+fmt(mh)+'</span></div>'+
    '<div class="v70rpg-sub">⚔️ 공격력 '+heroAtk()+' · ❤️ 최대 HP '+fmt(mh)+' · 💚 주민 응원 +'+Math.round(careAvg()/12)+'</div>'+
   '</div></div>'+
  '<div class="v70rpg-chips">'+
   '<span>❤️ 체력 물약 <b>'+potionHw()+'</b></span>'+
   '<span>🍱 냉장고 도시락 <b>'+fridgeFood()+'</b></span>'+
   '<span>⚔️ 처치 <b>'+fmt(s.kills)+'</b></span>'+
   '<span>🐗 보스 <b>'+fmt(s.boss)+'</b></span>'+
   '<span>⭐ XP <b>'+fmt(s.xp)+'/'+fmt(s.lv*100)+'</b></span>'+
  '</div>'+
  '<div class="v70rpg-btns">'+
   '<button type="button" class="pri" data-v70rpgfight="normal">⚔️ 탐험 시작</button>'+
   '<button type="button" class="boss" data-v70rpgfight="boss">🐗 황금 멧돼지 보스전</button>'+
   '<button type="button" class="auto'+(s.auto?' on':'')+'" data-v70rpgauto="'+(s.auto?'0':'1')+'">'+(s.auto?'⏸ 자동 사냥 멈추기':'🤖 자동 사냥')+'</button>'+
  '</div>'+
  '<div class="v70rpg-logbox">'+logHtml(s)+'</div>'+
  '<p class="v70rpg-note">🍱 냉장고에 요리가 있으면 탐험할 때 하나 먹고 공격력 +6 · ❤️ HP가 35% 아래면 냉장고 체력 물약을 스스로 마셔요 · 🎁 이기면 코인·경험치와 창고 씨앗이 들어와요 · 페널티는 없어요.</p>'+
 '</div>';
}
D.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var f=t.closest('[data-v70rpgfight]');
 if(f){e.preventDefault();
  var s=st();
  if(s.auto){toast('🤖 자동 사냥 중이에요 — 멈추고 직접 해 보세요',2200);return;}
  var kind=f.dataset.v70rpgfight;
  if(kind==='normal'&&!st().runs){var l=V.line('rpg_start',0);if(l)toast(l,3000);}
  battle(kind);render();return;}
 var a=t.closest('[data-v70rpgauto]');
 if(a){e.preventDefault();setAuto(a.dataset.v70rpgauto==='1');return;}
},false);

W.V70Rpg=V.V70Rpg={render:render,battle:battle,state:st,setAuto:setAuto,maxHp:maxHp,heroAtk:heroAtk};
setInterval(function(){try{var s=st();if(s.auto&&autoTimer&&visible()){/* timer handles */}else if(s.auto&&!autoTimer){autoTimer=setInterval(autoStep,1100);} }catch(e){}},4000);
})();

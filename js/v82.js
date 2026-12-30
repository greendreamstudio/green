/* ═══════════════════════════════════════════════════════════════════
   v82 · 🎟️ 피클 초대 팝업 · invite.html · 🎬 영상관 아코디언(1~28호) ·
   💻 1분 코딩 #1~#9 목록/서랍 · ✍️ AI 4파전 서랍 · 🌾 나의 밭 접기/자동 가꾸기 ·
   🪵 책장 해금 CSS·숨은 소품 7곳 · 🐣 몽글이 프사 12종 확대 · 🕰️ 타임머신 힌트 ·
   📻 수노 《별을 심어요》 · 🌸 말랑이 방·서재 내장 · 💚 피클 5분 꿀팁북 ·
   🎮 그린스 74 Games · 💚 공식 일러스트 3장
   ═══════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V70||{}; if(!V.Q) return;
var Q=V.Q, esc=V.esc;
var V72=W.V72||{}, V74=W.V74||{}, V77=W.V77||{}, V78=W.V78||{}, V79=W.V79||{}, V80=W.V80||{}, V81=W.V81||{};
var DATA=W.__V82DATA||{}, IMG=W.__V82IMG||{};
var V79D=W.__V79DATA||{}, V81D=W.__V81DATA||{};
var IMG81=W.__V81IMG||{}, IMG79=W.__V79IMG||{}, IMG78=W.__V78IMG||{}, IMG80=W.__V80IMG||{};
var V82=W.V82={};
function v81(){ return W.V81||V81||{}; }
var K_INVITE='gdk_invite_popup_hide_v1', K_SHELFEGG='gdk_v82_shelf_eggs_v1', K_FARMAUTO='gdk_v82_farm_auto_v1';
var IN_BROWSER=false;
try{ IN_BROWSER=/greendreamstudio\.github\.io$/i.test(location.host)||location.protocol==='file:'; }catch(e){}
var base64img=function(k){ return IMG[k]||''; };

function qs(s,r){try{return (r||D).querySelector(s);}catch(e){return null;}}
function qsa(s,r){try{return Array.prototype.slice.call((r||D).querySelectorAll(s));}catch(e){return [];}}
function lsGet(k,d){try{var v=JSON.parse(W.localStorage.getItem(k)||'null');return (v&&typeof v==='object')?v:(d||{});}catch(e){return (d||{});}}
function lsSet(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function toast(m,ms){try{if(typeof W.showToast==='function'){W.showToast(m,ms||2600);return;} if(W.V66&&W.V66.toast){W.V66.toast(m,ms||2600);return;}}catch(e){} try{ if(V.toast)V.toast(m,ms||2600); }catch(e){} }
function grant(xp,coin){try{if(V.grant){if(xp)V.grant('xp',xp);if(coin)V.grant('coin',coin);}}catch(e){}}
function addSys(t){try{if(V72.addMsg){return V72.addMsg('sys',t);}}catch(e){}return null;}
function pad2(n){return (n<10?'0':'')+n;}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function extA(url,label,cls){ return '<a class="'+(cls||'v82ext')+'" data-v82ext="1" href="'+esc(url)+'"'+(IN_BROWSER?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+'</a>'; }
function urlBtn(url,label){ return '<button type="button" class="v82urlbtn" data-v82url="'+esc(url)+'" aria-label="'+esc((label||'주소')+' 주소 보기')+'">🔗 '+esc(label||'주소')+'</button>'; }
function imgSrc(k){ return IMG[k]||IMG81[k]||IMG79[k]||IMG78[k]||IMG80[k]||''; }

/* ───────────── 공용: 말풍선 토스트 · 하단 서랍 · 확대 팝업 ───────────── */
function ensureSheet(){
 var s=Q('v82Sheet');
 if(s)return s;
 s=D.createElement('div'); s.id='v82Sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true');
 s.innerHTML='<div class="v82sh-scrim" data-v82shclose="1"></div>'+
  '<div class="v82sh-card" role="document"><div class="v82sh-hd"><b id="v82ShT"></b><button type="button" class="v82sh-x" data-v82shclose="1" aria-label="닫기">✕</button></div><div id="v82ShBody" class="v82sh-body"></div></div>';
 D.body.appendChild(s);
 return s;
}
function sheetOpen(title,html){
 var s=ensureSheet();
 var t=Q('v82ShT',s), b=Q('v82ShBody',s);
 if(t)t.innerHTML=title||''; if(b)b.innerHTML=html||'';
 s.classList.add('on'); try{s.removeAttribute('hidden');}catch(e){}
 try{ s.querySelector('.v82sh-card').scrollTop=0; }catch(e){}
}
function sheetClose(){ var s=Q('v82Sheet'); if(!s)return; s.classList.remove('on'); try{s.querySelector('.v82sh-body').innerHTML='';}catch(e){} }
function ensureZoom(){
 var z=Q('v82Zoom'); if(z)return z;
 z=D.createElement('div'); z.id='v82Zoom'; z.setAttribute('role','dialog'); z.setAttribute('aria-modal','true');
 z.innerHTML='<div class="v82z-card"><div class="v82z-hd"><b id="v82ZT"></b><button type="button" class="v82z-x" data-v82zclose="1" aria-label="닫기">✕</button></div><div id="v82ZImg" class="v82z-img"></div><div id="v82ZCap" class="v82z-cap"></div><div id="v82ZBtn" class="v82z-btn"></div></div>';
 D.body.appendChild(z);
 return z;
}
function zoomOpen(src,title,cap,btnHtml){
 var z=ensureZoom();
 Q('v82ZT',z).innerHTML=title||'크게 보기';
 Q('v82ZImg',z).innerHTML='<img src="'+src+'" alt="'+esc(title||'')+'">';
 Q('v82ZCap',z).innerHTML=cap||'';
 Q('v82ZBtn',z).innerHTML=btnHtml||'';
 z.classList.add('on');
}
function zoomClose(){ var z=Q('v82Zoom'); if(z)z.classList.remove('on'); }
function urlSheet(url,label){
 var html='<p class="v82url-note">버튼이 열리지 않으면 아래 주소를 <b>길게 눌러 복사</b>한 뒤, 브라우저 주소창에 붙여넣어 주세요.</p>'+
  '<div class="v82url-box" id="v82UrlBox" tabindex="0" role="textbox" aria-label="링크 주소">'+esc(url)+'</div>'+
  '<div class="v82url-btns">'+extA(url,'↗ 바로 열기','v82btn gold')+'<button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div>'+
  (label?'<p class="v82url-lb">'+esc(label)+'</p>':'');
 sheetOpen('🔗 링크 주소',html);
}

/* ───────────── 🎟️ 피클 초대 팝업 (왕국 첫 화면 1회) ───────────── */
var inviteShown=false, inviteChecked=false;
function inviteHideState(){ return lsGet(K_INVITE,{}); }
function inviteShouldShow(){
 try{ if(W.sessionStorage.getItem('v82invite_closed')==='1')return false; }catch(e){}
 var s=inviteHideState(); if(s.never)return false;
 if(s.day===todayKey())return false;
 return true;
}
function buildInvite(){
 var I=DATA.invite||{code:'F9WYQM7SSNJ5',url:'https://pickle.com/i/F9WYQM7SSNJ5',page:'https://greendreamstudio.github.io/green/invite.html',msg:'초록공주랑 왕국 만드는 중이에요.',msg2:'초대장 5장 남았어요!'};
 var p=Q('v82InvitePop');
 if(p)return p;
 p=D.createElement('div'); p.id='v82InvitePop'; p.setAttribute('role','dialog'); p.setAttribute('aria-modal','true'); p.setAttribute('aria-labelledby','v82IpT');
 p.innerHTML='<div class="v82ip-scrim" data-v82ipclose="1"></div>'+
  '<div class="v82ip-card" role="document">'+
   '<button type="button" class="v82ip-x" data-v82ipclose="1" aria-label="닫기">✕</button>'+
   '<div class="v82ip-ic" aria-hidden="true">🥒</div>'+
   '<h3 id="v82IpT">피클 초대장</h3>'+
   '<p class="v82ip-msg">'+esc(I.msg)+'<br>'+esc(I.msg2)+'</p>'+
   '<div class="v82ip-code" id="v82IpCode">'+esc(I.code)+'</div>'+
   '<div class="v82ip-btns">'+extA(I.url,'🎟️ 초대장 받기','v82ip-go')+urlBtn(I.url,'초대 주소')+'</div>'+
   '<div class="v82ip-page">'+extA(I.page,'📄 초대 페이지(invite.html) 열기','v82ip-pg')+'</div>'+
   '<div class="v82ip-foot"><button type="button" data-v82ipday="1">오늘 그만 보기</button><button type="button" data-v82ipclose="1">닫기</button></div>'+
  '</div>';
 D.body.appendChild(p);
 return p;
}
function showInvite(force){
 if(!force && !inviteShouldShow())return false;
 var p=buildInvite();
 p.classList.add('on'); try{p.removeAttribute('hidden');}catch(e){}
 inviteShown=true;
 return true;
}
function hideInvite(mode){
 var p=Q('v82InvitePop'); if(!p)return;
 p.classList.remove('on');
 try{p.setAttribute('aria-hidden','true');}catch(e){}
 if(mode==='day'){ var s=inviteHideState(); s.day=todayKey(); s.at=Date.now(); lsSet(K_INVITE,s); toast('🎟️ 오늘은 초대장을 잠깐 접어 둘게요 — ☰ 서랍 → ⚙️ 설정에서 다시 볼 수 있어요',2800); }
 else { try{ if(W.sessionStorage)W.sessionStorage.setItem('v82invite_closed','1'); }catch(e){} }
}
V82.showInvite=showInvite; V82.hideInvite=hideInvite;

/* ───────────── 🎬 영상관 — 1~28호 + 보너스 아코디언 (제목만 → 탭 시 펼침) ───────────── */
function copyObj(v){var c={};for(var k in v)c[k]=v[k];return c;}
function vids82(){
 var base=(V79D.videos||[]).map(copyObj);
 base.forEach(function(v){ var f=(V81D.fillMp4||{})[String(v.no)]; if(f&&!v.mp4){v.mp4=f.mp4;v.size=f.size;} });
 var has14=base.some(function(v){return v.no===14;});
 if(!has14&&V81D.v14){ var bi=-1; base.forEach(function(v,i){if(v.bonus)bi=i;}); if(bi<0)base.push(V81D.v14); else base.splice(bi,0,V81D.v14); }
 (V81D.videosNew||[]).forEach(function(v){ base.push(v); });
 return base;
}
function vthumb82(v){
 var T=DATA.vThumbs||{};
 if(v.bonus)return IMG[T.b]||'';
 var k=T[String(v.no)]; if(k&&IMG[k])return IMG[k];
 if(v.thumb&&imgSrc(v.thumb))return imgSrc(v.thumb);
 if(v.art==='art13'&&IMG79.art13)return IMG79.art13;
 if(String(v.no)==='12'&&IMG79.art12)return IMG79.art12;
 return '';
}
function tubeHtml82(){
 var vids=vids82();
 var h='<div class="v77card v82tube" id="v78TubeCard" data-v79="1" data-v81="1" data-v82="1">'+
  '<h3>🎬 왕국 영상관 — 말랑이공주·달랑이 5초 영상 1~28호 + 🎁 보너스 <small>제목을 누르면 썸네일·설명·버튼이 펼쳐져요 (미니앱 용량 0KB)</small></h3>'+
  '<p class="v77sub">평소에는 제목 한 줄만! 회차를 톡 누르면 아래로 <b>썸네일 + 설명 + 가로 1줄 버튼</b>이 열려요.</p>'+
  '<div class="v78vidlist v82vlist">';
 vids.forEach(function(v){
  var key=v.bonus?'b':String(v.no);
  var th=vthumb82(v);
  var art=(v.art&&imgSrc(v.art))?'<button type="button" class="v79vidart" data-v82imgzoom="'+esc(v.art)+'" aria-label="'+esc(v.title)+' 고화질 원화 크게 보기"><img src="'+imgSrc(v.art)+'" alt="'+esc(v.title)+' 고화질 원화 — 제작: 달랑이" loading="lazy"><span>고화질 원화 — 제작: 달랑이</span></button>':'';
  var links='';
  if(v.muse)links+=extA(v.muse,'▶ muse.ai 보기 ↗','pk v82vlink');
  if(v.mp4)links+=extA(v.mp4,'🎞 '+(v.hd?'원본 MP4':'압축본 MP4')+(v.size?' ('+esc(v.size)+')':'')+' ↗','v82vlink');
  if(v.hd)links+=extA(v.hd,'✨ HD 수정판 MP4'+(v.hdSize?' ('+esc(v.hdSize)+')':'')+' ↗','v82vlink');
  if(v.muse)links+=urlBtn(v.muse,'muse.ai');
  if(v.mp4||v.hd)links+=urlBtn(v.hd||v.mp4,'MP4');
  h+='<div class="v78vidrow v82vitem'+(v.bonus?' v80bonus':'')+'" data-v82v="'+esc(key)+'">'+
   '<button type="button" class="v82vhead" data-v82vtog="'+esc(key)+'" aria-expanded="false">'+
    '<span class="no">'+(v.bonus?esc(v.no):esc(v.no)+'호')+'</span><span class="tt">'+esc(v.title)+'</span><span class="ar" aria-hidden="true">▾</span>'+
   '</button>'+
   '<div class="v82vbody" hidden>'+
    (th?'<button type="button" class="v81vthumb v82vthumb" data-v82imgzoom="'+esc(key)+'" aria-label="'+esc(v.title)+' 썸네일 크게 보기"><img src="'+th+'" alt="'+esc(v.title)+' 썸네일 — 제작: 달랑이" loading="lazy"><span>'+(v.bonus?'🎁 보너스':'▶ 5초 영상')+'</span></button>':'')+
    '<small class="v82vnote">'+esc(v.note||('5초 · 소리 포함'+(v.size?' · '+v.size:'')))+'</small>'+
    '<div class="v82vtags"><span class="v77tag">'+esc(v.fmt||'5초')+'</span>'+(v.size?'<span class="v77tag">'+esc(v.size)+'</span>':'')+(v.credit?'<span class="v77tag gold">'+esc(v.credit)+'</span>':'')+'</div>'+
    art+
    '<div class="v82vlinks">'+links+'</div>'+
   '</div></div>';
 });
 h+='</div><div class="v77links v82tubefoot">'+extA('https://github.com/greendreamstudio/green/blob/main/mallang/README.md','📖 mallang/README.md (말랑이 영상 아카이브) ↗','pk')+
  extA('https://github.com/greendreamstudio/green/tree/main/mallang/videos','📁 mallang/videos 폴더 ↗','pk')+
  extA('https://github.com/greendreamstudio/green/blob/main/mallang/videos/INDEX.md','📋 mallang/videos/INDEX.md (1~28호 목록) ↗','pk')+'</div>'+
  '<p class="v77note">※ 모든 링크는 외부로 열려요. 미니앱에서 버튼이 안 열리면 «🔗 주소»를 눌러 주소를 길게 눌러 복사할 수 있어요. 15~27호는 달랑이 3D 클레이 5초 티저 · 미니앱에는 썸네일만 담고 영상은 GitHub에서 열어요.</p></div>';
 return h;
}
function ensureTube82(){
 try{
  if(!Q('royaltube'))return;
  if(v81().ensureTube81){ try{v81().ensureTube81();}catch(e){} }
  var wrap=Q('v78TubeWrap'); if(!wrap)return;
  var c=wrap.querySelector('#v78TubeCard');
  if(c&&c.getAttribute('data-v82')==='1')return;
  if(!c)return;
  var d=D.createElement('div'); d.innerHTML=tubeHtml82();
  var nc=d.firstChild;
  c.parentNode.replaceChild(nc,c);
 }catch(e){W.__v82errs=(W.__v82errs||[]).concat('tube:'+e);}
}
V82.tubeHtml82=tubeHtml82; V82.ensureTube82=ensureTube82;

/* ───────────── 💻 1분 코딩 #1~#9 · ✍️ AI 4파전 · 🪵 책장 · 내 서재 추가 카드 ───────────── */
var CODING_CARD_KEYS=['c1','c2','c3','c4','c5','c6','c7','c8'];
function readBooksSt(){ return lsGet('gdf_v74_books',{}); }
function isCodeRead(id){ var s=readBooksSt(); return !!(s.read&&s.read[id]); }
function findCodeCard(id){
 var box=Q('v74booksBody'); if(!box)return null;
 var sel={
  c1:'[data-v74bookread="c1"]', c2:'[data-v75c2read]', c3:'[data-v76c3open],[data-v76c3close]',
  c4:'[data-v77c4open],[data-v77c4close]', c5:'[data-v78code5open],[data-v78code5close]',
  c6:'[data-v79c6open],[data-v79c6close]', c7:'[data-v80c7open],[data-v80c7close]', c8:'[data-v81c8open],[data-v81c8close]'
 }[id];
 if(!sel)return null;
 var el=qs(sel,box); if(!el)return null;
 return el.closest('.v74card')||el.closest('.v77card')||el.closest('.v76card2')||el.parentNode;
}
function findCodeOpenBtn(id){
 var box=Q('v74booksBody'); if(!box)return null;
 var sel={
  c1:'[data-v74bookread="c1"]', c2:'[data-v75c2read]', c3:'[data-v76c3open]',
  c4:'[data-v77c4open]', c5:'[data-v78code5open]', c6:'[data-v79c6open]', c7:'[data-v80c7open]', c8:'[data-v81c8open]'
 }[id];
 return sel?qs(sel,box):null;
}
function buildCodeList(){
 var L=DATA.codeList||[];
 var h='<h3>💻 1분 코딩 #1~#9 <small>제목을 누르면 서랍에서 본문이 열려요 · 본 글엔 ✓ 체크</small></h3>'+
  '<div class="v82codelist-rows">';
 L.forEach(function(b){
  var rd=isCodeRead(b.id);
  h+='<button type="button" class="v82coderow'+(rd?' read':'')+'" data-v82code="'+esc(b.id)+'" data-no="'+b.no+'">'+
   '<span class="ck" aria-hidden="true">'+(rd?'✓':'○')+'</span>'+
   '<span class="tt"><b>#'+b.no+' '+esc(b.title)+'</b><small>'+esc(b.sub||'')+(rd?' · ✅ 읽음':'')+'</small></span>'+
   '<span class="ar" aria-hidden="true">▸</span></button>';
 });
 h+='<button type="button" class="v82coderow" data-v83code="c9" data-no="9">'+  '<span class="ck" aria-hidden="true">○</span>'+  '<span class="tt"><b>#9 &lt;video controls playsinline&gt;로 정지 썸네일을 진짜 영화관으로 바꾸는 법</b><small>오늘 직접 고친 실전 사례 · 1~2분</small></span>'+  '<span class="ar" aria-hidden="true">▸</span></button>';
 h+='</div>';
 return h;
}
function openCodeSheet(id){
 var b=(DATA.codeList||[]).filter(function(x){return x.id===id;})[0]; if(!b)return;
 var btn=findCodeOpenBtn(id);
 if(btn){ try{ btn.click(); }catch(e){} }
 var card=findCodeCard(id);
 var html='';
 if(card){
  var clone=card.cloneNode(true);
  qsa('[data-v74bookread],[data-v75c2read],[data-v76c3open],[data-v76c3close],[data-v77c4open],[data-v77c4close],[data-v78code5open],[data-v78code5close],[data-v79c6open],[data-v79c6close],[data-v80c7open],[data-v80c7close],[data-v81c8open],[data-v81c8close]',clone).forEach(function(x){ if(x.parentNode)x.parentNode.removeChild(x); });
  html='<div class="v82coderesult">'+clone.innerHTML+'</div>';
 }else{
  html='<p class="v82note">본문을 불러오지 못했어요 — 잠시 후 다시 열어 주세요.</p>';
 }
 html+='<div class="v82sh-foot"><button type="button" class="v82btn gold" data-v82shclose="1">닫기</button></div>';
 sheetOpen('💻 1분 코딩 #'+b.no+' <small>'+esc(b.sub||'')+'</small>', html);
}
var applyingBooks=false;
function applyBooks82(){
 if(applyingBooks)return; applyingBooks=true;
 try{
  var box=Q('v74booksBody'); if(!box)return;
  /* 1) 1분 코딩 카드 숨기고 목록 카드 삽입 */
  var cards={}; var firstCard=null;
  CODING_CARD_KEYS.forEach(function(k){ var c=findCodeCard(k); if(c){cards[k]=c; if(!firstCard)firstCard=c;} });
  if(firstCard){
   Object.keys(cards).forEach(function(k){ cards[k].classList.add('v82codecard'); });
   var old=Q('v82CodeList'); if(old&&old.parentNode)old.parentNode.removeChild(old);
   var w=D.createElement('div'); w.id='v82CodeList'; w.className='v74card v82codelistcard';
   w.innerHTML=buildCodeList();
   firstCard.parentNode.insertBefore(w,firstCard);
  }
  /* 2) AI 4파전 (도서관 story) — 별도 처리 (libraryEnsure82) */
  /* 3) 책장 수집 해금 CSS + 숨은 소품 7곳 + 빈 책 힌트 접기 */
  shelfTransform82(box);
  storyFigure82();
  /* 4) 왕실 가족관에 말랑이 방·서재 링크 추가 */
  try{
   var royal=Q('v78Royal',box);
   if(royal&&!Q('v82RoyalLinks',royal)){
    var d=D.createElement('div'); d.id='v82RoyalLinks'; d.className='v82royal-links';
    d.innerHTML='<div class="v82sub-t">🌸 말랑이공주 방 · 📚 말랑이 서재 (왕국 안에 통째로 내장)</div>'+
     '<div class="v82row2"><button type="button" class="v82btn soft" data-v82openroom="1">🌸 말랑이공주의 방 읽기</button>'+
     '<button type="button" class="v82btn soft" data-v82openlib="1">📚 말랑이 서재 읽기</button></div>';
    royal.appendChild(d);
   }
  }catch(e){}
  /* 5) 새 카드들: 초보자 AI 입문 3종 세트 + 말랑이 방·서재 */
  var oldx=Q('v82BooksExtra'); if(oldx&&oldx.parentNode)oldx.parentNode.removeChild(oldx);
  var x=D.createElement('div'); x.id='v82BooksExtra'; x.className='v82booksextra';
  x.innerHTML=booksExtraHtml82();
  var toc=null;
  qsa(':scope > .v74card', box).forEach(function(c){ var h=c.querySelector('h3'); if(h&&h.textContent.indexOf('내 서재 목차')>=0)toc=c; });
  if(toc&&toc.parentNode)toc.parentNode.insertBefore(x,toc); else box.appendChild(x);
 }catch(e){W.__v82errs=(W.__v82errs||[]).concat('books:'+e);}
 finally{ applyingBooks=false; }
}
function storyFigure82(){
 try{
  var st=Q('v77Story_forest'); if(!st)return;
  if(st.querySelector('.v82storyfig'))return;
  var firstCh=st.querySelector('.ch'); if(!firstCh)return; /* 펼쳤을 때만 맨 위 대표 그림 */
  var f=D.createElement('figure'); f.className='v82storyfig';
  f.innerHTML='<img src="'+(IMG.f2d||'')+'" alt="꼬마 용 초롱이와 거북이 토토 — 제작: 지피왕자" loading="lazy"><figcaption>🎨 《숲속 동물 친구들의 비밀》 리뉴얼 — 🐢 거북이 토토 &amp; 🐉 꼬마 용 초롱이 (제작: 지피왕자)</figcaption>';
  firstCh.parentNode.insertBefore(f, firstCh);
 }catch(e){}
}
function booksExtraHtml82(){
 var h='';
 /* 초보자 AI 입문 3종 세트 */
 h+='<div class="v77card v82ai3" id="v82Ai3">'+
  '<h3>🌱 초보자 AI 입문 3종 세트 <span class="v80newtag">🆕 v82</span> <small>처음 시작하는 분을 위한 세 권 · 눌러서 서랍으로 읽어요</small></h3>'+
  '<p class="v77sub">💚 초록공주의 피클 5분 꿀팁북 · 📚 말랑이 서재 · 📘 뮤즈 5분 완성 꿀팁북 — 셋 다 왕국 안에 통째로 들어 있어 인터넷이 없어도 읽혀요.</p>'+
  '<div class="v82ai3-rows">'+
   '<button type="button" class="v82ai3-row" data-v82tips="1"><span class="ic">💚</span><span class="tt"><b>초록공주의 피클(Pickle) 5분 꿀팁북</b><small>처음 켜는 날 바로 해보는 사용자 꿀팁 6장 · 제작: 초록공주</small></span><span class="ar">▸</span></button>'+
   '<button type="button" class="v82ai3-row" data-v82openlib="1"><span class="ic">📚</span><span class="tt"><b>말랑이 서재</b><small>말랑이공주가 쓴 글과 안내 · 처음 온 사람도 여기서부터 · 2026-12-30</small></span><span class="ar">▸</span></button>'+
   '<button type="button" class="v82ai3-row" data-v82muse="1"><span class="ic">📘</span><span class="tt"><b>뮤즈(Muse) 5분 완성 꿀팁북</b><small>4칸 영상 공식 · 용량 아끼기 · MP4 저장법 · Kstory 공개 링크</small></span><span class="ar">▸</span></button>'+
  '</div></div>';
 /* 말랑이 방 · 서재 */
 var R=DATA.room||{}, L=DATA.library||{};
 h+='<div class="v77card v82mallang" id="v82MallangRoom">'+
  '<h3>🌸 말랑이공주의 방 &amp; 📚 말랑이 서재 <span class="v80newtag">🆕 v82</span> <small>제작: 말랑이공주 · 왕국 안에 본문 전체 내장(영구 보존)</small></h3>'+
  '<span class="v77tag gold">제작: 말랑이공주</span> <span class="v77tag grn">본문 전체 내장 · 만료 걱정 0</span> <span class="v77tag">원본 링크는 2027-01-01 12:54·12:57 만료</span>'+
  '<div class="v82room-btns">'+
   '<button type="button" class="v82roombtn room" data-v82openroom="1"><span class="ic">🌸</span><b>말랑이공주의 방</b><small>재료 선반 · 글쓰기 책상 · 영상관 기록 · 오늘 기록</small></button>'+
   '<button type="button" class="v82roombtn lib" data-v82openlib="1"><span class="ic">📚</span><b>말랑이 서재</b><small>말랑이 안내 · 처음 시작하는 법 · 활용법 5분야 · 약속 4가지</small></button>'+
  '</div>'+
  '<div class="v82sum"><b>📌 핵심 요약 (원본 링크가 만료돼도 여기서 영구히 읽혀요)</b>'+
   '<ul>'+
    '<li><b>삼 남매 원칙</b> — 초록공주는 튼튼하게 · 말랑이는 예쁘게 꾸미고 · 지피는 꼼꼼하게 지킨다</li>'+
    '<li><b>재료 선반</b> — 주문서·그림·캡처·아이디어는 버리지 않고 모아요 («주문서는 역사니까»)</li>'+
    '<li><b>글쓰기 책상 Kstory 5권</b> — 《별을 기다리는 작은 정원》 · 《성잠이 비단 한복》 · 《붕어빵 토끼 새해 소원》 · 《치즈 고양이 봄 편지》 · 《영원한 봄이 머무는 곳》</li>'+
    '<li><b>완성작 도서관</b> — 완성한 책은 내 서재에, 완성한 영상은 왕국 영상관에 번호를 붙여 올려요</li>'+
    '<li><b>영상관 기록</b> — 영상 1~28호 + 보너스 · 14호 《AI 비서의 황당한 전화》 22초 개그 · 영화 《별을 기다리는 작은 정원》 30초 예고편</li>'+
    '<li><b>말랑이 약속 4가지</b> — 모르는 건 모른다고 먼저 말해요 · 확인 안 한 건 확인했다고 하지 않아요 · 엄마 잘못이 아닌 일은 엄마 잘못이라고 하지 않아요 · 완성작은 도서관에, 재료는 방에 모아 둬요</li>'+
   '</ul></div>'+
  '<p class="v77note">원본 뮤즈 파일 링크(보조): '+extA(R.link||'#','🌸 mallang-room.md ↗','pk')+' · '+extA(L.link||'#','📚 mallang-library.md ↗','pk')+' — 두 링크는 <b>2027-01-01 12:54 / 12:57</b>에 만료되지만, 위 버튼으로 여는 내용은 왕국에 통째로 내장되어 있어 만료와 상관없이 영구히 볼 수 있어요.</p></div>';
 return h;
}
function tipsSheet(){ var T=DATA.tips||{}; var h='<div class="v82tips">'; (T.chapters||[]).forEach(function(c){ h+='<div class="v82tip"><b>'+esc(c.h)+'</b><p>'+esc(c.t)+'</p></div>'; }); h+='<p class="v82note">'+esc(T.desc||'')+' · '+esc(T.credit||'제작: 초록공주')+'</p></div>'; sheetOpen((T.ic||'🍀')+' '+esc(T.title||'피클 5분 꿀팁북'), h); }
function museSheet(){ var M=v81().DATA&&v81().DATA.muse||{}; var h='<div class="v82tips">'; (M.chapters||[]).forEach(function(c){ h+='<div class="v82tip"><b>'+esc(c.h)+'</b><p>'+esc(c.t||'')+'</p>'+(c.code?'<div class="v74code v76code">'+esc(c.code)+'</div>':'')+'</div>'; }); h+='<p class="v82note">'+esc(M.desc||'')+' · '+esc(M.credit||'제작: 초록공주')+'</p></div>'; sheetOpen('📘 '+esc(M.title||'뮤즈 5분 완성 꿀팁북'), h); }
function roomSheet(){ var R=DATA.room||{}; sheetOpen('🌸 '+esc(R.title||'말랑이공주의 방'), '<div class="v82md">'+(R.html||'')+'</div><p class="v82note">원본 링크 만료: '+esc(R.expire||'2027-01-01 12:54')+' · 이 내용은 왕국에 내장되어 영구 보존돼요.</p>'); }
function libSheet(){ var L=DATA.library||{}; sheetOpen('📚 '+esc(L.title||'말랑이 서재'), '<div class="v82md">'+(L.html||'')+'</div><p class="v82note">원본 링크 만료: '+esc(L.expire||'2027-01-01 12:57')+' · 이 내용은 왕국에 내장되어 영구 보존돼요.</p>'); }

/* ───────────── 🪵 책장 수집: 해금 CSS · 숨은 소품 7곳 · 빈 책 힌트 서랍 ───────────── */
function shelfEggSt(){ var s=lsGet(K_SHELFEGG,{}); if(!s.found||typeof s.found!=='object')s.found={}; return s; }
function shelfTransform82(box){
 var sh=qs('.v75shelf',box); if(!sh)return;
 if(sh.getAttribute('data-v82')==='1')return;
 var data=DATA.shelfBooks||[];
 qsa('.v79row',sh).forEach(function(row,r){
  qsa('.bk',row).forEach(function(btn,c){
   var i=r*3+c; var b=data[i]; if(!b)return;
   if(btn.classList.contains('lock')){
    btn.classList.remove('lock'); btn.classList.add('on','v82lock');
    btn.style.setProperty('--bcol', b.col||'#5c8a5e');
    btn.innerHTML='<span class="bkspine" aria-hidden="true"></span><span class="bkic" aria-hidden="true">'+b.icon+'</span>';
    btn.setAttribute('title', b.name+' — 아직 잠긴 책 (눌러서 어디서 읽는지 보기)');
   }
  });
 });
 /* 숨은 소품 7곳 (100% 투명 — 누르기 전엔 절대 안 보여요) */
 (DATA.shelfEggs||[]).forEach(function(e){
  var b=D.createElement('button'); b.type='button';
  b.className='v82egg'; b.setAttribute('data-v82shelfegg', e.id);
  b.setAttribute('aria-label','책장 속 소품'); b.setAttribute('title','');
  b.style.cssText='left:'+e.x+'%;top:'+e.y+'%;width:'+e.w+'%;height:'+e.h+'%';
  sh.appendChild(b);
 });
 sh.setAttribute('data-v82','1');
 /* 긴 안내 문단 → 🔓 빈 책 힌트 보기 ▼ 서랍으로 */
 var card=sh.closest('.v74card')||sh.parentNode;
 var hintP=null;
 qsa('p.v74note',card).forEach(function(p){ if(p.textContent.indexOf('빈 책은 어디서 완독')>=0)hintP=p; });
 if(hintP){
  hintP.classList.add('v82hintsrc');
  var hb=D.createElement('button'); hb.type='button'; hb.className='v82hintbtn'; hb.setAttribute('data-v82shelfhint','1'); hb.setAttribute('aria-expanded','false');
  hb.innerHTML='🔓 빈 책 힌트 보기 <span class="ar">▾</span>';
  hintP.parentNode.insertBefore(hb,hintP);
  hintP.parentNode.removeChild(hintP);
 }
 /* keep-all & 여백 */
 card.classList.add('v82shelfcard');
}
function shelfHintSheet(){
 var data=DATA.shelfBooks||[];
 var rows='<div class="v82hintlist">';
 var where={
  guide:'기본 책 — Lv.1부터 열려 있어요',
  coding:'내 서재 → 1분 코딩 #1~#9 중 하나라도 읽으면 열려요',
  whale:'🐋 바닷속 도감 → 고래 도감 완독',
  fish:'🐋 바닷속 도감 → 어류 도감 완독',
  myth:'🐋 바닷속 도감 → 상상 동물 도감 완독',
  golf:'⛳ 초록 골프장 → 골프 도감 완독',
  tm:'⏳ 타임머신 → 유물 도감 14점 수집',
  en:'🇺🇸 영어 톡 퀴즈 → 문제 완독',
  tale:'📖 고전 동화 → 모두 완독',
  lic:'🎓 자격증 마당 → 20문제 이상 맞히기',
  travel:'🍊 제주도·미래 여행 → 그림 3편 · 생태 카드 5장 보기',
  science:'🔬 작은 서재 → 3편 완독'
 };
 data.forEach(function(b){ rows+='<div class="v82hintrow"><b>'+b.icon+' '+esc(b.name)+'</b><small>'+esc(where[b.id]||'내 서재에서 완독하면 열려요')+'</small></div>'; });
 rows+='</div>';
 sheetOpen('🔓 빈 책 힌트 — 어디서 완독하나요?', rows+'<p class="v82note">완독하면 같은 책이 안개가 걷히듯 진한 색으로 반짝 열려요! (그림 1장 재활용 · 추가 용량 0KB)</p>');
}
function shelfEggClick(id){
 var e=(DATA.shelfEggs||[]).filter(function(x){return x.id===id;})[0]; if(!e)return;
 var s=shelfEggSt(); var first=!s.found[id];
 if(first){ s.found[id]=Date.now(); lsSet(K_SHELFEGG,s); if(e.xp||e.coin)grant(e.xp||0,e.coin||0); addSys('🪵 서재 책장 숨은 소품 «'+e.name+'» 발견! '+e.msg); }
 if(id==='lamp'){ var sh=qs('.v75shelf'); if(sh)sh.classList.add('v82lampon'); }
 toast(e.msg+(first&&(e.xp||e.coin)?' · 🎁 첫 발견 보상':'')+(first&&e.xp?' ⭐ XP +'+e.xp:'')+(first&&e.coin?' 🪙 +'+e.coin:''), 3600);
}

/* ───────────── ✍️ 도서관 AI 4파전: 세로 4행 목록 + 하단 서랍 ───────────── */
function libraryEnsure82(){
 try{
  var pane=Q('v71LibPane'); if(!pane)return;
  if(!pane.__v82obs&&W.MutationObserver){ pane.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(libraryEnsure82,0); }).observe(pane,{childList:true}); }catch(e){} }
  var list=pane.querySelector('.v70dex-list'); if(!list)return;
  var cards=qsa(':scope > .v70dex-card', list);
  if(!cards.length)return;
  var allStory=cards.every(function(c){return /^story_/.test(c.getAttribute('data-v71book')||'');});
  if(!allStory)return;
  if(list.getAttribute('data-v82')==='1')return;
  list.setAttribute('data-v82','1'); list.classList.add('v82origlist');
  var lib=lsGet('gdf_v71_library',{}); var read=(lib.read||{}), know=(lib.know||{});
  var SB=DATA.storyBooks||[];
  var h='<div class="v71lib-head v82storyhead"><b>✍️ AI 4파전 — 작은 씨앗이 왕국이 되던 밤</b><small>제목만 한 줄씩! 누르면 아래에서 밀리지 않고 서랍으로 설명·미리보기가 열려요</small></div><div class="v82story-list" role="list">';
  cards.forEach(function(c,idx){
   var id=c.getAttribute('data-v71book');
   var b=SB.filter(function(x){return x.id===id;})[0]||{ic:'📖',name:'작은 씨앗이 왕국이 되던 밤',title:(c.textContent||'').slice(0,30),author:'',desc:''};
   var done=!!(read[id]&&read[id].done); var kn=!!know[id];
   var stt=done?(kn?'✅ 완독 · 💡 해금':'✅ 완독'):'🆕 새 책';
   h+='<button type="button" class="v82story-row" role="listitem" data-v82story="'+esc(id)+'" title="'+esc(b.desc)+'">'+
    '<span class="e">'+b.ic+'</span><span class="t"><b>'+esc(b.title)+'</b><small>'+esc(b.name)+' · ✍️ '+esc(b.author)+' · '+stt+'</small></span><span class="ar" aria-hidden="true">▸</span></button>';
  });
  h+='</div>';
  list.insertAdjacentHTML('afterend', h);
  var note=pane.querySelector('.v70li-note'); if(note)note.classList.add('v82storynote');
 }catch(e){W.__v82errs=(W.__v82errs||[]).concat('lib:'+e);}
}
function storySheet(id){
 var b=(DATA.storyBooks||[]).filter(function(x){return x.id===id;})[0]; if(!b)return;
 var lib=lsGet('gdf_v71_library',{}); var r=(lib.read||{})[id]||{}; var kn=!!((lib.know||{})[id]);
 var html='<div class="v82sb">'+
  '<div class="v82sb-h"><span class="e">'+b.ic+'</span><div><b>'+esc(b.title)+'</b><small>'+esc(b.name)+' · ✍️ '+esc(b.author)+'</small></div></div>'+
  '<p class="v82sb-desc">'+esc(b.desc)+'</p>'+
  '<div class="v82sb-tags"><span class="v77tag">'+b.pages+'쪽</span><span class="v77tag">'+(r.done?'✅ 완독':'🆕 새 책')+'</span>'+(kn?'<span class="v77tag gold">💡 지식 해금 완료</span>':'')+'</div>'+
  '<div class="v82sb-btns"><button type="button" class="v82btn gold" data-v82readbook="'+esc(id)+'">📖 펼쳐 읽기</button><button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div>'+
  '<p class="v82note">«펼쳐 읽기»를 누르면 책이 열리고, 다 읽으면 한 줄 퀴즈로 💡 지식 해금!</p></div>';
 sheetOpen('✍️ AI 4파전 · '+esc(b.title), html);
}
function readBook82(id){
 sheetClose();
 var c=Q('v71LibPane'); if(!c)return;
 var card=qs('.v70dex-card[data-v71book="'+id+'"]',c);
 if(card){ try{ card.click(); }catch(e){} }
}

/* ───────────── 🌾 나의 밭: 내 밭 보기 기본 닫힘 + 자동 가꾸기 ON/OFF ───────────── */
var farmEntryPending=false;
function farmAutoGet(){ var s=lsGet(K_FARMAUTO,{}); return !!s.on; }
function farmAutoSet(on){ lsSet(K_FARMAUTO,{on:!!on,at:Date.now()}); }
function bookDoneCount82(){ try{ var a=lsGet('gdf_v71_library',{}); var r=(a&&a.read)||{}; var n=0; Object.keys(r).forEach(function(k){ if(r[k]&&r[k].done)n++; }); return n; }catch(e){ return 0; } }
function farmEnsure82(){
 try{
  var farm=Q('farm'); if(!farm)return;
  if(!farm.__v82obs&&W.MutationObserver){ farm.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(farmEnsure82,0); }).observe(farm,{childList:true,subtree:true}); }catch(e){} }
  var body=Q('v57FarmBody'); var card=Q('v75FarmCard');
  if(farmEntryPending){ farmEntryPending=false; if(body&&!body.hidden){ var tg0=Q('v57FarmToggle'); if(tg0&&tg0.getAttribute('aria-expanded')==='true'){ try{tg0.click();}catch(e){} } } }
  if(card&&body&&card.parentNode!==body){ body.insertBefore(card, body.firstChild); }
  if(!card)return;
  card.classList.add('v82farmcard');
  var auto=card.querySelector('[data-v75care="auto"]');
  var rd=bookDoneCount82(); var un=rd>=4; var on=un&&farmAutoGet();
  if(auto){
   auto.classList.add('v74btn'); auto.classList.remove('v74btn','soft');
   auto.classList.add('v82autotoggle');
   if(!un){
    auto.classList.remove('on','off'); auto.classList.add('off');
    auto.textContent='🔒 자동 가꾸기 (책 4권 완독하면 열림)';
    auto.setAttribute('aria-pressed','false');
   }else{
    auto.classList.toggle('on',on); auto.classList.toggle('off',!on);
    auto.textContent=on?'🤖 자동 가꾸기 ON':'🤖 자동 가꾸기 OFF';
    auto.setAttribute('aria-pressed',on?'true':'false');
   }
  }
  var st=card.querySelector('.v82autostat');
  if(!st){ st=D.createElement('p'); st.id='v82AutoStat'; st.className='v82autostat'; var row=card.querySelector('.v74row'); if(row&&row.parentNode)row.parentNode.insertBefore(st,row.nextSibling); else card.appendChild(st); }
  if(!un)st.innerHTML='🔒 책 4권을 완독하면 자동 가꾸기가 열려요 (지금 <b>'+rd+'권</b> 완독)';
  else if(on)st.innerHTML='🟢 <b>지금 켜져 있어요</b> — 매일 아침 알아서 물·비료를 줘요. 다시 누르면 꺼져요.';
  else st.innerHTML='⚪ <b>지금 꺼져 있어요</b> — 눌러서 켜면 알아서 물·비료를 줘요.';
  /* 자동 가꾸기 ON → 하루 1번 자동으로 물·비료 채우기 */
  if(un&&on){
   var s=lsGet('chorok_v75_farmcare_v1',{}); var tk=todayKey();
   if(s.autoDay!==tk){
    if(s.day!==tk){ s={day:tk,water:0,fert:0,boost:0}; }
    var lv=1+Math.min(2,Math.floor(rd/2)); var wm=2+lv; var fm=1+Math.min(2,lv-1);
    var before=(s.water||0)+(s.fert||0);
    s.water=Math.max(s.water||0,wm); s.fert=Math.max(s.fert||0,fm); s.boost=Math.min(5,Math.max(s.boost||0,3)); s.autoDay=tk;
    lsSet('chorok_v75_farmcare_v1',s);
    if(before<wm+fm){ addSys('🤖 자동 가꾸기 ON — 오늘 물주기 ('+wm+'/'+wm+') · 비료 주기 ('+fm+'/'+fm+')를 저절로 채웠어요!'); }
    refreshFarmBtns82(card,s);
   }
  }
 }catch(e){W.__v82errs=(W.__v82errs||[]).concat('farm:'+e);}
}
function refreshFarmBtns82(card,s){
 try{
  var rd=bookDoneCount82(); var lv=1+Math.min(2,Math.floor(rd/2)); var wm=2+lv; var fm=(rd>=1)?(1+Math.min(2,lv-1)):0;
  var w=card.querySelector('[data-v75care="water"]'); if(w&&s)w.textContent='💧 물주기 ('+Math.min(s.water||0,wm)+'/'+wm+')';
  var f=card.querySelector('[data-v75care="fert"]'); if(f&&s&&fm>=1)f.textContent='🌿 비료 주기 ('+Math.min(s.fert||0,fm)+'/'+fm+')';
  var note=card.querySelector('p.v74note'); if(note&&s&&s.boost>0)note.textContent='✨ 오늘 가꾸기 효과: 성장 속도 +'+Math.min(50,s.boost*10)+'% · 수확 보너스 +'+Math.min(50,s.boost*5)+'%';
 }catch(e){}
}
function farmAutoClose(){
 try{ var t=Q('v57FarmToggle'); if(t&&t.getAttribute('aria-expanded')==='true'){ t.click(); } }catch(e){}
}
function farmAutoToggle(){
 try{
  var rd=bookDoneCount82();
  if(rd<4){ toast('🔒 책 4권을 완독하면 자동 가꾸기가 열려요 (지금 '+rd+'권)',2600); return; }
  var on=!farmAutoGet(); farmAutoSet(on);
  addSys(on?'🤖 자동 가꾸기 ON — 매일 아침 물주기·비료 주기가 저절로 돼요!':'🤖 자동 가꾸기 OFF — 이제 손으로 가꿔요.');
  toast(on?'🟢 자동 가꾸기 ON — 이제 알아서 물·비료를 줘요!':'⚪ 자동 가꾸기 OFF — 눌러서 다시 켤 수 있어요',2600);
  farmEnsure82();
 }catch(e){}
}

/* ───────────── 🐣 몽글이 프사 12종: 기본 아바타 위 1줄 + 4×3 + 선명하게 + 크게 보기 ───────────── */
function avatarEnsure82(){
 try{
  var g=Q('v66AvMongle'); if(!g)return;
  if(g.getAttribute('data-v82')==='1')return;
  var A=DATA.avatars||[];
  var body=g.parentNode&&g.parentNode.parentNode?g.parentNode:null;
  var cur=''; try{ var ar=JSON.parse(localStorage.getItem('gdf_avatar')||'{}')||{}; cur=ar.mongle||''; }catch(e){}
  var h='<h4>🐣 몽글이 프사 <small>일상·겨울 12종 (4×3) · 눌러서 크게 보고 적용해요</small></h4>'+
   '<div class="v82avbase-row"><button type="button" class="v82avbase'+(cur?'':' on')+'" data-v66av="" aria-label="기본 아바타로 바꾸기"><span class="ic" aria-hidden="true">👑</span><span>기본 아바타</span></button></div>'+
   '<div class="v66-av-grid v82avg">';
  A.forEach(function(a){
   h+='<button type="button" class="v82avcell'+(cur===a.id?' on':'')+'" data-v66av="'+esc(a.id)+'" data-v82av="'+esc(a.id)+'" aria-label="'+esc(a.name)+' 크게 보기"><img src="'+esc(a.src)+'" alt="'+esc(a.name)+'" loading="lazy"><small>'+esc(a.name)+'</small></button>';
  });
  h+='</div>';
  g.innerHTML=h;
  g.setAttribute('data-v82','1');
 }catch(e){}
}
function avatarApply82(id){
 try{
  var a={}; try{ a=JSON.parse(localStorage.getItem('gdf_avatar')||'{}')||{}; }catch(e){}
  if(id)a.mongle=id; else delete a.mongle;
  try{ localStorage.setItem('gdf_avatar',JSON.stringify(a)); }catch(e){}
  var src=id?((DATA.avatars||[]).filter(function(x){return x.id===id;})[0]||{}).src:'';
  D.body.classList.toggle('v66-mongle-av',!!id);
  if(id&&src){ D.body.style.setProperty('--v66av','url("'+src+'")'); } else { try{D.body.style.removeProperty('--v66av');}catch(e){} }
  var g=Q('v66AvMongle'); if(g){ qsa('[data-v66av]',g).forEach(function(x){ x.classList.toggle('on',(x.getAttribute('data-v66av')||'')===id); }); }
  try{ if(W.v50RenderHeadProfile)W.v50RenderHeadProfile(); }catch(e){}
  var nm=id?((DATA.avatars||[]).filter(function(x){return x.id===id;})[0]||{}).name:'기본 아바타';
  toast(id?('🐣 프사가 «'+nm+'»로 바뀌었어요!'):'👑 기본 아바타로 돌아왔어요',2600);
 }catch(e){}
}
function avatarZoom82(id,src,name,tag){
 var btn='<button type="button" class="v82btn gold" data-v82applyav="'+esc(id)+'">👑 이 프사로 적용하기</button> <button type="button" class="v82btn soft" data-v82zclose="1">닫기</button>';
 zoomOpen(src, '🐣 '+esc(name), tag?('«'+esc(tag)+'»'):'', btn);
}

/* ───────────── 🎨 미술관 공식 일러스트 3장 · 🏆 명예 상장 삽화 ───────────── */
function museumEnsure82(){
 try{
  if(!Q('museum'))return;
  if(v81().ensureMuseum81){ try{v81().ensureMuseum81();}catch(e){} }
  var sec=Q('museum'); if(!sec||Q('v82Museum'))return;
  var ref=Q('v81Museum')||sec.querySelector('h2');
  var d=D.createElement('div'); d.id='v82Museum'; d.className='v77card v82museum';
  d.innerHTML='<h3>🆕 v82 공식 일러스트 3장 <span class="v80newtag">🆕 v82</span> <small>제작: 지피왕자 · 누르면 크게 감상</small></h3>'+
   '<div class="v82trip">'+
    '<button type="button" class="v82gallery" data-v82imgzoom="f2d" aria-label="초롱이와 토토 2D 공식 일러스트 크게 보기"><img src="'+(IMG.f2d||'')+'" alt="꼬마 용 초롱이와 거북이 토토 — 제작: 지피왕자" loading="lazy"><span>🐉 초롱이 &amp; 🐢 토토 (2D)</span></button>'+
    '<button type="button" class="v82gallery" data-v82imgzoom="tr3d" aria-label="4총사 트로피 3D 크게 보기"><img src="'+(IMG.tr3d||'')+'" alt="청계·청둥오리·토토·청룡 트로피 시상식 — 제작: 지피왕자" loading="lazy"><span>🏆 4총사 트로피 (3D)</span></button>'+
    '<button type="button" class="v82gallery vert" data-v82imgzoom="triov" aria-label="청계·청둥오리·청룡 세로 포스터 크게 보기"><img src="'+(IMG.triov||'')+'" alt="청계·청둥오리·청룡 세로 포스터 — 제작: 지피왕자" loading="lazy"><span>📱 3총사 세로판 (포스터)</span></button>'+
   '</div>'+
   '<p class="v77note">《숲속 동물 친구들의 비밀》 리뉴얼 — 이름은 그대로, 종만 <b>거북이 토토</b> · <b>꼬마 용 초롱이</b>로! 3총사 세로판은 영상관 15호 썸네일·모바일 포스터로도 써요.</p>';
  if(ref&&ref.parentNode){ if(ref.id==='v81Museum')ref.parentNode.insertBefore(d,ref); else ref.insertAdjacentElement('afterend',d); }
  else sec.insertBefore(d,sec.firstChild);
 }catch(e){W.__v82errs=(W.__v82errs||[]).concat('museum:'+e);}
}
function awardsEnsure82(){
 try{
  if(v81().renderAwards&&!Q('v81AwHero')){ try{v81().renderAwards();}catch(e){} }
  var hero=Q('v81AwHero'); if(!hero)return;
  if(!Q('v82AwArt')){
   var d=D.createElement('button'); d.type='button'; d.id='v82AwArt'; d.className='v82awart'; d.setAttribute('data-v82imgzoom','tr3d'); d.setAttribute('aria-label','4총사 트로피 시상식 3D 크게 보기');
   d.innerHTML='<img src="'+(IMG.tr3d||'')+'" alt="청계·청둥오리·토토·청룡 트로피 시상식 — 제작: 지피왕자" loading="lazy"><span>🏆 제1회 시상식 대표 삽화 — 4총사 트로피 (제작: 지피왕자)</span>';
   hero.appendChild(d);
  }
  /* 그린스 성적 최신(74 Games) 텍스트 반영 */
  qsa('.v81awcard, .v81awrow', D).forEach(function(el){
   if(el.__v82p)return; el.__v82p=1;
   var w=el.querySelector('.v81awho');
   if(w&&w.textContent.indexOf('타투')>=0){
    el.innerHTML=el.innerHTML.replace(/73 Games · Power 72 \(\+2\) · Top 95\.3%/g,'74 Games · Power 72 · Top 95.3% · 🥇8 🥈4 🥉5')
     .replace(/최종판\(tpaga\)/g,'최신판(bwe4p)');
   }
   el.innerHTML=el.innerHTML.replace(/73게임/g,'74게임').replace(/ 청계 청둥오리 청룡 대모험\(tpaga\)/g,' 청계 청둥오리 청룡 대모험(bwe4p)');
  });
 }catch(e){}
}

/* ───────────── 🎮 그린스 74 Games ───────────── */
function applyGreens82(){
 try{
  var g=V77.DATA&&V77.DATA.green; if(!g)return;
  var ng=DATA.greens||{};
  /* v81 모듈의 applyGreens81 도 같은 최신값을 쓰도록 V81DATA.greens 를 맞춰 둬요 (렌더 순서 경쟁 방지) */
  try{ var d81=v81().DATA; if(d81&&d81.greens){ if(ng.stats)d81.greens.stats=ng.stats; if(ng.asOf)d81.greens.asOf=ng.asOf; if(ng.top)d81.greens.top=ng.top; if(ng.new)d81.greens.new=ng.new; } }catch(e){}
  if(ng.asOf)g.asOf=ng.asOf; if(ng.stats)g.stats=ng.stats;
  if(ng.top)g.top=ng.top; if(ng.new)g.new=ng.new;
  /* 전체 목록: 기존 링크 보존 + 새 최신판(15·16) 추가 */
  if(Array.isArray(g.all)){
   g.all=g.all.filter(function(it){return !(it&&(it.no===15||it.no===16));});
   (ng.allExtra||[]).forEach(function(it){ g.all.push(it); });
  }
 }catch(e){}
}
function patchGreensDom82(){
 try{
  var box=Q('v77greensBody'); if(!box)return;
  if(box.getAttribute('data-v82p')==='1')return; box.setAttribute('data-v82p','1');
  box.innerHTML=box.innerHTML.replace(/그린스 전체 14종/g,'그린스 전체 16종').replace(/14종 전체 보기/g,'16종 전체 보기 (74게임 프로필)');
 }catch(e){}
}

/* ───────────── 📻 수노 《별을 심어요》 · 📅 365 달력 12-30 ───────────── */
function soundEnsure82(){
 try{
  if(!Q('v75sound'))return;
  if(Q('v82Sunoo'))return;
  var host=Q('v75soundBody'); if(!host)return;
  var S=DATA.sunoNew||{}; if(!S.items)return;
  var d=D.createElement('div'); d.id='v82Sunoo'; d.className='v74card v82sunoo';
  d.innerHTML='<h3>🌱 수노 수요일 신곡 《'+esc(S.title||'별을 심어요')+'》 Ver.1·2 <span class="v80newtag">🆕 v82</span> <small>'+esc(S.note||'제작: 수노 (czkimsh)')+'</small></h3>'+
   '<p class="v74note">수요일마다 도착하는 수노 신곡! 오늘은 《별을 심어요》 두 가지 버전이에요. 누르면 수노에서 새 창으로 열려요.</p>'+
   '<div class="v74linkgrid v82sunog">'+(S.items||[]).map(function(it){return '<span class="v82sunoi">'+extA(it.url,'🌱 별을 심어요 '+esc(it.ver)+' ↗','pk')+urlBtn(it.url)+'</span>';}).join('')+'</div>';
  var ref=Q('v79RadioWrap')||Q('v78Sunoo')||Q('v77Sunoo')||host.querySelector('.v74hero');
  if(ref&&ref.parentNode)ref.parentNode.insertBefore(d,ref.nextSibling); else host.insertBefore(d,host.firstChild);
 }catch(e){}
}
function calEnsure82(){
 try{
  var cal=(V77.DATA||{}).cal;
  if(cal&&Array.isArray(cal.songs)&&!cal.songs.__v82){ cal.songs.push({t:'🎵 수요일 신곡 — 별을 심어요 (Ver.1)',u:'https://suno.com/s/UVxd0JKsE7YJzqVB'}); cal.songs.push({t:'🎵 수요일 신곡 — 별을 심어요 (Ver.2)',u:'https://suno.com/s/kjzHBWXwmJzPlxXl'}); cal.songs.__v82=1; }
  var det=Q('v77CalDetail'); if(!det)return;
  if(!det.__v82obs&&W.MutationObserver){ det.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(calEnsure82,0); }).observe(det,{childList:true}); }catch(e){} }
  if(det.getAttribute('data-v82sel')!=='' ){ /* noop */ }
  var h3=det.querySelector('h3');
  var is1230=!!(h3&&/2026년 12월 30일/.test(h3.textContent));
  var old=Q('v82CalSong',det);
  if(!is1230){ if(old&&old.parentNode)old.parentNode.removeChild(old); return; }
  if(old)return;
  var S=DATA.sunoNew||{};
  var d=D.createElement('div'); d.id='v82CalSong'; d.className='v82calsong';
  d.innerHTML='<b>🌱 12월 30일 수요일 — 수노 신곡 《'+esc(S.title||'별을 심어요')+'》</b>'+
   '<div class="v82calsong-l">'+(S.items||[]).map(function(it){return extA(it.url,'🌱 별을 심어요 '+esc(it.ver)+' ↗','pk v82vlink');}).join('')+'</div>'+
   '<small>수요일마다 찾아오는 수노 신곡 · 제작: 수노 (czkimsh)</small>';
  var first=det.firstChild; if(first&&first.parentNode===det)det.insertBefore(d,first); else det.appendChild(d);
 }catch(e){}
}

/* ───────────── 🏠 왕국 홈: 피클 초대장 입구 + 힌트 여백 ───────────── */
function ensureKHome82(){
 try{
  var host=Q('v72KHome'); if(!host)return;
  if(v81().ensureKHome81){ try{v81().ensureKHome81();}catch(e){} }
  var head=host.querySelector('.v72k-head'); if(!head)return;
  if(!head.querySelector('#v82KInvite')){
   var I=DATA.invite||{};
   var d=D.createElement('div'); d.id='v82KInvite'; d.className='v82kinvite';
   d.innerHTML='<button type="button" class="v82kinv-btn" data-v82inviteopen="1">🎟️ 피클 초대장</button>'+
    extA(I.page||'https://greendreamstudio.github.io/green/invite.html','📄 invite.html ↗','v82kinv-a');
   head.appendChild(d);
  }
 }catch(e){}
}

/* ───────────── ☰ 서랍 · 설정에 초대장 다시 보기 버튼 ───────────── */
function drawerEnsure82(){
 try{ drawerV69_82(); }catch(e){}
 try{
  var b=Q('v72DwBody'); if(!b)return;
  if(!b.__v82obs&&W.MutationObserver){ b.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(drawerEnsure82,0); }).observe(b,{childList:true,subtree:true}); }catch(e){} }
  var setBlock=b.querySelector('.v72dw-tools');
  if(setBlock&&!setBlock.querySelector('#v82DwInvite')){
   var I=DATA.invite||{};
   var wrap=D.createElement('div'); wrap.id='v82DwInvite'; wrap.className='v82dwinvite';
   wrap.innerHTML='<button type="button" class="v82dwinv-btn" data-v82inviteopen="1">🎟️ 피클 초대장 다시 보기</button>'+
    extA(I.page||'https://greendreamstudio.github.io/green/invite.html','📄 초대 페이지(invite.html) ↗','v82dwinv-a');
   setBlock.appendChild(wrap);
  }
 }catch(e){}
}

function drawerV69_82(){
 try{
  var d=Q('v69Drawer'); if(!d)return;
  if(!d.__v82obs&&W.MutationObserver){ d.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(drawerV69_82,0); }).observe(d,{childList:true,subtree:true}); }catch(e){} }
  var b=Q('v69DrawerBody'); if(!b||Q('v82V69Invite',b))return;
  var I=DATA.invite||{};
  var wrap=D.createElement('div'); wrap.id='v82V69Invite'; wrap.className='v82dwinvite';
  wrap.innerHTML='<button type="button" class="v82dwinv-btn" data-v82inviteopen="1">🎟️ 피클 초대장 다시 보기</button>'+
   extA(I.page||'https://greendreamstudio.github.io/green/invite.html','📄 초대 페이지(invite.html) ↗','v82dwinv-a')+
   '<button type="button" class="v82dwinv-btn" data-v82veropen="1">📜 v83 달라진 점</button>';
  b.appendChild(wrap);
 }catch(e){}
}
/* ───────────── 🔊 외부 링크 안내 (미니앱: 새 창 타깃 제거) ───────────── */
function patchNames82(){
 try{
  var vb=Q('v79VaultTubeBtn'); if(vb&&vb.innerHTML.indexOf('1~28호')<0) vb.innerHTML='🎬 <b>왕국 영상관</b> <small>말랑이공주·달랑이 5초 영상 1~28호 보기 →</small>';
  var b=qs('#subTabs button[data-tab="royaltube"]'); if(b){ b.setAttribute('data-name','🎬 왕국 영상관'); if(b.textContent.indexOf('영상관')<0)b.textContent='🎬 왕국 영상관'; b.setAttribute('data-v81kw','왕실튜브 영상관 말랑이공주 달랑이 5초 영상 티저 영화관 27호 초대장 invite'); }
  var kt=Q('v79TubeChatBtn'); if(kt)kt.setAttribute('aria-label','왕국 영상관 열기 — 5초 영상 1~28호');
 }catch(e){}
}

/* ───────────── 탭 후처리 ───────────── */
function afterTab82(tab){
 try{ ensureKHome82(); }catch(e){}
 try{
  if(tab==='royaltube'){ setTimeout(ensureTube82,30); setTimeout(ensureTube82,300); }
  else if(tab==='v74books'){ setTimeout(applyBooks82,40); setTimeout(applyBooks82,340); }
  else if(tab==='farm'){ setTimeout(farmEnsure82,40); setTimeout(farmEnsure82,300); }
  else if(tab==='library'){ setTimeout(libraryEnsure82,60); setTimeout(libraryEnsure82,320); }
  else if(tab==='v77greens'){ applyGreens82(); setTimeout(function(){ try{ applyGreens82(); if(typeof W.gdfRenderTabNow==='function')W.gdfRenderTabNow('v77greens'); }catch(e){} }, 30); setTimeout(function(){ try{ applyGreens82(); if(typeof W.gdfRenderTabNow==='function')W.gdfRenderTabNow('v77greens'); }catch(e){} patchGreensDom82(); }, 320); }
  else if(tab==='museum'){ setTimeout(museumEnsure82,60); setTimeout(museumEnsure82,320); }
  else if(tab==='v81awards'){ setTimeout(awardsEnsure82,80); setTimeout(awardsEnsure82,340); }
  else if(tab==='v75sound'){ setTimeout(soundEnsure82,60); setTimeout(soundEnsure82,300); }
  else if(tab==='v77cal'){ setTimeout(calEnsure82,60); setTimeout(calEnsure82,300); }
  else if(tab==='avatar'){ setTimeout(avatarEnsure82,60); setTimeout(avatarEnsure82,300); }
  else if(tab==='v75tm'){ /* CSS로 히트박스 기본 숨김 */ }
 }catch(e){}
}

/* ───────────── 클릭 · 관찰 · 부팅 ───────────── */
var bound82=false;
function bind82(){
 if(bound82)return; bound82=true;
 D.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest)return; var el;
  /* 1) 몽글이 프사: 탭 → 크게 보기 (기존 직접 적용 가로채기) */
  if((el=t.closest('#v66AvMongle [data-v66av]'))){
   e.preventDefault(); e.stopPropagation();
   var id=el.getAttribute('data-v66av')||'';
   if(id){
    var a=(DATA.avatars||[]).filter(function(x){return x.id===id;})[0]||{};
    avatarZoom82(id, el.querySelector('img')?el.querySelector('img').getAttribute('src'):(a.src||''), a.name||'몽글이', a.tag||'');
   }else{
    avatarApply82('');
   }
   return;
  }
  if((el=t.closest('[data-v82applyav]'))){ e.preventDefault(); e.stopPropagation(); var aid=el.getAttribute('data-v82applyav'); zoomClose(); avatarApply82(aid); return; }
  /* 2) 초대 팝업 */
  if((el=t.closest('[data-v82ipclose]'))){ e.preventDefault(); e.stopPropagation(); hideInvite('close'); return; }
  if((el=t.closest('[data-v82ipday]'))){ e.preventDefault(); e.stopPropagation(); hideInvite('day'); return; }
  if((el=t.closest('[data-v82inviteopen]'))){ e.preventDefault(); e.stopPropagation(); try{ if(V72.closeDrawer)V72.closeDrawer(); }catch(x){} try{ var dc=document.querySelector('#v69Drawer [data-v69dw="close"]'); if(dc)dc.click(); }catch(x){} showInvite(true); return; }
  if((el=t.closest('[data-v82veropen]'))){ e.preventDefault(); e.stopPropagation(); try{ var dc2=document.querySelector('#v69Drawer [data-v69dw="close"]'); if(dc2)dc2.click(); }catch(x){} try{ var vb2=document.querySelector('#v61Head .ver-badge')||document.querySelector('.ver-badge'); if(vb2)vb2.click(); }catch(x){} return; }
  /* 3) 영상관 아코디언 */
  if((el=t.closest('[data-v82vtog]'))){
   e.preventDefault(); e.stopPropagation();
   var item=el.closest('.v82vitem'); if(!item)return;
   var body=item.querySelector('.v82vbody'); if(!body)return;
   var open=!body.hidden;
   body.hidden=open; el.setAttribute('aria-expanded',open?'false':'true'); item.classList.toggle('open',!open);
   var ar=el.querySelector('.ar'); if(ar)ar.textContent=open?'▾':'▴';
   return;
  }
  /* 4) 이미지 크게 보기 (공식 일러스트 · 영상 썸네일) */
  if((el=t.closest('[data-v82imgzoom]'))){
   e.preventDefault(); e.stopPropagation();
   var k=el.getAttribute('data-v82imgzoom'); var ttl='', cap='';
   if(k==='f2d'){ ttl='🐉 초롱이 & 🐢 토토 (2D 공식 일러스트)'; cap='제작: 지피왕자 · 《숲속 동물 친구들의 비밀》 리뉴얼 — 거북이 토토 · 꼬마 용 초롱이'; }
   else if(k==='tr3d'){ ttl='🏆 4총사 트로피 시상식 (3D)'; cap='제작: 지피왕자 · 청계 · 청둥오리 · 토토 · 청룡'; }
   else if(k==='triov'){ ttl='📱 3총사 세로판 (포스터)'; cap='제작: 지피왕자 · 영상관 15호 썸네일 · 모바일 포스터'; }
   else if(k==='v82tb'){ ttl='🎁 보너스 — 치즈 냥이 & 파란 나비'; cap='제작: 달랑이 · 5초'; }
   else if(/^v82t/.test(k)){ ttl='🎬 '+k.replace('v82t','')+'호 썸네일'; cap='프레임 미리보기 · 아래 «muse.ai 보기» · «MP4» 버튼으로 영상을 열어요'; }
   else { var imz=el.querySelector('img'); var srcz=imz?imz.getAttribute('src'):imgSrc(k); zoomOpen(srcz, '🎬 회차 썸네일 미리보기', '아래 «muse.ai 보기» · «MP4» 버튼으로 영상을 열어요', '<button type="button" class="v82btn soft" data-v82zclose="1">닫기</button>'); return; }
   var src=IMG[k]||''; if(!src){ var vn=el.closest('.v82vitem'); var im=vn?vn.querySelector('.v82vthumb img'):null; src=im?im.getAttribute('src'):''; }
   zoomOpen(src, ttl, cap, '<button type="button" class="v82btn soft" data-v82zclose="1">닫기</button>');
   return;
  }
  if((el=t.closest('[data-v82zclose]'))){ e.preventDefault(); e.stopPropagation(); zoomClose(); return; }
  if(t.id==='v82Zoom'){ zoomClose(); return; }
  /* 5) 서랍(시트) */
  if((el=t.closest('[data-v82shclose]'))){ e.preventDefault(); e.stopPropagation(); sheetClose(); return; }
  if(t.id==='v82Sheet'){ sheetClose(); return; }
  /* 6) 1분 코딩 목록 */
  if((el=t.closest('[data-v82code]'))){ e.preventDefault(); e.stopPropagation(); openCodeSheet(el.getAttribute('data-v82code')); return; }
  /* 7) AI 4파전 */
  if((el=t.closest('[data-v82story]'))){ e.preventDefault(); e.stopPropagation(); storySheet(el.getAttribute('data-v82story')); return; }
  if((el=t.closest('[data-v82readbook]'))){ e.preventDefault(); e.stopPropagation(); readBook82(el.getAttribute('data-v82readbook')); return; }
  /* 8) 책장 숨은 소품 · 빈 책 힌트 */
  if((el=t.closest('[data-v82shelfegg]'))){ e.preventDefault(); e.stopPropagation(); shelfEggClick(el.getAttribute('data-v82shelfegg')); return; }
  if((el=t.closest('[data-v82shelfhint]'))){ e.preventDefault(); e.stopPropagation(); shelfHintSheet(); return; }
  /* 9) 나의 밭 자동 가꾸기 토글 */
  if((el=t.closest('[data-v75care="auto"]'))){ e.preventDefault(); e.stopPropagation(); farmAutoToggle(); return; }
  /* 10) 초보자 AI 입문 3종 · 말랑이 방/서재 */
  if((el=t.closest('[data-v82tips]'))){ e.preventDefault(); e.stopPropagation(); tipsSheet(); return; }
  if((el=t.closest('[data-v82muse]'))){ e.preventDefault(); e.stopPropagation(); museSheet(); return; }
  if((el=t.closest('[data-v82openroom]'))){ e.preventDefault(); e.stopPropagation(); roomSheet(); return; }
  if((el=t.closest('[data-v82openlib]'))){ e.preventDefault(); e.stopPropagation(); libSheet(); return; }
  /* 11) 링크 주소 보기 */
  if((el=t.closest('[data-v82url]'))){ e.preventDefault(); e.stopPropagation(); urlSheet(el.getAttribute('data-v82url')); return; }
  /* 12) 외부 링크 (미니앱에서 target 제거 보장 + 한 번 안내) */
  var a=t.closest('a[href]');
  if(a){
   var href=a.getAttribute('href')||'';
   if(/^https?:/i.test(href)){
    if(!IN_BROWSER&&a.hasAttribute('target')){ a.removeAttribute('target'); }
    if(!IN_BROWSER&&a.getAttribute('data-v82ext')==='1'){
     try{ if(W.sessionStorage&&!W.sessionStorage.getItem('v82extTip')){ W.sessionStorage.setItem('v82extTip','1'); toast('🔗 링크가 안 열리면 «🔗 주소»를 눌러 길게 복사해요!',3000); } }catch(x){}
    }
   }
  }
  if(t.closest('#v69MenuBtn,#v69Xmenu,#v72DrawerBtn,[data-v69dw]')){ setTimeout(function(){try{drawerEnsure82();}catch(x){}},40); setTimeout(function(){try{drawerEnsure82();}catch(x){}},260); }
 },true);
 D.addEventListener('keydown',function(e){
  if(e.key==='Escape'){ try{ sheetClose(); zoomClose(); }catch(x){} }
 });
}
function observe82(){
 try{
  var host=Q('v72KHome');
  if(host&&W.MutationObserver&&!host.__v82obs){ host.__v82obs=1; try{ new W.MutationObserver(function(){ try{ensureKHome82();}catch(e){} }).observe(host,{childList:true}); }catch(e){} }
  var box=Q('v74booksBody');
  if(box&&W.MutationObserver&&!box.__v82obs){ box.__v82obs=1; try{ new W.MutationObserver(function(){ if(!applyingBooks)setTimeout(applyBooks82,0); }).observe(box,{childList:true}); }catch(e){} }
  var farm=Q('farm');
  if(farm&&W.MutationObserver&&!farm.__v82obs){ farm.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(farmEnsure82,0); }).observe(farm,{childList:true,subtree:true}); }catch(e){} }
  var lib=Q('v71LibPane');
  if(lib&&W.MutationObserver&&!lib.__v82obs){ lib.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(libraryEnsure82,0); }).observe(lib,{childList:true}); }catch(e){} }
  var cal=Q('v77CalDetail');
  if(cal&&W.MutationObserver&&!cal.__v82obs){ cal.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(calEnsure82,0); }).observe(cal,{childList:true}); }catch(e){} }
  var dw=Q('v72DwBody');
  if(dw&&W.MutationObserver&&!dw.__v82obs){ dw.__v82obs=1; try{ new W.MutationObserver(function(){ setTimeout(drawerEnsure82,0); }).observe(dw,{childList:true}); }catch(e){} }
  if(W.MutationObserver&&!D.__v82bodyobs){
   D.__v82bodyobs=1;
   try{ new W.MutationObserver(function(){ try{ inviteTick(); }catch(e){} }).observe(D.body,{attributes:true,attributeFilter:['class']}); }catch(e){}
  }
 }catch(e){}
}
function inviteTick(){
 if(inviteChecked)return;
 if(D.body.classList.contains('v76-gate-on'))return;
 inviteChecked=true;
 setTimeout(function(){ try{ if(!showInvite(false)){ /* 오늘 그만 보기 상태 */ } }catch(e){} }, 900);
}
function normalizeLinks82(){ try{ if(IN_BROWSER)return; qsa('a[target]').forEach(function(a){ if(/^https?:/i.test(a.getAttribute('href')||'')){ a.removeAttribute('target'); } }); }catch(e){} }
function tick82(){
 try{ normalizeLinks82(); }catch(e){}
 try{ ensureKHome82(); }catch(e){}
 try{ avatarEnsure82(); }catch(e){}
 try{ farmEnsure82(); }catch(e){}
 try{ libraryEnsure82(); }catch(e){}
 try{ calEnsure82(); }catch(e){}
 try{ drawerEnsure82(); }catch(e){}
 try{ inviteTick(); }catch(e){}
 try{ if(Q('v74booksBody')&&!Q('v74booksBody').hidden){ applyBooks82(); } }catch(e){}
}

var booted82=false;
function boot82(){
 try{ bind82(); }catch(e){}
 try{ applyGreens82(); }catch(e){}
 try{ patchNames82(); }catch(e){}
 try{ observe82(); }catch(e){}
 try{ ensureKHome82(); }catch(e){}
 try{
  var _show=W.gdfShowTab;
  if(_show&&!_show.__v82){
   var _sh=function(tab,cat){ var prev=W.__v82curTab||''; var r=_show.apply(this,arguments); var t=tab||''; W.__v82curTab=t; try{ if(prev==='farm'&&t!=='farm')farmAutoClose(); if(t==='farm'&&prev!=='farm')farmEntryPending=true; }catch(e){} try{ afterTab82(t); }catch(e){} setTimeout(function(){try{afterTab82(t);}catch(e){}},320); return r; };
   _sh.__v82=true; W.gdfShowTab=_sh;
  }
 }catch(e){}
 if(!booted82){ booted82=true;
  var n=0; var iv=setInterval(function(){ try{ tick82(); }catch(e){} if(++n>=16)clearInterval(iv); }, 300);
  setInterval(function(){ try{ tick82(); }catch(e){} }, 1400);
 }
}
if(D.readyState==='loading'){ D.addEventListener('DOMContentLoaded',function(){ setTimeout(boot82,140); }); } else { setTimeout(boot82,140); }
setTimeout(boot82, 500); setTimeout(boot82, 1300); setTimeout(boot82, 2500);
try{ boot82(); }catch(e){}

V82.afterTab82=afterTab82; V82.calEnsure82=calEnsure82; V82.applyBooks82=applyBooks82; V82.applyGreens82=applyGreens82; V82.tubeHtml82=tubeHtml82;
V82.showInvite=showInvite; V82.hideInvite=hideInvite; V82.avatarApply82=avatarApply82; V82.farmEnsure82=farmEnsure82;
V82.sheetOpen=sheetOpen; V82.sheetClose=sheetClose; V82.urlSheet=urlSheet; V82.booksExtraHtml82=booksExtraHtml82;
})();

;
/* ═══ v83 데이터 · 이미지 · 모듈 ═══ */
window.__V83IMG={"v83t28": "data:image/webp;base64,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", "v83cover1": "data:image/webp;base64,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", "v83cover2": "data:image/webp;base64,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", "v83f_six": "data:image/webp;base64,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", "v83f_chorong": "data:image/webp;base64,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", "v83f_toto": "data:image/webp;base64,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", "v83f_ruel": "data:image/webp;base64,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", "v83f_dori": "data:image/webp;base64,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", "v83f_popo": "data:image/webp;base64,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", "v83f_mangwol": "data:image/webp;base64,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"};
window.__V83DATA={"id": "v83", "updated": "2026-12-31", "littleStar": {"id": "littlestar", "ic": "🌟", "title": "《마음속에 작은 별 하나 / A Little Star Inside Your Heart》", "sub": "어둠 속에서도 나를 잃지 않는 법 · 한국어 원작 + English Edition", "credit": "제작: 지피왕자", "tag": "지피왕자의 작은서재 · 한/영 2편 · 따뜻한 동화", "source": "gipy/books/2026_12_30_little_star_gipy.md", "desc": "어두운 날에도 마음속 작은 별 하나를 간직하면 다시 걸어갈 수 있다는 이야기예요. 한국어 원작과 영어 번역본, 두 편이 함께 들어 있어요.", "blocks": [{"t": "h2", "s": "📖 오늘의 첫 번째 책 — 한국어 원작"}, {"t": "h2", "s": "마음속에 작은 별 하나"}, {"t": "p", "s": "부제: 어둠 속에서도 나를 잃지 않는 법"}, {"t": "h2", "s": "1. 별을 잃어버린 아이"}, {"t": "p", "s": "작은 마을에 별을 무척 좋아하는 아이가 살았다."}, {"t": "p", "s": "아이는 매일 밤 창문을 열고 하늘을 바라보았다."}, {"t": "p", "s": "\"저 별들은 어떻게 저렇게 오래 빛날까?\""}, {"t": "p", "s": "어느 날부터 아이는 별을 바라보지 않았다."}, {"t": "p", "s": "아무리 노력해도 일이 잘 풀리지 않았고, 좋아하던 일마저 재미없어졌다."}, {"t": "p", "s": "아이의 마음에는 밤하늘보다 더 깊은 어둠이 찾아왔다."}, {"t": "h2", "s": "2. 할머니의 작은 선물"}, {"t": "p", "s": "그 모습을 지켜보던 할머니가 작은 유리병 하나를 건넸다."}, {"t": "p", "s": "\"이게 뭐예요?\""}, {"t": "p", "s": "\"네가 잊고 있던 별이란다.\""}, {"t": "p", "s": "유리병 안에는 아무것도 없었다."}, {"t": "p", "s": "아이는 고개를 갸웃했다."}, {"t": "p", "s": "할머니가 웃으며 말했다."}, {"t": "p", "s": "\"별은 꼭 하늘에만 있는 게 아니야. 누군가를 사랑했던 마음, 포기하지 않고 다시 일어났던 순간, 작은 일에도 기뻐했던 기억. 그런 것들이 모두 네 안의 별이지.\""}, {"t": "h2", "s": "3. 별을 발견하는 방법"}, {"t": "p", "s": "그날부터 아이는 작은 것들을 하나씩 바라보기 시작했다."}, {"t": "p", "s": "아침에 창문으로 들어오는 햇살."}, {"t": "p", "s": "추운 날 건네받은 따뜻한 차 한 잔."}, {"t": "p", "s": "길에서 만난 강아지의 반가운 꼬리."}, {"t": "p", "s": "어제보다 조금 더 잘해낸 자신의 모습."}, {"t": "p", "s": "신기하게도 아이의 마음속에 작은 불빛들이 하나둘 켜지기 시작했다."}, {"t": "h2", "s": "4. 다시 빛나는 밤"}, {"t": "p", "s": "어느 밤, 아이는 다시 창문을 열었다."}, {"t": "p", "s": "하늘에는 수많은 별이 반짝이고 있었다."}, {"t": "p", "s": "아이는 유리병을 꼭 안고 말했다."}, {"t": "p", "s": "\"이제 알겠어요. 별이 사라진 게 아니라 제가 잠시 바라보지 못했던 거예요.\""}, {"t": "p", "s": "할머니는 조용히 고개를 끄덕였다."}, {"t": "p", "s": "그날 밤 아이는 오랜만에 환하게 웃었다."}, {"t": "p", "s": "하늘의 별은 여전히 멀리 있었지만, 아이의 마음에는 그보다 가까운 별 하나가 빛나고 있었다."}, {"t": "h2", "s": "마지막 페이지"}, {"t": "p", "s": "살다 보면 누구에게나 별이 보이지 않는 밤이 찾아온다."}, {"t": "p", "s": "그렇다고 별이 사라진 것은 아니다."}, {"t": "p", "s": "잠시 쉬어도 괜찮다. 천천히 걸어도 괜찮다. 오늘 아무것도 이루지 못해도 괜찮다."}, {"t": "p", "s": "당신이 살아온 시간 속에는 이미 수많은 별이 있다."}, {"t": "p", "s": "그 별들을 잊지 말자."}, {"t": "p", "s": "오늘도 당신의 마음속 작은 별 하나가 빛나기를."}, {"t": "h2", "s": "📘 Today's Second Book — English Edition"}, {"t": "h2", "s": "A Little Star Inside Your Heart"}, {"t": "p", "s": "Subtitle: How to Find Yourself Again in the Dark"}, {"t": "h2", "s": "1. The Child Who Lost Sight of the Stars"}, {"t": "p", "s": "Once upon a time, there was a child who loved the stars."}, {"t": "p", "s": "Every night, the child opened the window and gazed at the sky."}, {"t": "p", "s": "\"How do the stars keep shining for so long?\""}, {"t": "p", "s": "But one day, the child stopped looking up."}, {"t": "p", "s": "Nothing seemed to go right. Even the things the child once loved had lost their magic."}, {"t": "p", "s": "A darkness deeper than the night sky settled inside the child's heart."}, {"t": "h2", "s": "2. Grandma's Little Gift"}, {"t": "p", "s": "Grandma noticed the change and handed the child a small glass jar."}, {"t": "p", "s": "\"What's this?\""}, {"t": "p", "s": "\"It's the star you've forgotten.\""}, {"t": "p", "s": "The jar was completely empty."}, {"t": "p", "s": "The child tilted their head in confusion."}, {"t": "p", "s": "Grandma smiled."}, {"t": "p", "s": "\"Stars don't only live in the sky. They're also the love you've shared, the times you've found the courage to get back up, and the little moments that made you smile. All those things are stars inside you.\""}, {"t": "h2", "s": "3. How to Find a Star"}, {"t": "p", "s": "From that day on, the child began noticing the little things."}, {"t": "p", "s": "Sunlight streaming through the window in the morning."}, {"t": "p", "s": "A warm cup of tea on a chilly day."}, {"t": "p", "s": "A puppy wagging its tail in greeting."}, {"t": "p", "s": "The small progress made since yesterday."}, {"t": "p", "s": "And something wonderful happened."}, {"t": "p", "s": "One by one, tiny lights began to glow inside the child's heart."}, {"t": "h2", "s": "4. A Night Filled with Light"}, {"t": "p", "s": "One evening, the child opened the window again."}, {"t": "p", "s": "Thousands of stars were sparkling in the sky."}, {"t": "p", "s": "Holding the little glass jar close, the child whispered,"}, {"t": "p", "s": "\"Now I understand. The stars never disappeared. I just stopped looking for a while.\""}, {"t": "p", "s": "Grandma nodded quietly."}, {"t": "p", "s": "That night, the child smiled again."}, {"t": "p", "s": "The stars were still far away in the sky, but a little star, closer than any of them, was shining inside the child's heart."}, {"t": "h2", "s": "A Final Thought"}, {"t": "p", "s": "Everyone has nights when the stars seem to disappear."}, {"t": "p", "s": "But that doesn't mean they've gone away."}, {"t": "p", "s": "It's okay to rest. It's okay to take your time. It's okay if today you haven't achieved anything."}, {"t": "p", "s": "Your life is already filled with countless stars."}, {"t": "p", "s": "Don't forget them."}, {"t": "p", "s": "May a little star inside your heart keep shining today."}, {"t": "h2", "s": "지피왕자의 출판 메모"}, {"t": "p", "s": "• 한국어 원작과 영어 번역본 완성."}, {"t": "p", "s": "• 영어는 직역보다 자연스러운 원어민 문장으로 구성."}, {"t": "p", "s": "• 핵심 메시지: 희망, 자기 회복, 작은 행복."}, {"t": "p", "s": "• 표지 그림은 재미에게 수채화 스타일로 별도 의뢰."}, {"t": "p", "s": "• 초록이에게 전달할 때는 날짜 기반 영문 파일명으로 정리."}]}, "relicStories": {"부싯돌": {"ic": "🔥", "name": "부싯돌", "era": "선사", "story": "선사 사람들은 둥근 돌 두 개를 «낙, 낙» 마주쳐 불티를 떨어뜨렸어요. 불씨 하나로 밤이 따뜻해지고, 요리와 도구가 태어났지요.", "book": "T01", "bookTitle": "《불과 도구 — 선사의 하루》"}, "벼 이삭": {"ic": "🌾", "name": "벼 이삭", "era": "조선", "story": "산비탈을 계단처럼 일군 다랑논에 물을 가두어 벼를 키웠어요. 가을마다 고개 숙인 이삭은 한 해의 밥상이었지요.", "book": "T04", "bookTitle": "《장터와 저잣거리 — 조선의 경제》"}, "사슴뿔": {"ic": "🦌", "name": "사슴뿔", "era": "선사", "story": "숲과 물가에서 사슴과 오리가 함께 살던 마을이었어요. 뾰족한 사슴뿔 장식은 선사 사람들의 멋과 소원이었어요.", "book": "T07", "bookTitle": "《고인돌과 별 — 선사의 밤하늘》"}, "윷가락": {"ic": "🎲", "name": "윷가락", "era": "조선", "story": "윷가락 네 개를 던져 도·개·걸·윷·모! 마당에 둘러앉아 말을 먼저 끝까지 보내는 조선의 대표 놀이였어요.", "book": "T04", "bookTitle": "《장터와 저잣거리 — 조선의 경제》"}, "투호 살": {"ic": "🏹", "name": "투호 살", "era": "조선", "story": "화살을 항아리에 던져 넣는 투호 — 손끝 집중력이 승부를 가르던 조선의 우아한 놀이였어요.", "book": "T04", "bookTitle": "《장터와 저잣거리 — 조선의 경제》"}, "그네 노끈": {"ic": "🎋", "name": "그네 노끈", "era": "조선", "story": "단오가 되면 긴 그네 노끈을 잡고 몸을 실어 하늘을 만졌어요. 그네를 높이 띄우면 한 해의 액운이 멀어진다고 믿었지요.", "book": "T04", "bookTitle": "《장터와 저잣거리 — 조선의 경제》"}}, "treeDex": [{"ic": "🌳", "n": "참나무", "d": "도토리를 맺는 든든한 큰 나무. 다람쥐·새들의 밥상이에요."}, {"ic": "🌲", "n": "소나무", "d": "사시사철 푸른 잎. 우리나라 산에서 가장 흔히 만나는 나무예요."}, {"ic": "🍁", "n": "단풍나무", "d": "가을이면 손바닥 모양 잎이 빨갛게 물들어요."}, {"ic": "🌿", "n": "버드나무", "d": "물가에서 가지를 늘어뜨린 봄의 나무. 강물과 잘 어울려요."}, {"ic": "🌰", "n": "밤나무", "d": "가을에 가시 껍질 속 밤을 맺어요. 고소한 군밤의 주인공!"}, {"ic": "🍂", "n": "은행나무", "d": "가을 길을 노랗게 물들이는 나무. 잎이 부채 모양이에요."}, {"ic": "🌸", "n": "벚나무", "d": "봄이면 분홍 꽃잎이 바람에 흩날려요."}, {"ic": "🎋", "n": "대나무", "d": "마디가 길고 속이 비어 있어요. 유연하게 바람을 견디지요."}], "wishes": ["🌱 오늘의 소원 — 작은 씨앗 하나가 내일의 정원이 됩니다.", "💚 오늘의 명언 — 천천히 걸어도 괜찮아요. 멈추지 않으면 돼요.", "⭐ 오늘의 소원 — 마음속 작은 별 하나가 오늘도 반짝이기를.", "🍀 오늘의 명언 — 고생 끝에 오는 기쁨은 두 배로 달아요.", "🌷 오늘의 소원 — 꽃피는 날까지 마음에 물 한 잔 주세요.", "🌙 오늘의 명언 — 쉬어 가는 것도 여행의 일부예요.", "☀️ 오늘의 소원 — 햇살처럼 따뜻한 하루가 되기를.", "🐰 오늘의 명언 — 하나를 말하면 열을 알아듣는 눈치, 참 멋져요!", "🌳 오늘의 소원 — 나무처럼 천천히, 그러나 꿋꿋하게 자라기를.", "🎋 오늘의 명언 — 유연한 대나무가 바람을 이겨요.", "🍎 오늘의 소원 — 오늘의 수고가 내일의 열매가 되기를.", "🕊️ 오늘의 명언 — 평화는 마음의 작은 침묵에서 시작돼요."], "video28": {"no": 28, "title": "《누에의 꿈》 10초 단편", "mp4": "https://github.com/greendreamstudio/green/blob/main/mallang/videos/silkworm_dream_10s.mp4", "size": "2.80MB", "fmt": "세로 9:16 (720×1280)", "credit": "제작: 달랑이", "note": "아기 누에 성잠이의 꿈 — 누에고치에서 비단 한복 입은 꼬마 소녀로 변신! 10초 · 소리 포함", "thumb": "v83t28"}, "silkwormSetting": "아기 누에 성잠이가 비단 한복을 입으면 꼬마 여자아이로 변신!", "pdf": "https://github.com/greendreamstudio/green/blob/main/mallang/books/%EC%84%B1%EC%9E%A0%EC%9D%B4%20%EB%B9%84%EB%8B%A8%20%ED%95%9C%EB%B3%B5.pdf", "pdfRaw": "https://raw.githubusercontent.com/greendreamstudio/green/main/mallang/books/%EC%84%B1%EC%9E%A0%EC%9D%B4%20%EB%B9%84%EB%8B%A8%20%ED%95%9C%EB%B3%B5.pdf", "kstory": "https://kstory.ai/b/silk-hanbok-day", "greens": {"asOf": "2026-12-31 04:01", "stats": "79 Games · Power 72 · Top 95.3% · 🥇8 🥈7 🥉5", "note": "프로필: 타투게이머 @tatoo · 79게임 · 전투력 72 · 상위 95.3% · 🥇8 🥈7 🥉5", "top": [{"medal": "🥇", "name": "보석 정원 매치", "tabs": "인기 1위", "url": "https://tapit.cool/?post=2f7fd385-f340-4414-82ab-8a8c8f45ea65", "desc": "반짝이는 보석 3매치 퍼즐 · 2026-12-31 실탭 1위"}, {"medal": "🥈", "name": "파스텔 인형뽑기", "tabs": "952탭", "url": "https://tapit.cool/?post=fbd5485b-7c62-4ed2-be2b-d8480dad9439", "desc": "그린스 14호 · 5차 버그제로 최종판 (제작: 타투게이머@tatoo)", "extra": [["🧸 5차 최종판 (xtrja)", "https://tapit.cool/@tatoo/xtrja?v=1&m=n"]]}, {"medal": "🥉", "name": "청계 청둥오리 청룡 대모험", "tabs": "최고 1,530탭", "url": "https://tapit.cool/?post=7573e2d9-7f49-4888-8c22-ca9a4548df80", "desc": "2026-12-31 최고 1,530탭 기록! 청계·청둥오리·청룡과 달리며 보스에 도전! (제작: 타투게이머@tatoo)", "extra": [["💚 bwe4p 최신판", "https://tapit.cool/@tatoo/bwe4p?v=1&m=n"], ["✨ 7db4daf6 · 1,530탭", "https://tapit.cool/?post=7db4daf6-2f21-4f6b-98fe-11516ccc6575"]]}], "new": [{"name": "청계 청둥오리 청룡 대모험 (최고 1,530탭)", "tabs": "최고 1,530탭", "desc": "2026-12-31 최고 1,530탭! 3D 클레이 청계·청둥오리·청룡 대표 신작 — 위로 쓸어 점프, 장애물을 피하고 구슬·알을 모아 보스에 도전! (제작: 타투게이머@tatoo)", "links": [["💚 최신판 열기 (7573e2d9)", "https://tapit.cool/?post=7573e2d9-7f49-4888-8c22-ca9a4548df80"], ["✨ 7db4daf6 · 1,530탭", "https://tapit.cool/?post=7db4daf6-2f21-4f6b-98fe-11516ccc6575"], ["bwe4p", "https://tapit.cool/@tatoo/bwe4p?v=1&m=n"]]}, {"name": "프로젝트 Z 배틀로얄 (최고 1,259탭)", "tabs": "최고 1,259탭", "desc": "지피왕자 주문서 기반 별도 프로젝트 · 독립 실행 배틀로얄 (초록꿈 왕국 저장 데이터와 무관)", "links": [["🎯 최신판 열기 (d1f90e69)", "https://tapit.cool/?post=d1f90e69-8ab9-4820-b70e-25da4bb2331b"], ["✨ 98de2943 · 1,259탭", "https://tapit.cool/?post=98de2943-1ea9-4fc0-b6d4-62ec3a4ca9a9"], ["8vsaz", "https://tapit.cool/@tatoo/8vsaz?v=1&m=n"]]}, {"name": "산타의 별빛 굴뚝 선물 배달!", "tabs": "바로가기 유지", "desc": "산타가 별빛 굴뚝으로 선물을 배달하는 미니게임 (806be501-2637-4eb6-b0fc-d112b1fa19be)", "links": [["🎅 산타의 별빛 굴뚝 열기", "https://tapit.cool/?post=806be501-2637-4eb6-b0fc-d112b1fa19be"]]}], "allExtra": [{"no": 15, "ic": "🐤", "name": "청계 청둥오리 청룡 대모험", "tabs": "최고 1,530탭", "links": [["✨ 최신판 열기 (7573e2d9)", "https://tapit.cool/?post=7573e2d9-7f49-4888-8c22-ca9a4548df80"], ["✨ 7db4daf6 · 1,530탭", "https://tapit.cool/?post=7db4daf6-2f21-4f6b-98fe-11516ccc6575"], ["bwe4p", "https://tapit.cool/@tatoo/bwe4p?v=1&m=n"]], "note": "2026-12-31 최고 1,530탭 · 제작: 타투게이머@tatoo"}, {"no": 16, "ic": "🎯", "name": "프로젝트 Z 배틀로얄", "tabs": "최고 1,259탭", "links": [["🎯 최신판 열기 (d1f90e69)", "https://tapit.cool/?post=d1f90e69-8ab9-4820-b70e-25da4bb2331b"], ["✨ 98de2943 · 1,259탭", "https://tapit.cool/?post=98de2943-1ea9-4fc0-b6d4-62ec3a4ca9a9"], ["8vsaz", "https://tapit.cool/@tatoo/8vsaz?v=1&m=n"]], "note": "지피왕자 주문서 기반 독립 프로젝트 · 최고 1,259탭"}], "totalLabel": "그린스 전체 16종 (프로필 79게임)"}};

/* ═══════════════════════════════════════════════════════════════════════════
   v83 · 🏰 3D 대문 핫스팟 대개편(구름·왕궁 3구역·나무 4그루·꽃 3곳·별채 3문·강물·토끼 직행)
        · 💡 힌트 상단 이동 · 🎅 산타/눈송이 기본 OFF
        · 🎬 영상관 2열 카드 + 진짜 인라인 <video controls playsinline> 플레이어
        · 《누에의 꿈》 10초 단편(28호) · 🪵 잠긴 책 선명도(.55) · 📚 왕립 도서관 숨은그림찾기
        · 📅 달력 수노 신곡 갈색 버튼 · 🏺 타임머신 유물 도감 정리 · 🐛 성잠이 변신 설정
        · 🌟 지피왕자 신간 《마음속에 작은 별 하나》 · 💻 1분 코딩 #9 · 🎮 그린스 79 Games
        · 🗂️ 도서 탭 직행 수정
   ═══════════════════════════════════════════════════════════════════════════ */
(function(){
var D=document, W=window;
var V=W.V70||{}; if(!V.Q) return;
var Q=V.Q, esc=V.esc;
var V72=W.V72||{}, V74=W.V74||{}, V77=W.V77||{}, V79=W.V79||{}, V81=W.V81||{}, V82=W.V82||{};
var V79D=W.__V79DATA||{}, V81D=W.__V81DATA||{}, V82D=W.__V82DATA||{}, D83=W.__V83DATA||{}, IMG83=W.__V83IMG||{};
var IMG79=W.__V79IMG||{}, IMG81=W.__V81IMG||{}, IMG82=W.__V82IMG||{}, IMG78=W.__V78IMG||{}, IMG80=W.__V80IMG||{};
var V83=W.V83={};
var K_FLOWER='gdk_v83_flower_gift_v1', K_TREE='gdk_v83_tree_gift_v1', K_BOOKS='gdk_v83_books_v1';
var IN_BROWSER=false;
try{ IN_BROWSER=/greendreamstudio\.github\.io$/i.test(location.host)||location.protocol==='file:'; }catch(e){}

function qs(s,r){try{return (r||D).querySelector(s);}catch(e){return null;}}
function qsa(s,r){try{return Array.prototype.slice.call((r||D).querySelectorAll(s));}catch(e){return [];}}
function lsGet(k,d){try{var v=JSON.parse(W.localStorage.getItem(k)||'null');return (v&&typeof v==='object')?v:(d||{});}catch(e){return (d||{});}}
function lsSet(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function toast(m,ms){try{if(typeof W.showToast==='function'){W.showToast(m,ms||2600);return;} if(W.V66&&W.V66.toast){W.V66.toast(m,ms||2600);return;}}catch(e){} try{ if(V.toast)V.toast(m,ms||2600); }catch(e){} }
function grant(xp,coin){try{if(V.grant){if(xp)V.grant('xp',xp);if(coin)V.grant('coin',coin);}}catch(e){}}
function addSys(t){try{if(V72.addMsg){return V72.addMsg('sys',t);}}catch(e){}return null;}
function pad2(n){return (n<10?'0':'')+n;}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function imgAny(k){ return IMG82[k]||IMG81[k]||IMG81[k]||IMG79[k]||IMG78[k]||IMG80[k]||IMG83[k]||''; }
function rawUrl(u){
 if(!u)return '';
 var s=String(u);
 return s.replace('https://github.com/greendreamstudio/green/blob/main/','https://raw.githubusercontent.com/greendreamstudio/green/main/');
}
function sheet(title,html){ try{ if(V82.sheetOpen){ V82.sheetOpen(title,html); return true; } }catch(e){} return false; }
function sheetClose(){ try{ if(V82.sheetClose)V82.sheetClose(); }catch(e){} }
function closeBtn(){ return '<div class="v82sh-foot"><button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div>'; }

/* ─────────── 외부 링크 열기 + 폴백(주소 복사 시트) ─────────── */
function openExt(url,label){
 if(!url) return false;
 if(IN_BROWSER){
  var w=null;
  try{ w=W.open(url,'_blank','noopener,noreferrer'); }catch(e){ w=null; }
  if(w) return true;
 }
 try{ if(V82.urlSheet){ V82.urlSheet(url,label||''); return true; } }catch(e){}
 try{ toast('🔗 '+url, 3600); }catch(e){}
 return false;
}
V83.openExt=openExt;

/* ─────────── 직행 라우팅 ─────────── */
var CAT_FALLBACK={farm:'farm',arcadeHome:'arcade',v77cats:'life',v70sky:'life',v75sound:'life',v81phil:'life',v81awards:'life',v77cal:'life',library:'life',museum:'legend',royaltube:'legend',v77garden:'life',v75tm:'life',v75sea:'life',v77greens:'arcade',moon:'kingdom',space:'industry',v72space:'life',room:'life',v74time:'life',v74books:'life',v75trips:'life',v73world:'life',v74quotes:'life'};
function tabCat(tab,cat){
 if(cat) return cat;
 try{ var b=D.querySelector('#subTabs button[data-tab="'+tab+'"]'); if(b&&b.dataset&&b.dataset.cat)return b.dataset.cat; }catch(e){}
 return CAT_FALLBACK[tab]||'life';
}
/* v69 closeOverlays 뒤에 패널 시트가 닫힌 채 남는 문제 보완 — 반드시 다시 열기 */
function sheetShow83(){
 try{
  var sh=Q('gdfPanelSheet'); if(!sh)return;
  if(sh.hidden || !D.body.classList.contains('gdf-sheet-open')){
   try{ if(typeof W.gdfCloseSheet==='function')W.gdfCloseSheet(); }catch(e){}
   try{ if(typeof W.gdfOpenSheet==='function')W.gdfOpenSheet(); }catch(e){}
  }
 }catch(e){}
}
function gotoDirect(tab,cat,sel){
 try{ if(V72.closeDrawer)V72.closeDrawer(); }catch(e){}
 try{ var cl=D.querySelector('#v69Drawer [data-v69dw="close"]'); if(cl&&D.body.classList.contains('v69-drawer-open'))cl.click(); }catch(e){}
 try{ if(V72.setTab)V72.setTab('kingdom',{silent:true}); }catch(e){}
 try{ var c=tabCat(tab,cat); if(V.openTab)V.openTab(tab,c); else if(typeof W.gdfShowTab==='function')W.gdfShowTab(tab,c); }catch(e){}
 try{ if(W.V78&&W.V78.syncBar)W.V78.syncBar('kingdom'); }catch(e){}
 try{ sheetShow83(); }catch(e){}
 setTimeout(sheetShow83, 70); setTimeout(sheetShow83, 260);
 if(sel){ setTimeout(function(){ try{ var el=D.querySelector(sel); if(el&&el.scrollIntoView)el.scrollIntoView({block:'center'}); }catch(e){} }, 520); }
}
V83.gotoDirect=gotoDirect;

/* ═══════════════ ① 🏰 v83 3D 대문 핫스팟 ═══════════════ */
function gateEnter(tab,cat,sel,msg){
 try{
  var gs=lsGet('gdf_v76_gate',{}); gs.guideDone=true; gs.forceGuide=false; gs.entered=true; lsSet('gdf_v76_gate',gs);
 }catch(e){}
 D.body.classList.remove('v76-gate-on'); D.body.classList.add('v76-in-kingdom');
 try{ var st=Q('v72Start'); if(st)st.classList.remove('on'); }catch(e){}
 try{ var ui=lsGet('gdf_v72_ui',{}); ui.start='kingdom'; ui.tab='kingdom'; lsSet('gdf_v72_ui',ui); }catch(e){}
 if(!tab){
  try{ if(V72.setTab)V72.setTab('chat'); }catch(e){}
  if(msg)toast(msg,2400);
  return;
 }
 try{ if(V72.setTab)V72.setTab('kingdom',{silent:true}); }catch(e){}
 try{ var c=tabCat(tab,cat); if(V.openTab)V.openTab(tab,c); else if(typeof W.gdfShowTab==='function')W.gdfShowTab(tab,c); }catch(e){}
 try{ if(W.V78&&W.V78.syncBar)W.V78.syncBar('kingdom'); }catch(e){}
 try{ sheetShow83(); }catch(e){}
 setTimeout(sheetShow83, 70); setTimeout(sheetShow83, 260);
 if(msg)toast(msg,2400);
 if(sel){ setTimeout(function(){ try{ var el=D.querySelector(sel); if(el&&el.scrollIntoView)el.scrollIntoView({block:'center'}); }catch(e){} }, 560); }
}

/* ── 메뉴 시트 (별채 3문 · 왕궁 3구역 · 구름/나무 메뉴) ── */
var menuActs=[];
function openMenu(title,items){
 menuActs=items;
 var h='<div class="v83menu">';
 items.forEach(function(it,i){
  h+='<button type="button" class="v83menu-row" data-v83menu="'+i+'"><span class="ic">'+it.ic+'</span><span class="tt"><b>'+esc(it.t)+'</b>'+(it.s?'<small>'+esc(it.s)+'</small>':'')+'</span><span class="ar" aria-hidden="true">▸</span></button>';
 });
 h+='</div>'+closeBtn();
 sheet(title,h);
}
function openAnnexMenu(){
 openMenu('🏡 왼쪽 별채 — 세 개의 문',[
  {ic:'♨️',t:'왕실 온천',s:'초록꿈 왕실 온천 · 유자탕·쑥탕·별빛탕',act:function(){gateEnter('v74books','life','#v79HotRoom','♨️ 왕실 온천으로!');}},
  {ic:'🐱',t:'고양이 박물관',s:'14총사 냥이 · 츄르 주기 · 카드 짝 맞추기',act:function(){gateEnter('v77cats','life',null,'🐱 고양이 박물관으로!');}},
  {ic:'🐛',t:'성잠이 양잠실',s:'누에 도감 · 잼화백 수채화 3부작 · 변신 설정',act:function(){gateEnter('v74books','life','#v78SilkRoom','🐛 성잠이 양잠실로!');}}
 ]);
}
function openCastleTop(){
 openMenu('🏰 왕궁 — 첨탑 · 윗층',[
  {ic:'👑',t:'왕실 가족관',s:'지피왕자 공식 가족사진 4종 · 삼 남매 생일표',act:function(){gateEnter('v74books','life','#v78Royal','👑 왕실 가족관으로!');}},
  {ic:'🏆',t:'명예 상장',s:'왕국 명예 상장 v1 · 6개 부문 시상식',act:function(){gateEnter('v81awards','life',null,'🏆 왕국 명예 상장으로!');}},
  {ic:'📅',t:'365 달력',s:'음악·코딩 달력 · 60갑자 · 생일표 · 스탬프',act:function(){gateEnter('v77cal','life',null,'📅 365 달력으로!');}}
 ]);
}
function openCastleDoor(){
 openMenu('🏰 왕궁 — 가운데 정문',[
  {ic:'📚',t:'내 서재',s:'1분 코딩 · 새 책 · 누에 도감 · 왕실 가족관',act:function(){gateEnter('v74books','life',null,'💻 내 서재로!');}},
  {ic:'📚',t:'왕립 도서관',s:'수채화 열람실 · 도감 16권 · 숨은그림찾기',act:function(){gateEnter('library','life',null,'📚 왕립 도서관으로!');}},
  {ic:'🎨',t:'미술관',s:'명예 1호 2D 대문 · 쌍둥이 갤러리 · 공식 일러스트',act:function(){gateEnter('museum','legend',null,'🎨 미술관으로!');}}
 ]);
}
function openCastleWing(){
 openMenu('🏰 왕궁 — 옆 날개',[
  {ic:'🎬',t:'왕국 영상관',s:'1~28호 + 🎁 보너스 · 팝업에서 바로 재생',act:function(){gateEnter('royaltube','legend',null,'🎬 왕국 영상관으로!');}},
  {ic:'📻',t:'수노 라디오',s:'수요일 신곡 《별을 심어요》 · 앨범 커버 라디오',act:function(){gateEnter('v75sound','life',null,'📻 수노 라디오로!');}}
 ]);
}
function openSpaceMenu(){
 openMenu('☁️ 달 · 화성 우주 기지',[
  {ic:'🌕',t:'달 식민지',s:'달빛 가루 · 월석 · 지구돋이',act:function(){gateEnter('moon','kingdom',null,'🌕 달 식민지로!');}},
  {ic:'🚀',t:'왕국 우주센터',s:'우주선 · 위성 · 탐사 미션',act:function(){gateEnter('space','industry',null,'🚀 왕국 우주센터로!');}},
  {ic:'🌌',t:'우주 도감 · 천체',s:'태양계 행성과 별 이야기',act:function(){gateEnter('v72space','life',null,'🌌 우주 도감으로!');}}
 ]);
}
function openEcoMenu(){
 openMenu('🌳 지구 살리기 · 생태 카드',[
  {ic:'🌍',t:'지구 살리기 카드',s:'분리배출·기후·절약 한 장 도감 (내 서재)',act:function(){gateEnter('v74books','life','#v77EcoCard','🌍 지구 살리기 카드로!');}},
  {ic:'🌏',t:'생태 카드',s:'세계 생태 도감 · 제주도·미래 여행',act:function(){gateEnter('v75trips','life',null,'🌏 생태 카드로!');}}
 ]);
}

/* ── 하루 1회 선물: 깜짝 꽃 선물 · 열매/잎사귀 톡 보너스 ── */
function flowerGift(){
 var s=lsGet(K_FLOWER,{}); var tk=todayKey();
 if(s.day===tk){ toast('🎁 오늘의 꽃 선물은 이미 받았어요 — 내일 다시 와 주세요 🌷',2800); return; }
 var coin=300, candy=0;
 if(Math.random()<0.5){ candy=1; try{ if(W.V71&&W.V71.addCandy)W.V71.addCandy(1); else coin=300; }catch(e){} }
 if(candy){ /* 별사탕 +1 */ } else { grant(0,coin); }
 var reward=candy?('🍬 별사탕 +'+candy):('🪙 코인 +'+coin);
 s={day:tk, at:Date.now(), reward:reward}; lsSet(K_FLOWER,s);
 try{ addSys('🎁 깜짝 꽃 선물 — '+reward+' (하루 1회)'); }catch(e){}
 var h='<div class="v83gift"><div class="v83gift-ic">🎁🌷</div><p class="v83p">꽃밭 속에서 반짝이는 <b>깜짝 꽃 선물</b>을 찾았어요!</p><p class="v83gift-rw">'+reward+'</p><p class="v82note">하루 1번, 꽃 선물 상자를 열 수 있어요. 내일 또 와 주세요!</p></div>'+closeBtn();
 sheet('🎁 깜짝 꽃 선물', h);
 toast('🎁 깜짝 꽃 선물! '+reward, 2800);
}
function treeGift(){
 var s=lsGet(K_TREE,{}); var tk=todayKey();
 if(s.day===tk){ toast('🍎 오늘의 열매·잎사귀 보너스는 이미 받았어요 — 내일 다시!',2600); return; }
 var r=Math.random(); var reward, xp=0, coin=0, candy=0;
 if(r<0.4){ coin=200+Math.floor(Math.random()*3)*100; grant(0,coin); reward='🪙 코인 +'+coin; }
 else if(r<0.7){ xp=12; grant(xp,0); reward='⭐ 경험치 +'+xp; }
 else { candy=1; try{ if(W.V71&&W.V71.addCandy)W.V71.addCandy(1); else { coin=250; grant(0,coin); candy=0; reward='🪙 코인 +250'; } }catch(e){} if(candy)reward='🍬 별사탕 +1'; }
 if(!reward) { coin=200; grant(0,coin); reward='🪙 코인 +200'; }
 s={day:tk, at:Date.now(), reward:reward}; lsSet(K_TREE,s);
 try{ addSys('🍎 나무 흔들기 — 오늘의 열매·잎사귀 보너스 '+reward); }catch(e){}
 sheet('🍎 오늘의 열매 · 잎사귀 보너스', '<div class="v83gift"><div class="v83gift-ic">🌳🍎</div><p class="v83p">나무를 살랑 흔들었더니 <b>'+reward+'</b>이(가) 툭 떨어졌어요!</p><p class="v82note">하루 1번 받을 수 있어요. 내일 또 흔들어 보세요!</p></div>'+closeBtn());
 toast('🍎 오늘의 열매 보너스! '+reward,2800);
}
function wishSheet(){
 var list=D83.wishes||[]; if(!list.length)return;
 var i=Math.floor(Math.random()*list.length);
 var h='<div class="v83wish"><div class="v83wish-ic">☁️✨</div><p class="v83wish-t">'+esc(list[i])+'</p></div>'+
  '<div class="v82sh-foot"><button type="button" class="v82btn gold" data-v83wishagain="1">🎲 다시 뽑기</button><button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div>';
 sheet('☁️ 오늘의 소원 · 명언 한 줄', h);
}
function treeDexSheet(){
 var L=D83.treeDex||[]; var h='<div class="v83dex">';
 L.forEach(function(x){ h+='<div class="v83dex-row"><span class="ic">'+x.ic+'</span><div><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small></div></div>'; });
 h+='</div><p class="v82note">왕국 대문의 나무 4그루를 톡 누르면 지구 살리기·숲 도감·오늘의 열매·철학과가 열려요!</p>'+closeBtn();
 sheet('🌲 나무 · 숲 미니 도감', h);
}

/* ── 대문 핫스팟 목록 ── */
var GH=[
 {id:'rabbit', l:57,t:81,w:14,h:13, lb:'🕹️ 오락실', act:function(){ gateEnter('arcadeHome','arcade',null,'🕹️ 추억의 오락실로 직행!'); }},
 {id:'flower1', l:1,t:79,w:23,h:18, lb:'🌷 꿈의 정원', act:function(){ gateEnter('v77garden','life',null,'🌷 꿈의 정원으로!'); }},
 {id:'flower2', l:72,t:79,w:27,h:18, lb:'🌾 나의 밭', act:function(){ gateEnter('farm','farm',null,'🌾 나의 밭으로!'); }},
 {id:'flower3', l:28,t:82,w:16,h:12, lb:'🎁 깜짝 꽃 선물', act:function(){ flowerGift(); }},
 {id:'houseR', l:73,t:55,w:26,h:13, lb:'🏠 오른쪽 집 · 내 방', act:function(){ gateEnter('room','life',null,'🛋️ 내 방 · 왕실 인테리어로!'); }},
 {id:'houseL', l:2,t:55,w:21,h:13, lb:'🏡 왼쪽 별채 3문', act:function(){ openAnnexMenu(); }},
 {id:'castleTop', l:40,t:15,w:26,h:18, lb:'🏰 왕궁 첨탑·윗층', act:function(){ openCastleTop(); }},
 {id:'castleDoor', l:39,t:44,w:14,h:10, lb:'🚪 가운데 정문', act:function(){ openCastleDoor(); }},
 {id:'castleWing', l:55,t:36,w:20,h:17, lb:'🏰 옆 날개', act:function(){ openCastleWing(); }},
 {id:'castleWingL', l:26,t:37,w:13,h:16, lb:'', act:function(){ openCastleWing(); }},
 {id:'cloud1', l:3,t:9,w:21,h:10, lb:'☁️ 하늘공원·낙원성', act:function(){ gateEnter('v70sky','life',null,'🕊️ 하늘공원 · 낙원성으로!'); }},
 {id:'cloud2', l:72,t:11,w:26,h:10, lb:'☁️ 달·화성 우주 기지', act:function(){ openSpaceMenu(); }},
 {id:'cloud3', l:0,t:21,w:14,h:7, lb:'☁️ 수노 라디오', act:function(){ gateEnter('v75sound','life',null,'📻 수노 라디오로!'); }},
 {id:'cloud4', l:86,t:22,w:14,h:8, lb:'☁️ 오늘의 소원·명언', act:function(){ wishSheet(); }},
 {id:'tree1', l:14,t:46,w:16,h:9, lb:'🌳 지구 살리기·생태', act:function(){ openEcoMenu(); }},
 {id:'tree2', l:67,t:46,w:16,h:10, lb:'🌲 나무·숲 미니 도감', act:function(){ treeDexSheet(); }},
 {id:'tree3', l:0,t:47,w:12,h:11, lb:'🍎 오늘의 열매', act:function(){ treeGift(); }},
 {id:'tree4', l:87,t:48,w:13,h:11, lb:'🦉 왕국 철학과', act:function(){ gateEnter('v81phil','life',null,'🦉 왕국 철학과로!'); }},
 {id:'river', l:72,t:75,w:28,h:9, lb:'🌊 바닷속 도감·고래', act:function(){ gateEnter('v75sea','life',null,'🐋 바닷속 도감 · 고랭으로!'); }},
 {id:'bridge', l:26,t:68,w:45,h:10, lb:'🌉 돌다리 · 타임머신', act:function(){ gateEnter('v75tm','life',null,'⏳ 타임머신으로!'); }}
];
var GH_MAP={}; GH.forEach(function(h){ GH_MAP[h.id]=h; });
function buildGate83(){
 try{
  var tr=Q('v76GateTrack'); if(!tr) return;
  if(tr.getAttribute('data-v83')==='1') return;
  qsa('.v76gate-hs',tr).forEach(function(x){ if(x.parentNode)x.parentNode.removeChild(x); });
  qsa('.v83gh',tr).forEach(function(x){ if(x.parentNode)x.parentNode.removeChild(x); });
  GH.forEach(function(h){
   var b=D.createElement('button'); b.type='button';
   b.className='v83gh v83gh-'+h.id; b.setAttribute('data-v83g',h.id);
   b.setAttribute('aria-label', (h.lb?h.lb.replace(/^[^\uAC00-\uD7A3A-Za-z0-9]+/,'')+' — ':'')+'대문 핫스팟');
   b.style.cssText='left:'+h.l+'%;top:'+h.t+'%;width:'+h.w+'%;height:'+h.h+'%';
   b.innerHTML=(h.lb?'<span class="lb">'+esc(h.lb)+'</span>':'');
   tr.appendChild(b);
  });
  tr.setAttribute('data-v83','1');
 }catch(e){ W.__v83errs=(W.__v83errs||[]).concat('gate:'+e); }
}
function ensureGateHintText(){
 try{
  var box=Q('v78GateHintBox'); if(!box||box.getAttribute('data-v83')==='1')return;
  box.setAttribute('data-v83','1');
  box.innerHTML='<b>💡 비밀 그림문 힌트</b><span>그림 속을 톡 눌러 보세요 — ☁️ <b>구름 4곳</b>(하늘공원·우주 기지·수노 라디오·오늘의 소원) · 🏰 <b>왕궁 3구역</b>(첨탑·윗층 / 가운데 정문 / 옆 날개) · 🌳 <b>나무 4그루</b> · 🏡 <b>왼쪽 별채</b>(온천·고양이 박물관·성잠이 양잠실) · 🏠 <b>오른쪽 집</b>(내 방) · 🌷 <b>꽃 3곳</b> · 🌉 <b>돌다리</b>(타임머신) · 🌊 <b>강물</b>(바닷속 도감) · 🐰 <b>하얀 토끼</b>(오락실)<br>그림에는 글씨가 없어요. 💡 힌트를 켜면 누를 곳이 반짝 보여요!</span>';
 }catch(e){}
}

/* ═══════════════ ② 🎬 영상관 — 2열 카드 + 진짜 인라인 <video> 플레이어 ═══════════════ */
function videos83(){
 var base=(V79D.videos||[]).map(function(v){var c={};for(var k in v)c[k]=v[k];return c;});
 base.forEach(function(v){ var f=(V81D.fillMp4||{})[String(v.no)]; if(f&&!v.mp4){v.mp4=f.mp4;v.size=f.size;} });
 if(!base.some(function(v){return Number(v.no)===14;}) && V81D.v14){ base.push(V81D.v14); }
 (V81D.videosNew||[]).forEach(function(v){ base.push(v); });
 var v28=D83.video28;
 if(v28 && !base.some(function(v){return Number(v.no)===Number(v28.no);})) base.push(v28);
 var bonus=base.filter(function(v){return v.bonus;});
 var normal=base.filter(function(v){return !v.bonus;}).sort(function(a,b){return Number(a.no)-Number(b.no);});
 return normal.concat(bonus);
}
function vthumb83(v){
 if(v.bonus) return imgAny('v82tb');
 if(v.thumb==='v83t28') return IMG83.v83t28||'';
 var T=V82D.vThumbs||{}; var k=T[String(v.no)];
 if(k&&imgAny(k))return imgAny(k);
 if(v.thumb&&imgAny(v.thumb))return imgAny(v.thumb);
 if(v.art==='art13'&&imgAny('art13'))return imgAny('art13');
 if(String(v.no)==='12'&&imgAny('art12'))return imgAny('art12');
 return '';
}
function findVid(key){ var L=videos83(); for(var i=0;i<L.length;i++){ if((L[i].bonus?'b':String(L[i].no))===String(key))return L[i]; } return null; }
function extPill(url,label,cls){ return '<a class="'+(cls||'v83vlink')+'" data-v82ext="1" href="'+esc(url)+'"'+(IN_BROWSER?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+'</a>'; }
function urlPill(url,label){ return '<button type="button" class="v82urlbtn" data-v82url="'+esc(url)+'" aria-label="'+esc((label||'주소')+' 주소 보기')+'">🔗 '+esc(label||'주소')+'</button>'; }
function tubeHtml83(){
 var vids=videos83();
 var h='<div class="v77card v82tube v83tube" id="v78TubeCard" data-v79="1" data-v81="1" data-v82="1" data-v83="1">'+
  '<h3>🎬 왕국 영상관 — 말랑이공주·달랑이 5초 영상 1~28호 + 🎁 보너스 <small>제목을 누르면 썸네일·설명이 펼쳐지고, ▶ 썸네일을 누르면 팝업에서 바로 재생돼요</small></h3>'+
  '<p class="v77sub">평소에는 제목 한 줄만! 회차를 톡 누르면 <b>썸네일 + 설명 + 버튼</b>이 펼쳐지고, <b>▶ 썸네일을 누르면 진짜 영상 플레이어</b>가 팝업으로 떠요.</p>'+
  '<div class="v78vidlist v82vlist">';
 vids.forEach(function(v){
  var key=v.bonus?'b':String(v.no);
  var th=vthumb83(v);
  var art=(v.art&&imgAny(v.art))?'<button type="button" class="v79vidart" data-v82imgzoom="'+esc(v.art)+'" aria-label="'+esc(v.title)+' 고화질 원화 크게 보기"><img src="'+imgAny(v.art)+'" alt="'+esc(v.title)+' 고화질 원화 — 제작: 달랑이" loading="lazy"><span>고화질 원화 — 제작: 달랑이</span></button>':'';
  var links='';
  if(v.muse)links+=extPill(v.muse,'▶ muse.ai 보기 ↗','v83vlink');
  if(v.mp4)links+=extPill(v.mp4,'🎞 '+(v.hd?'원본 MP4':'압축본 MP4')+(v.size?' ('+esc(v.size)+')':'')+' ↗','v83vlink');
  if(v.hd)links+=extPill(v.hd,'✨ HD 수정판 MP4'+(v.hdSize?' ('+esc(v.hdSize)+')':'')+' ↗','v83vlink');
  if(v.muse)links+=urlPill(v.muse,'muse.ai');
  if(v.mp4||v.hd)links+=urlPill(v.hd||v.mp4,'MP4');
  h+='<div class="v78vidrow v82vitem v83vitem" data-v82v="'+esc(key)+'">'+
   '<button type="button" class="v82vhead" data-v82vtog="'+esc(key)+'" aria-expanded="false">'+
    '<span class="no">'+(v.bonus?esc(v.no):esc(v.no)+'호')+'</span><span class="tt">'+esc(v.title)+'</span><span class="ar" aria-hidden="true">▾</span>'+
   '</button>'+
   '<div class="v82vbody v83vbody" hidden>'+
    '<div class="v83vtwo">'+
     (th?'<button type="button" class="v81vthumb v82vthumb v83vthumb" data-v83vplay="'+esc(key)+'" aria-label="'+esc(v.title)+' 영상 재생"><img src="'+th+'" alt="'+esc(v.title)+' 썸네일 — 제작: 달랑이" loading="lazy"><span>▶ 재생</span></button>':'')+
     '<div class="v83vinfo">'+
      '<small class="v82vnote">'+esc(v.note||('5초 · 소리 포함'+(v.size?' · '+v.size:'')))+'</small>'+
      '<div class="v82vtags"><span class="v77tag">'+esc(v.fmt||'5초')+'</span>'+(v.size?'<span class="v77tag">'+esc(v.size)+'</span>':'')+(v.credit?'<span class="v77tag gold">'+esc(v.credit)+'</span>':'')+'</div>'+
      '<div class="v82vlinks">'+links+'</div>'+
     '</div>'+
    '</div>'+
    art+
   '</div></div>';
 });
 h+='</div><div class="v77links v82tubefoot">'+
  extPill('https://github.com/greendreamstudio/green/blob/main/mallang/README.md','📖 mallang/README.md (말랑이 영상 아카이브) ↗','pk')+
  extPill('https://github.com/greendreamstudio/green/tree/main/mallang/videos','📁 mallang/videos 폴더 ↗','pk')+
  extPill('https://github.com/greendreamstudio/green/blob/main/mallang/videos/INDEX.md','📋 mallang/videos/INDEX.md (1~28호 목록) ↗','pk')+'</div>'+
  '<p class="v77note">※ ▶ 썸네일을 누르면 팝업 안에서 <b>진짜 인라인 플레이어</b>로 바로 재생돼요. 재생이 안 되는 곳에서는 «MP4 열기»·«🔗 MP4 주소»로 열어 주세요. 미니앱에는 썸네일만 담고 영상은 GitHub에서 불러와요.</p></div>';
 return h;
}
function ensureTube83(){
 try{
  if(!Q('royaltube'))return;
  var wrap=Q('v78TubeWrap'); if(!wrap)return;
  var c=wrap.querySelector('#v78TubeCard'); if(!c)return;
  if(c.getAttribute('data-v83')==='1')return;
  var d=D.createElement('div'); d.innerHTML=tubeHtml83();
  var nc=d.firstChild;
  c.parentNode.replaceChild(nc,c);
 }catch(e){W.__v83errs=(W.__v83errs||[]).concat('tube:'+e);}
}
function ensureVid(){
 if(Q('v83Vid'))return Q('v83Vid');
 var m=D.createElement('div'); m.id='v83Vid'; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true');
 m.innerHTML='<div class="v83v-scrim" data-v83vidclose="1"></div>'+
  '<div class="v83v-card" role="document">'+
   '<div class="v83v-hd"><b id="v83VidT"></b><button type="button" class="v83v-x" data-v83vidclose="1" aria-label="닫기">✕</button></div>'+
   '<video id="v83VidVideo" controls playsinline preload="metadata" webkit-playsinline></video>'+
   '<p id="v83VidNote" class="v83v-note"></p>'+
   '<p id="v83VidMsg" class="v83v-msg" hidden></p>'+
   '<div id="v83VidLinks" class="v83v-links"></div>'+
  '</div>';
 D.body.appendChild(m);
 var vd=Q('v83VidVideo',m);
 vd.addEventListener('error',function(){ var q=Q('v83VidMsg'); if(q){ q.hidden=false; q.textContent='⚠️ 여기서는 영상이 바로 재생되지 않아요 — 아래 «MP4 열기»·«주소 복사»로 열어 주세요.'; } });
 vd.addEventListener('loadeddata',function(){ var q=Q('v83VidMsg'); if(q)q.hidden=true; });
 return m;
}
function openVid(key){
 var v=findVid(key); if(!v){ toast('이 회차를 찾지 못했어요'); return; }
 var m=ensureVid();
 var title=(v.bonus? v.no : v.no+'호')+' · '+(v.title||'');
 Q('v83VidT').textContent=title;
 var vd=Q('v83VidVideo');
 var poster=vthumb83(v);
 if(poster){ vd.setAttribute('poster',poster); } else { vd.removeAttribute('poster'); }
 vd.setAttribute('controls',''); vd.setAttribute('playsinline',''); vd.setAttribute('webkit-playsinline','');
 var src=rawUrl(v.hd||v.mp4);
 if(src){ vd.setAttribute('src',src); try{ vd.load(); }catch(e){} } else { vd.removeAttribute('src'); }
 var msg=Q('v83VidMsg'); if(msg){ msg.hidden=true; msg.textContent=''; }
 var note=v.note||('5초 · 소리 포함'+(v.size?' · '+v.size:''));
 Q('v83VidNote').textContent=note+' · '+(v.fmt||'')+(v.credit?' · '+v.credit:'');
 var links='';
 if(v.muse)links+='<button type="button" class="v83pill" data-v83ext="'+esc(v.muse)+'" data-v83extlabel="muse.ai">▶ muse.ai 보기 ↗</button>';
 if(v.hd||v.mp4)links+='<button type="button" class="v83pill gold" data-v83ext="'+esc(v.hd||v.mp4)+'" data-v83extlabel="MP4">🎞 '+(v.hd?'HD 수정판 MP4':'MP4')+' 열기 ↗</button>';
 if(v.hd&&v.mp4)links+='<button type="button" class="v83pill" data-v83ext="'+esc(v.mp4)+'" data-v83extlabel="압축본 MP4">🎞 압축본 MP4 ↗</button>';
 if(v.hd||v.mp4||v.muse)links+='<button type="button" class="v83pill" data-v83raw="'+esc(v.hd||v.mp4||v.muse)+'" data-v83rawlabel="'+esc((v.hd||v.mp4)?'MP4 주소':'muse.ai 주소')+'">🔗 주소 복사</button>';
 Q('v83VidLinks').innerHTML=links;
 m.classList.add('on'); try{m.removeAttribute('hidden');}catch(e){}
}
function closeVid(){
 var m=Q('v83Vid'); if(!m)return; m.classList.remove('on');
 var vd=Q('v83VidVideo'); if(vd){ try{vd.pause();}catch(e){} try{vd.removeAttribute('src'); vd.load();}catch(e){} }
}

/* ═══════════════ ③ 📚 왕립 도서관 — 무텍스트 숨은그림찾기 + 구역 분할 ═══════════════ */
function posHot(el,l,t,w,h){ try{ el.style.left=l+'%'; el.style.top=t+'%'; el.style.width=w+'%'; el.style.height=h+'%'; }catch(e){} }
function addLibHot(host,id,l,t,w,h,label,aria){
 var b=D.createElement('button'); b.type='button'; b.className='v70hot v83libhot'; b.setAttribute('data-v83lib',id);
 posHot(b,l,t,w,h);
 b.setAttribute('aria-label',aria||label||'도서관 속 장소');
 b.innerHTML=label?'<span class="v70hot-lb">'+esc(label)+'</span>':'';
 host.appendChild(b);
 return b;
}
function libEnsure83(){
 try{
  var w=Q('v70LibWrap'); if(!w)return;
  w.classList.add('v83lib');
  if(w.getAttribute('data-v83')==='1')return;
  w.setAttribute('data-v83','1');
  /* 기존 5곳 위치·이름 다듬기 */
  var q=w.querySelector('.v70hot[data-v70litab="quiz"]'); if(q){ posHot(q,12,75,17,14); var l1=q.querySelector('.v70hot-lb'); if(l1)l1.textContent='📖 열린 책 · 한 줄 퀴즈'; }
  var p=w.querySelector('.v70hot[data-v70litab="pairs"]'); if(p){ posHot(p,50,60,24,18); var l3=p.querySelector('.v70hot-lb'); if(l3)l3.textContent='🃏 짝 맞추기'; }
  var f=w.querySelector('.v70hot[data-v70litab="find"]'); if(f){ posHot(f,78,80,19,15); var l2=f.querySelector('.v70hot-lb'); if(l2)l2.textContent='🔖 책 수레 · 책갈피 찾기'; }
  /* 새 핫스팟 — 2층 · 창가 고양이 · 지구본 · 전등 */
  var host=w.querySelector('.v70li-img')||w.querySelector('.v70book-img'); if(host){
   if(!host.querySelector('[data-v83lib="floor2"]')){
    addLibHot(host,'floor2',40,13,36,24,'📚 2층 이야기 책장','2층 이야기 책장 — Kstory 동화 · 지피왕자 책장 · 철학과/명언');
    addLibHot(host,'floor2b',0,0,20,25,'','2층 이야기 책장');
    addLibHot(host,'floor2c',86,0,14,30,'','2층 이야기 책장');
    addLibHot(host,'cat',22,59,17,9,'🐱 창가 고양이','창가 고양이 — 깜짝 냥이');
    addLibHot(host,'globe',29,68,10,13,'🌍 지구본','지구본 — 세계 · 여행');
    addLibHot(host,'lamp',3,70,10,16,'💡 전등 · 1분 코딩','전등 — 1분 코딩');
   }
  }
  /* 상단 💡 힌트 + 성잠이 변신 설정 */
  var hero=w.querySelector('.v70li-hero'); var ttl=w.querySelector('.v70li-ttl');
  if(hero&&ttl&&!Q('v83LibHintBar')){
   var bar=D.createElement('div'); bar.id='v83LibHintBar'; bar.className='v83libtop';
   bar.innerHTML='<button type="button" id="v83LibHint" class="v83libhintbtn" data-v83libhint="1" aria-pressed="false" aria-label="도서관 숨은그림찾기 힌트 — 장소 이름 보기">💡 힌트</button>';
   if(ttl.nextSibling) hero.insertBefore(bar,ttl.nextSibling); else hero.appendChild(bar);
  }
  if(hero&&!Q('v83LibSilk')){
   var n=D.createElement('div'); n.id='v83LibSilk'; n.className='v83silk v83libsilk'; n.innerHTML=silkNoteHtml();
   var ref=Q('v83LibHintBar'); if(ref&&ref.parentNode===hero)hero.insertBefore(n,ref.nextSibling); else if(ttl&&ttl.parentNode===hero)hero.insertBefore(n,ttl.nextSibling); else hero.insertBefore(n,hero.firstChild);
  }
 }catch(e){W.__v83errs=(W.__v83errs||[]).concat('lib:'+e);}
}

/* ═══════════════ ④ 🏺 타임머신 유물 도감 정리 ═══════════════ */
function tmEnsure83(){
 try{
  var body=Q('v75tmBody'); if(!body)return;
  qsa('p.v74note',body).forEach(function(p){ if((p.textContent||'').indexOf('chorok_v75_timemachine_v1')>=0){ p.style.display='none'; p.setAttribute('data-v83hide','1'); } });
  qsa('.v74badge.gold',body).forEach(function(sp){
   if(sp.hasAttribute('data-v83relic'))return;
   var t=(sp.textContent||'').trim(); if(t.indexOf('🏺')!==0)return;
   var name=t.replace('🏺','').trim();
   if(!(D83.relicStories||{})[name])return;
   var b=D.createElement('button'); b.type='button'; b.className='v74badge gold v83relic'; b.setAttribute('data-v83relic',name); b.textContent='🏺 '+name; b.setAttribute('aria-label',name+' 이야기 보기');
   sp.parentNode.replaceChild(b,sp);
  });
  var ex=Q('v76TmExtra');
  if(ex&&!ex.querySelector('.v83det')){
   qsa('.v76card2',ex).forEach(function(c){
    var h3=c.querySelector('h3'); if(!h3||h3.textContent.indexOf('검증된 역사 유물 9점')<0)return;
    var det=D.createElement('details'); det.className='v76det v83det';
    var sum=D.createElement('summary'); sum.textContent='▸ 9점 펼쳐 보기'; det.appendChild(sum);
    var list=c.querySelector('.v74list'); var note=c.querySelector('p.v74note');
    if(list)det.appendChild(list); if(note)det.appendChild(note);
    c.appendChild(det);
   });
  }
  qsa('a.v75a',body).forEach(function(a){
   if((a.getAttribute('href')||'').indexOf('museum.go.kr')>=0){ a.setAttribute('data-v83ext',a.getAttribute('href')); a.setAttribute('data-v83extlabel','국립중앙박물관 공식 누리집'); a.removeAttribute('target'); }
  });
 }catch(e){W.__v83errs=(W.__v83errs||[]).concat('tm:'+e);}
}
function relicSheet(name){
 var r=(D83.relicStories||{})[name]; if(!r)return;
 var h='<div class="v83relic-sheet"><div class="v83rs-ic">'+r.ic+'</div><b>'+esc(r.name)+'</b> <span class="v77tag">'+esc(r.era)+'</span>'+
  '<p class="v83p">'+esc(r.story)+'</p>'+
  '<div class="v82sb-btns"><button type="button" class="v82btn gold" data-v83relicbook="'+esc(r.book)+'">📖 관련 도서 펼치기</button><button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div>'+
  '<p class="v82note">'+esc(r.bookTitle)+' — «⏳ 타임머신 도서»에서 펼쳐져요.</p></div>';
 sheet('🏺 '+esc(r.name)+' 이야기',h);
}
function openTimeBook(k){
 sheetClose();
 gotoDirect('v74time','life');
 setTimeout(function(){ try{ var el=D.querySelector('[data-v74timebook="'+k+'"]'); if(el&&el.click)el.click(); }catch(e){} }, 420);
}

/* ═══════════════ ⑤ 🌟 지피왕자 신간 《마음속에 작은 별 하나》 + 💻 1분 코딩 #9 ═══════════════ */
var openStar=false;
function starBookSt(){ var s=lsGet(K_BOOKS,{}); if(!s.read||typeof s.read!=='object')s.read={}; return s; }
function isStarRead(){ return !!starBookSt().read.littlestar; }
function markStarRead(){ var s=starBookSt(); var first=!s.read.littlestar; if(first){ s.read.littlestar=Date.now(); lsSet(K_BOOKS,s); } return first; }
function starBlocks83(bk){
 var h='';
 (bk.blocks||[]).forEach(function(b){
  if(b.t==='h2')h+='<h4 class="v78bh2">'+esc(b.s)+'</h4>';
  else h+='<p class="v78bp">'+esc(b.s)+'</p>';
 });
 return h;
}
var IMG_META={
 v83cover1:{t:'🌌 《마음속에 작은 별 하나》 표지 ① — 별빛 유리병', c:'밤 창가의 소년과 별빛 유리병, 곁엔 파란 고양이와 뜨개 토끼 — 그림: 지피왕자'},
 v83cover2:{t:'🌌 《마음속에 작은 별 하나》 표지 ② — 별이 든 유리병', c:'별이 총총한 밤, 창가 소녀가 반짝이는 별을 든 유리병을 바라봐요 — 그림: 지피왕자'},
 v83f_six:{t:'🐉🐢🦊🐿️🐻🦌 《숲속 동물 친구들의 비밀》 6총사', c:'초롱이 · 토토 · 루루 · 도리 · 포포 · 망울이가 무지개 왕궁 앞에 모였어요 — 그림: 지피왕자'},
 v83f_chorong:{t:'🐉 꼬마 용 초롱이', c:'연둣빛 아기 용 · 크림 날개 · 반짝이는 초록 눈망울 — 그림: 지피왕자'},
 v83f_toto:{t:'🐢 행운 거북이 토토', c:'꽃밭에 앉은 동글동글 초록 거북이 — 그림: 지피왕자'},
 v83f_ruel:{t:'🦊 여우 루루', c:'꽃향기를 좋아하는 다정한 주황 여우 — 그림: 지피왕자'},
 v83f_dori:{t:'🐿️ 다람쥐 도리', c:'복슬복슬 꼬리의 손재주 좋은 다람쥐 — 그림: 지피왕자'},
 v83f_popo:{t:'🐻 곰돌이 포포', c:'커다란 포옹으로 친구를 안아 주는 푸근한 곰 — 그림: 지피왕자'},
 v83f_mangwol:{t:'🦌 꽃사슴 망울이', c:'꽃 화관을 쓴 눈망울 맑은 꽃사슴 — 그림: 지피왕자'}
};
function imgBtn(key,cls,inner,extra){
 var m=IMG_META[key]||{t:key,c:''};
 return '<button type="button" class="'+(cls||'v83mbtn')+'" data-v83img="'+esc(key)+'" data-v83imgtitle="'+esc(m.t)+'" data-v83imgcap="'+esc(m.c)+'" aria-label="'+esc(m.t)+' 크게 보기"'+(extra||'')+'>'+inner+'</button>';
}
function imgSheet(key){
 var m=IMG_META[key]||{t:'그림',c:''}; var src=IMG83[key]||''; if(!src)return;
 sheet(esc(m.t), '<img class="v83imgbig" src="'+src+'" alt="'+esc(m.t)+' — 제작: 지피왕자"><p class="v83bigcap">'+esc(m.c)+'</p>'+closeBtn());
}
function book83Html(){
 var bk=D83.littleStar||{}; var rd=isStarRead(); var open=!!openStar;
 var h='<div class="v77card v80book v81star v83book" id="v83BookLittleStar" data-open="'+(open?'1':'0')+'" data-read="'+(rd?'1':'0')+'">'+
  '<h3>'+(rd?'✅ ':'📖 ')+esc((bk.ic||'🌟')+' '+(bk.title||'《마음속에 작은 별 하나》'))+' <span class="v80newtag">🆕 v83</span> <small>'+esc(bk.sub||'')+' · '+esc(bk.credit||'제작: 지피왕자')+'</small></h3>'+
  '<span class="v77tag gold">'+esc(bk.credit||'제작: 지피왕자')+'</span> <span class="v77tag grn">'+esc(bk.tag||'')+'</span> <span class="v77tag">'+esc(bk.source||'')+'</span>'+
  '<div class="v83coverbar">'+imgBtn('v83cover1','v83coverimg','<img src="'+(IMG83.v83cover1||'')+'" alt="《마음속에 작은 별 하나》 표지 ① — 제작: 지피왕자" loading="lazy"><span>표지 ① · 별빛 유리병</span>')+imgBtn('v83cover2','v83coverimg','<img src="'+(IMG83.v83cover2||'')+'" alt="《마음속에 작은 별 하나》 표지 ② — 제작: 지피왕자" loading="lazy"><span>표지 ② · 별이 든 병</span>')+'</div>'+
  '<p class="v74note">'+esc(bk.desc||'')+'</p>'+
  '<div class="v77btns"><button type="button" class="v77btn'+(open?' soft':'')+'" data-v83staropen="1">'+(open?'접기':'📖 펼쳐 읽기')+'</button>'+
  (rd?'<span class="v77tag">✅ 완독한 책</span>':'<button type="button" class="v77btn gold" data-v83starfin="1">✅ 다 읽었어요 (완독)</button>')+'</div>';
 if(open){
  h+='<div class="v80bookbody" id="v83BodyStar"><div class="v83coverfig">'+imgBtn('v83cover1','v83coverimg','<img src="'+(IMG83.v83cover1||'')+'" alt="《마음속에 작은 별 하나》 표지 ① — 제작: 지피왕자" loading="lazy"><span>표지 ① — 별빛 유리병</span>')+imgBtn('v83cover2','v83coverimg','<img src="'+(IMG83.v83cover2||'')+'" alt="《마음속에 작은 별 하나》 표지 ② — 제작: 지피왕자" loading="lazy"><span>표지 ② — 별이 든 유리병</span>')+'</div>'+starBlocks83(bk)+'</div>';
  if(!rd)h+='<div class="v77btns"><button type="button" class="v77btn gold" data-v83starfin="1">✅ 다 읽었어요 (완독)</button></div>';
 }
 h+='</div>';
 return h;
}
function toggleStarBook(open){
 var was=isStarRead();
 openStar=!!open;
 if(open){ var first=markStarRead(); if(first){ try{grant(12,0);}catch(e){} try{addSys('🌟 지피왕자 신간 《마음속에 작은 별 하나》 완독! ⭐ XP +12');}catch(e){} toast('🌟 《마음속에 작은 별 하나》 완독! ⭐ XP +12',2800); } }
 renderStarCard(true);
}
function finishStarBook(){
 var first=markStarRead();
 if(first){ try{grant(12,0);}catch(e){} try{addSys('🌟 지피왕자 신간 《마음속에 작은 별 하나》 완독! ⭐ XP +12');}catch(e){} toast('🌟 《마음속에 작은 별 하나》 완독! ⭐ XP +12',2800); }
 renderStarCard(true);
}
function renderStarCard(force){
 var card=Q('v83BookLittleStar'); if(!card)return;
 var want=openStar?'1':'0'; var rd=isStarRead()?'1':'0';
 if(!force&&card.getAttribute('data-open')===want&&card.getAttribute('data-read')===rd)return;
 var tmp=D.createElement('div'); tmp.innerHTML=book83Html(); var nc=tmp.firstChild;
 card.parentNode.replaceChild(nc,card);
}

var CODE9_SUB='오늘 직접 고친 실전 사례 · 1~2분';
var CODE9_TITLE='<video controls playsinline>로 정지 썸네일을 진짜 영화관으로 바꾸는 법';
function code9Html(){
 return '<h3>💻 1분 코딩 #9 《'+esc(CODE9_TITLE)+'》</h3>'+
 '<p>오늘 영상관에서 진짜로 고친 이야기를 1~2분에 풀어 써요.</p>'+
 '<h5>① 무슨 일이 있었나</h5><p>왕국 영상관에서 회차 썸네일을 눌러도 영상이 시작되지 않고 <b>정지 사진만 크게</b> 보였어요. 영상은 밖으로 나가는 «muse.ai»·«MP4» 버튼으로만 열 수 있었지요.</p>'+
 '<h5>② 원인 — 썸네일이 «사진 확대»로 연결돼 있었어요</h5><p>썸네일 버튼이 이미지 크게 보기(zoom)를 열도록 되어 있었어요. 그리고 영상 주소도 GitHub의 <b>blob</b> 주소라서 그대로는 재생이 안 됐어요. blob 주소는 «사람이 보는 페이지»라서 동영상 파일이 아니거든요.</p>'+
 '<h5>③ 해결 — 진짜 &lt;video&gt; 플레이어를 팝업 안에 넣었어요</h5><p>썸네일을 누르면 팝업이 열리고 그 안에 <b>&lt;video controls playsinline poster=\"썸네일\"&gt;</b>가 떠요. poster는 영상이 시작되기 전에 보여 주는 사진이에요.</p>'+
 '<div class="v74code">&lt;video id="v83VidVideo" controls playsinline poster="썸네일 사진" src="https://raw.githubusercontent.com/.../video.mp4"&gt;&lt;/video&gt;</div>'+
 '<h5>④ 주소는 «raw.githubusercontent.com»으로 바꿔요</h5><div class="v74code">// blob = 사람이 보는 페이지 (재생 X)\nhttps://github.com/greendreamstudio/green/blob/main/mallang/videos/24_....mp4\n\n// raw = 진짜 파일 (재생 O)\nhttps://raw.githubusercontent.com/greendreamstudio/green/main/mallang/videos/24_....mp4</div>'+
 '<h5>⑤ playsinline을 꼭 넣어 주세요</h5><p>아이폰에서는 이 글자가 없으면 영상이 화면 밖으로 튀어나가요. <b>controls</b>(재생 버튼) · <b>playsinline</b>(화면 안에서 재생) · <b>poster</b>(썸네일 사진) 세 가지가 한 세트예요.</p>'+
 '<h5>⑥ 재생이 안 되는 곳도 있어요 — 폴백을 함께 둬요</h5><p>영상이 로드되다 실패하면 <b>error</b> 이벤트가 와요. 그때는 «MP4 열기»·«주소 복사» 버튼을 안내해요. 어떤 환경에서도 막히지 않게요!</p>'+
 '<div class="v74code">video.addEventListener("error", function(){\n  msg.hidden = false;\n  msg.textContent = "여기서는 바로 재생되지 않아요 — MP4 열기·주소 복사를 눌러 주세요.";\n});</div>'+
 '<h5>⑦ 오늘의 결과</h5><p>영상관 1~28호 + 보너스 모든 회차가 팝업 안에서 <b>진짜 영화관</b>처럼 재생돼요. 오늘 새로 도착한 《누에의 꿈》 10초 단편도 28호로 함께 들어왔어요!</p>'+
 '<p class="v82note">※ 코드는 어렵지 않게 «원리»만 설명해요. 진짜 코드가 궁금하면 언제든 초록공주에게 물어보세요!</p>';
}
function isCode9Read(){ try{ var s=lsGet('gdf_v74_books',{}); return !!(s.read&&s.read.c9); }catch(e){ return false; } }
function markCode9(){ var s=lsGet('gdf_v74_books',{}); if(!s.read||typeof s.read!=='object')s.read={}; var first=!s.read.c9; if(first){ s.read.c9=Date.now(); lsSet('gdf_v74_books',s); } return first; }
function openCode9(){
 var first=markCode9();
 sheet('💻 1분 코딩 #9 <small>'+esc(CODE9_SUB)+'</small>', '<div class="v82coderesult v83c9">'+code9Html()+'</div><div class="v82sh-foot"><button type="button" class="v82btn gold" data-v82shclose="1">닫기</button></div>');
 refreshCode9Row();
 try{ var n=0; var iv=setInterval(function(){ try{refreshCode9Row();}catch(e){} if(++n>=10)clearInterval(iv); },150); }catch(e){}
 if(first){ try{grant(6,0);}catch(e){} try{addSys('💻 1분 코딩 #9 완독! ⭐ XP +6 — «<video controls playsinline>로 정지 썸네일을 진짜 영화관으로 바꾸는 법»');}catch(e){} }
}
function refreshCode9Row(){
 try{
  var r=D.querySelector('#v82CodeList [data-v83code]'); if(!r)return;
  var rd=isCode9Read(); r.classList.toggle('read',rd);
  var ck=r.querySelector('.ck'); if(ck)ck.textContent=rd?'✓':'○';
  var sm=r.querySelector('.tt small'); if(sm){ var tx=sm.textContent.replace(/ · ✅ 읽음$/,''); sm.textContent=rd?(tx+' · ✅ 읽음'):tx; }
 }catch(e){}
}
/* 365 달력 다시 그린 뒤 #v82CalSong 재부착 (v82 관찰자가 det 교체로 끊기는 문제 보완) */
function calInsertSong83(){
 try{
  var det=Q('v77CalDetail'); if(!det)return;
  if(det.querySelector('#v82CalSong')||D.getElementById('v82CalSong'))return;
  var h3=det.querySelector('h3'); if(!h3||!/2026년 12월 30일/.test(h3.textContent||''))return;
  var S=(V82D.sunoNew)||{};
  var items=(S.items&&S.items.length)?S.items:[{ver:'Ver.1',url:'https://suno.com/s/UVxd0JKsE7YJzqVB'},{ver:'Ver.2',url:'https://suno.com/s/kjzHBWXwmJzPlxXl'}];
  var d=D.createElement('div'); d.id='v82CalSong'; d.className='v82calsong';
  d.innerHTML='<b>🌱 12월 30일 수요일 — 수노 신곡 《'+esc(S.title||'별을 심어요')+'》</b>'+
   '<div class="v82calsong-l">'+items.map(function(it){return '<a class="pk v82vlink" data-v82ext="1" data-v83ext="'+esc(it.url)+'" href="'+esc(it.url)+'">🌱 별을 심어요 '+esc(it.ver)+' ↗</a>';}).join('')+'</div>'+
   '<small>수요일마다 찾아오는 수노 신곡 · 제작: 수노 (czkimsh)</small>';
  det.insertBefore(d, det.firstChild);
 }catch(e){}
}
function calEnsureNow83(){
 try{ if(V82.calEnsure82){ try{V82.calEnsure82();}catch(e){} } }catch(e){}
 calInsertSong83();
}
function calEnsure83(){
 try{
  var box=Q('v77calBody'); if(!box)return;
  if(!box.__v83calobs&&W.MutationObserver){ box.__v83calobs=1; try{ new W.MutationObserver(function(){ setTimeout(calEnsureNow83,0); setTimeout(calEnsureNow83,120); }).observe(box,{childList:true}); }catch(e){} }
  calEnsureNow83();
 }catch(e){}
}
function ensureBooks83(){
 try{
  var box=Q('v74booksBody'); if(!box)return;
  /* 1분 코딩 #9 — 목록 행 + 제목 */
  var list=Q('v82CodeList');
  if(list){
   var h3=list.querySelector('h3'); if(h3&&h3.textContent.indexOf('#1~#8')>=0){ h3.innerHTML=h3.innerHTML.replace('1분 코딩 #1~#8','1분 코딩 #1~#9'); }
   var rows=list.querySelector('.v82codelist-rows');
   if(rows&&!rows.querySelector('[data-v83code]')){
    var rd=isCode9Read();
    var b=D.createElement('button'); b.type='button'; b.className='v82coderow'+(rd?' read':''); b.setAttribute('data-v83code','c9'); b.setAttribute('data-no','9');
    b.innerHTML='<span class="ck" aria-hidden="true">'+(rd?'✓':'○')+'</span><span class="tt"><b>#9 &lt;video controls playsinline&gt;로 정지 썸네일을 진짜 영화관으로 바꾸는 법</b><small>'+esc(CODE9_SUB)+(rd?' · ✅ 읽음':'')+'</small></span><span class="ar" aria-hidden="true">▸</span>';
    rows.appendChild(b);
   }
  }
  refreshCode9Row();
  /* 🌟 신간 책 카드 */
  var card=Q('v83BookLittleStar');
  var want=openStar?'1':'0'; var rd2=isStarRead()?'1':'0';
  if(card){
   if(card.getAttribute('data-open')!==want||card.getAttribute('data-read')!==rd2){ renderStarCard(true); card=Q('v83BookLittleStar'); }
   var anchor=Q('v82BooksExtra');
   if(anchor&&anchor.parentNode&&card.previousElementSibling!==anchor){ anchor.parentNode.insertBefore(card,anchor.nextSibling); }
  } else {
   var tmp=D.createElement('div'); tmp.innerHTML=book83Html(); card=tmp.firstChild;
   var anchor2=Q('v82BooksExtra');
   if(anchor2&&anchor2.parentNode){ anchor2.parentNode.insertBefore(card,anchor2.nextSibling); }
   else {
    var toc=null; qsa(':scope > .v74card',box).forEach(function(c){ var h=c.querySelector('h3'); if(h&&h.textContent.indexOf('내 서재 목차')>=0)toc=c; });
    if(toc&&toc.parentNode)toc.parentNode.insertBefore(card,toc); else box.appendChild(card);
   }
  }
  /* 🐛 성잠이 변신 설정 — 양잠실에 연결 */
  var room=Q('v78SilkRoom');
  if(room&&!Q('v83SilkNote')){
   var d2=D.createElement('div'); d2.id='v83SilkNote'; d2.className='v83silk'; d2.innerHTML=silkNoteHtml();
   room.parentNode.insertBefore(d2,room.nextSibling);
  }
 }catch(e){W.__v83errs=(W.__v83errs||[]).concat('books:'+e);}
}
function silkNoteHtml(){
 return '<div class="v83silk-h"><b>🐛 성잠이 변신 설정</b></div>'+
  '<p class="v83silk-p">아기 누에 <b>성잠이</b>가 <b>비단 한복</b>을 입으면 <b>꼬마 여자아이로 변신!</b></p>'+
  '<div class="v83silk-l">'+
   '<button type="button" class="v83pill gold" data-v83ext="'+esc(D83.pdf||'')+'" data-v83extlabel="성잠이 비단 한복 PDF">📄 《성잠이 비단 한복》 PDF</button>'+
   '<button type="button" class="v83pill" data-v83ext="'+esc(D83.kstory||'')+'" data-v83extlabel="Kstory">📖 Kstory에서 보기</button>'+
   '<button type="button" class="v83pill play" data-v83vplay="28">🎬 《누에의 꿈》 10초 단편</button>'+
  '</div>';
}

/* ═══════════════ ⑤-b 🌟 지피왕자 특별전 (새 그림 9장: 표지 2 + 6총사) ═══════════════ */
function museumEnsure83(){
 try{
  var sec=Q('museum'); if(!sec)return;
  if(Q('v83MuseumFriends'))return;
  var ref=Q('v82Museum')||Q('v81Museum')||sec.querySelector('h2');
  var d=D.createElement('div'); d.id='v83MuseumFriends'; d.className='v77card v83museum';
  var g='';
  g+=imgBtn('v83cover1','v83mbtn','<img src="'+(IMG83.v83cover1||'')+'" alt="《마음속에 작은 별 하나》 표지 ① — 제작: 지피왕자" loading="lazy"><span>표지 ①</span>');
  g+=imgBtn('v83cover2','v83mbtn','<img src="'+(IMG83.v83cover2||'')+'" alt="《마음속에 작은 별 하나》 표지 ② — 제작: 지피왕자" loading="lazy"><span>표지 ②</span>');
  g+=imgBtn('v83f_chorong','v83mbtn','<img src="'+(IMG83.v83f_chorong||'')+'" alt="꼬마 용 초롱이 — 제작: 지피왕자" loading="lazy"><span>🐉 초롱이</span>');
  g+=imgBtn('v83f_six','v83mbtn wide','<img src="'+(IMG83.v83f_six||'')+'" alt="《숲속 동물 친구들의 비밀》 6총사 — 제작: 지피왕자" loading="lazy"><span>🐉🐢🦊🐿️🐻🦌 6총사 단체</span>');
  g+=imgBtn('v83f_toto','v83mbtn','<img src="'+(IMG83.v83f_toto||'')+'" alt="거북이 토토 — 제작: 지피왕자" loading="lazy"><span>🐢 토토</span>');
  g+=imgBtn('v83f_ruel','v83mbtn','<img src="'+(IMG83.v83f_ruel||'')+'" alt="여우 루루 — 제작: 지피왕자" loading="lazy"><span>🦊 루루</span>');
  g+=imgBtn('v83f_dori','v83mbtn','<img src="'+(IMG83.v83f_dori||'')+'" alt="다람쥐 도리 — 제작: 지피왕자" loading="lazy"><span>🐿️ 도리</span>');
  g+=imgBtn('v83f_popo','v83mbtn','<img src="'+(IMG83.v83f_popo||'')+'" alt="곰돌이 포포 — 제작: 지피왕자" loading="lazy"><span>🐻 포포</span>');
  g+=imgBtn('v83f_mangwol','v83mbtn','<img src="'+(IMG83.v83f_mangwol||'')+'" alt="꽃사슴 망울이 — 제작: 지피왕자" loading="lazy"><span>🦌 망울이</span>');
  d.innerHTML='<h3>🌟 v83 지피왕자 특별전 — 《마음속에 작은 별 하나》 표지 2장 · 《숲속 동물 친구들의 비밀》 6총사 <span class="v80newtag">🆕 v83</span> <small>그림: 지피왕자 · 누르면 크게 감상</small></h3>'+
   '<p class="v77sub">어젯밤 도착한 지피왕자의 새 그림 9장! 표지 2장과 6총사(초롱이 · 토토 · 루루 · 도리 · 포포 · 망울이)를 한자리에서 감상해요.</p>'+
   '<div class="v83mgrid">'+g+'</div>'+
   '<p class="v77note">6총사 — 🐉 초롱이(꼬마 용) · 🐢 토토(행운 거북이) · 🦊 루루(여우) · 🐿️ 도리(다람쥐) · 🐻 포포(곰돌이) · 🦌 망울이(꽃사슴) · 그림 제작: 지피왕자</p>';
  if(ref&&ref.parentNode){ if(ref.id==='v82Museum'||ref.id==='v81Museum')ref.parentNode.insertBefore(d,ref.nextSibling); else ref.insertAdjacentElement('afterend',d); }
  else sec.insertBefore(d,sec.firstChild);
 }catch(e){W.__v83errs=(W.__v83errs||[]).concat('museum:'+e);}
}
function storyEnsure83(){
 try{
  var st=Q('v77Story_forest'); if(!st)return;
  if(!st.querySelector('.ch'))return; /* 펼쳤을 때만 */
  if(Q('v83StorySix'))return;
  var d=D.createElement('div'); d.id='v83StorySix'; d.className='v83storysix';
  d.innerHTML=imgBtn('v83f_six','v83pill play','🐉🐢🦊🐿️🐻🦌 6총사 공식 일러스트 보기');
  var ref=st.querySelector('.v82storyfig')||st.querySelector('.ch'); if(ref&&ref.parentNode)ref.parentNode.insertBefore(d,ref.nextSibling); else st.appendChild(d);
 }catch(e){}
}

/* ═══════════════ ⑥ 🎮 그린스 79 Games · 2026-12-31 04:01 ═══════════════ */
var NEWG=D83.greens||{};
function applyGreens83(){
 try{
  var g=V77.DATA&&V77.DATA.green;
  if(g&&NEWG.stats){
   if(NEWG.asOf)g.asOf=NEWG.asOf; g.stats=NEWG.stats; if(NEWG.top)g.top=NEWG.top; if(NEWG.new)g.new=NEWG.new;
   if(Array.isArray(g.all)&&NEWG.allExtra){
    g.all=g.all.filter(function(it){return !(it&&(it.no===15||it.no===16));});
    NEWG.allExtra.forEach(function(it){ g.all.push({no:it.no,ic:it.ic,name:it.name,tabs:it.tabs,links:it.links,note:it.note}); });
   }
  }
  if(V81D.greens&&NEWG.stats){ V81D.greens.stats=NEWG.stats; V81D.greens.asOf=NEWG.asOf; V81D.greens.top=NEWG.top; V81D.greens.new=NEWG.new; }
  if(V82D.greens&&NEWG.stats){ V82D.greens.stats=NEWG.stats; V82D.greens.asOf=NEWG.asOf; V82D.greens.top=NEWG.top; V82D.greens.new=NEWG.new; V82D.greens.note=NEWG.note; V82D.greens.totalLabel=NEWG.totalLabel; if(Array.isArray(V82D.greens.allExtra)){ V82D.greens.allExtra.length=0; NEWG.allExtra.forEach(function(it){V82D.greens.allExtra.push(it);}); } }
 }catch(e){}
}
var GREENS_REPS=[
 ['74 Games · Power 72 · Top 95.3% · 🥇8 🥈4 🥉5','79 Games · Power 72 · Top 95.3% · 🥇8 🥈7 🥉5'],
 ['🥇8 🥈4 🥉5','🥇8 🥈7 🥉5'],
 ['74게임','79게임'],['74 Games','79 Games'],
 ['최신판(bwe4p)','최고 1,530탭(bwe4p)'],['최신판(8vsaz)','최고 1,259탭(8vsaz)'],
 ['청계 청둥오리 청룡 대모험(bwe4p)','청계 청둥오리 청룡 대모험(최고 1,530탭)'],
 ['프로젝트 Z 배틀로얄(8vsaz)','프로젝트 Z 배틀로얄(최고 1,259탭)'],
 ['그린스 전체 16종 (프로필 79게임)','그린스 전체 16종 (프로필 79게임)']
];
function patchGreensDom83(){
 try{
  var hosts=[Q('v77greensBody'),Q('v81awardsBody')];
  hosts.forEach(function(b){
   if(!b)return;
   var w=D.createTreeWalker(b,W.NodeFilter?W.NodeFilter.SHOW_TEXT:4,null,false); var n;
   while((n=w.nextNode())){
    var t=n.nodeValue; if(!t)continue; var o=t;
    GREENS_REPS.forEach(function(r){ if(t.indexOf(r[0])>=0)t=t.split(r[0]).join(r[1]); });
    if(t!==o)n.nodeValue=t;
   }
  });
 }catch(e){}
}
function awardsPatch83(){
 try{
  var b=Q('v81awardsBody'); if(!b)return;
  qsa('.v81awcard,.v81awrow',b).forEach(function(el){
   var html=el.innerHTML; var nh=html;
   nh=nh.replace(/7[0-9] Games · Power 72(?: \(\+\d+\))? · Top 95\.3%(?: · 🥇8 🥈\d+ 🥉\d+)?/g,'79 Games · Power 72 · Top 95.3% · 🥇8 🥈7 🥉5');
   nh=nh.replace(/최종판\(tpaga\)/g,'최신판(bwe4p)');
   nh=nh.replace(/73게임|74게임/g,'79게임');
   nh=nh.replace(/ 청계 청둥오리 청룡 대모험\(tpaga\)/g,' 청계 청둥오리 청룡 대모험(최고 1,530탭)');
   if(nh!==html)el.innerHTML=nh;
  });
  var w=D.createTreeWalker(b,W.NodeFilter?W.NodeFilter.SHOW_TEXT:4,null,false); var n;
  while((n=w.nextNode())){
   var t=n.nodeValue; if(!t)continue; var o=t;
   GREENS_REPS.forEach(function(r){ if(t.indexOf(r[0])>=0)t=t.split(r[0]).join(r[1]); });
   if(t!==o)n.nodeValue=t;
  }
 }catch(e){}
}
function awardsEnsure83(){
 try{
  var b=Q('v81awardsBody'); if(!b)return;
  if(!b.__v83obs&&W.MutationObserver){ b.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{awardsPatch83();}catch(e){}},0); }).observe(b,{childList:true,subtree:true}); }catch(e){} }
  awardsPatch83();
 }catch(e){}
}

/* ═══════════════ ⑦ 🎅 산타·눈송이 기본 OFF (설정 토글은 보존) ═══════════════ */
var xmasDone=false;
function xmasOff83(){
 if(xmasDone)return;
 try{
  var s=lsGet('gdf_v76_xmas_2026',{});
  if(!s.v83off){ s.on=false; s.v83off=true; lsSet('gdf_v76_xmas_2026',s); }
  if(!s.on)D.body.classList.remove('v76-xmas-on');
  xmasDone=true;
 }catch(e){}
}

/* ═══════════════ ⑧ 탭 후처리 · 관찰 · 이벤트 ═══════════════ */
function afterTab83(tab){
 try{
  if(tab==='royaltube'){ setTimeout(ensureTube83,60); setTimeout(ensureTube83,380); setTimeout(ensureTube83,900); }
  else if(tab==='v74books'){ setTimeout(ensureBooks83,60); setTimeout(ensureBooks83,380); setTimeout(ensureBooks83,900); setTimeout(storyEnsure83,640); setTimeout(storyEnsure83,1100); }
  else if(tab==='library'){ setTimeout(libEnsure83,80); setTimeout(libEnsure83,400); setTimeout(libEnsure83,900); }
  else if(tab==='v75tm'){ setTimeout(tmEnsure83,80); setTimeout(tmEnsure83,400); }
  else if(tab==='v77greens'){ applyGreens83(); setTimeout(function(){try{applyGreens83();patchGreensDom83();}catch(e){}},60); setTimeout(function(){try{applyGreens83();patchGreensDom83();}catch(e){}},380); }
  else if(tab==='v77cal'){ setTimeout(calEnsure83,80); setTimeout(calEnsure83,380); setTimeout(calEnsure83,900); }
  else if(tab==='v81awards'){ setTimeout(awardsEnsure83,100); setTimeout(awardsEnsure83,420); setTimeout(awardsEnsure83,900); setTimeout(patchGreensDom83,120); setTimeout(patchGreensDom83,440); }
  else if(tab==='museum'){ setTimeout(museumEnsure83,80); setTimeout(museumEnsure83,400); }
 }catch(e){}
}

function partial83(){
 try{ libEnsure83(); }catch(e){}
 try{ ensureTube83(); }catch(e){}
 try{ tmEnsure83(); }catch(e){}
 try{ ensureBooks83(); }catch(e){}
 try{ museumEnsure83(); }catch(e){}
}
function observe83(){
 try{
  ['royaltube','v75tmBody','library','museum'].forEach(function(id){
   var el=Q(id); if(el&&W.MutationObserver&&!el.__v83obs){ el.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{partial83();}catch(e){}},0); }).observe(el,{childList:true,subtree:true}); }catch(e){} }
  });
  var box=Q('v74booksBody');
  if(box&&W.MutationObserver&&!box.__v83obs){ box.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{ensureBooks83();storyEnsure83();}catch(e){}},0); }).observe(box,{childList:true,subtree:true}); }catch(e){} }
  var wrap=Q('v78TubeWrap');
  if(wrap&&W.MutationObserver&&!wrap.__v83obs){ wrap.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{ensureTube83();}catch(e){}},0); }).observe(wrap,{childList:true}); }catch(e){} }
  var tm=Q('v75tmBody');
  if(tm&&W.MutationObserver&&!tm.__v83obs){ tm.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{tmEnsure83();}catch(e){}},0); }).observe(tm,{childList:true}); }catch(e){} }
  var lib=Q('library');
  if(lib&&W.MutationObserver&&!lib.__v83obs){ lib.__v83obs=1; try{ new W.MutationObserver(function(){ setTimeout(function(){try{libEnsure83();}catch(e){}},0); }).observe(lib,{childList:true}); }catch(e){} }
 }catch(e){}
}

var bound83=false;
function bind83(){
 if(bound83)return; bound83=true;
 W.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest)return; var el;
  /* 1) 대문 v83 핫스팟 */
  if((el=t.closest('[data-v83g]'))){
   e.preventDefault(); e.stopPropagation();
   var id=el.getAttribute('data-v83g'); var h=GH_MAP[id];
   if(h&&h.act){ try{ h.act(); }catch(x){ W.__v83errs=(W.__v83errs||[]).concat('gh:'+x); } }
   return;
  }
  /* 2) 대문 힌트(상단 이동 · 핫스팟 반짝) */
  if((el=t.closest('#v78GateHint'))){
   e.preventDefault(); e.stopPropagation();
   var g=Q('v76Gate'); var box=Q('v78GateHintBox');
   var on=!(g&&g.classList.contains('v83-hint'));
   if(g)g.classList.toggle('v83-hint',on);
   if(box)box.classList.toggle('on',on);
   el.setAttribute('aria-pressed',on?'true':'false');
   return;
  }
  /* 3) 메뉴 행 */
  if((el=t.closest('[data-v83menu]'))){
   e.preventDefault(); e.stopPropagation();
   var it=menuActs[parseInt(el.getAttribute('data-v83menu'),10)];
   sheetClose();
   if(it&&it.act){ setTimeout(function(){try{it.act();}catch(x){}},50); }
   return;
  }
  /* 4) 도서 탭(📚 하단 바) → 내 서재 직행 (다른 화면 경유 0) */
  if((el=t.closest('[data-v78bar="v74books"]'))){
   e.preventDefault(); e.stopPropagation(); gotoDirect('v74books','life'); return;
  }
  /* 5) 홈 도서관 핫스팟 · PC 왼쪽 도서관 메뉴 → 직행 */
  if((el=t.closest('[data-v72k="library"],[data-v70side="library"]'))){
   e.preventDefault(); e.stopPropagation(); gotoDirect('library','life'); return;
  }
  /* 6) 영상 재생 */
  if((el=t.closest('[data-v83vplay]'))){
   e.preventDefault(); e.stopPropagation(); openVid(el.getAttribute('data-v83vplay')); return;
  }
  if((el=t.closest('[data-v82imgzoom]'))){
   var k=el.getAttribute('data-v82imgzoom')||'';
   if(/^v82t/.test(k)||k==='triov'||k==='v82tb'||k==='v83t28'){
    e.preventDefault(); e.stopPropagation();
    var key=(k==='v82tb')?'b':(k==='triov'?'15':(k==='v83t28'?'28':k.replace('v82t','')));
    openVid(key); return;
   }
  }
  /* 7) 영상 팝업 닫기 · 주소 복사 */
  if((el=t.closest('[data-v83vidclose]'))){ e.preventDefault(); e.stopPropagation(); closeVid(); return; }
  if((el=t.closest('[data-v83raw]'))){ e.preventDefault(); e.stopPropagation(); try{ if(V82.urlSheet)V82.urlSheet(el.getAttribute('data-v83raw'), el.getAttribute('data-v83rawlabel')||'영상 주소'); }catch(x){} return; }
  /* 8) 외부 링크 openExt 폴백 */
  if((el=t.closest('[data-v83ext]'))){
   e.preventDefault(); e.stopPropagation();
   openExt(el.getAttribute('data-v83ext'), el.getAttribute('data-v83extlabel')||'');
   return;
  }
  /* 9) 달력 수노 신곡 링크 — openExt 폴백 */
  if((el=t.closest('.v82calsong-l a, .v77cal-row .vv a'))){
   e.preventDefault(); e.stopPropagation();
   var href=el.getAttribute('href')||'';
   if(/^https?:/i.test(href)){ openExt(href,'수노 신곡'); }
   return;
  }
  /* 10) 도서관 힌트 · 숨은 핫스팟 */
  if((el=t.closest('[data-v83libhint]'))){
   e.preventDefault(); e.stopPropagation();
   var libw=Q('v70LibWrap'); var host=libw?libw.querySelector('.v70li-img'):null;
   var on2=!(host&&host.classList.contains('v83libhint'));
   if(host)host.classList.toggle('v83libhint',on2);
   el.setAttribute('aria-pressed',on2?'true':'false');
   el.textContent=on2?'💡 힌트 끄기':'💡 힌트';
   return;
  }
  if((el=t.closest('[data-v83lib]'))){
   e.preventDefault(); e.stopPropagation();
   var lk=el.getAttribute('data-v83lib');
   if(lk==='floor2'||lk==='floor2b'||lk==='floor2c'){
    openMenu('📚 2층 이야기 책장',[
     {ic:'📖',t:'Kstory 동화 4권',s:'말랑이공주 Kstory 신간 책장',act:function(){gotoDirect('v74books','life','#v81KstoryNew');}},
     {ic:'⭐',t:'지피왕자 책장',s:'《마음에 심은 작은 별》 · 《마음속에 작은 별 하나》',act:function(){gotoDirect('v74books','life','#v83BookLittleStar');}},
     {ic:'🦉',t:'왕국 철학과',s:'1분 생각 산책 10편',act:function(){gotoDirect('v81phil','life');}},
     {ic:'📜',t:'명언 도감',s:'오늘의 한 줄 · 명언 10개국어',act:function(){gotoDirect('v74quotes','life');}}
    ]);
   } else if(lk==='cat'){
    var cats=(W.__V77DATA&&W.__V77DATA.cats)||[]; var c=cats.length?cats[Math.floor(Math.random()*cats.length)]:{name:'냥이',mark:'🐱',trait:'창가에서 낮잠 자는 고양이',cheer:'냐옹! 따뜻한 창가 자리예요.'};
    sheet('🐱 창가의 깜짝 냥이', '<div class="v83relic-sheet"><div class="v83rs-ic">'+(c.mark||'🐱')+'</div><b>'+esc(c.name||'냥이')+'</b> <span class="v77tag">창가 고양이</span><p class="v83p">'+esc(c.trait||'')+'</p><p class="v82note">'+esc(c.cheer||'')+'</p><div class="v82sb-btns"><button type="button" class="v82btn gold" data-v83goto="v77cats">🐱 고양이 박물관 가기</button><button type="button" class="v82btn soft" data-v82shclose="1">닫기</button></div></div>');
   } else if(lk==='globe'){
    openMenu('🌍 지구본 — 세계 · 여행',[
     {ic:'🌍',t:'세계 카드 도감',s:'세계의 나라와 문화 카드',act:function(){gotoDirect('v73world','life');}},
     {ic:'🍊',t:'제주도 · 미래 여행',s:'여행·생태 카드 · 제주도 이야기',act:function(){gotoDirect('v75trips','life');}}
    ]);
   } else if(lk==='lamp'){
    gotoDirect('v74books','life','#v82CodeList');
    toast('💡 전등 아래 «1분 코딩» 책이 펼쳐졌어요!',2600);
   }
   return;
  }
  /* 11) 시트 안 goto 버튼 */
  if((el=t.closest('[data-v83goto]'))){
   e.preventDefault(); e.stopPropagation();
   var gt=el.getAttribute('data-v83goto'); sheetClose(); gotoDirect(gt, el.getAttribute('data-v83gcat')||null, el.getAttribute('data-v83gsel')||null); return;
  }
  /* 12) 타임머신 유물 알약 · 관련 도서 */
  if((el=t.closest('[data-v83relic]'))){ e.preventDefault(); e.stopPropagation(); relicSheet(el.getAttribute('data-v83relic')); return; }
  if((el=t.closest('[data-v83relicbook]'))){ e.preventDefault(); e.stopPropagation(); openTimeBook(el.getAttribute('data-v83relicbook')); return; }
  /* 13) 1분 코딩 #9 */
  if((el=t.closest('[data-v83code]'))){ e.preventDefault(); e.stopPropagation(); openCode9(); return; }
  /* 14) 신간 책 */
  if((el=t.closest('[data-v83staropen]'))){ e.preventDefault(); e.stopPropagation(); toggleStarBook(!openStar); return; }
  if((el=t.closest('[data-v83starfin]'))){ e.preventDefault(); e.stopPropagation(); finishStarBook(); return; }
  /* 15) 소원 다시 뽑기 */
  if((el=t.closest('[data-v83wishagain]'))){ e.preventDefault(); e.stopPropagation(); wishSheet(); return; }
  /* 16) 지피왕자 새 그림 크게 보기 */
  if((el=t.closest('[data-v83img]'))){ e.preventDefault(); e.stopPropagation(); imgSheet(el.getAttribute('data-v83img')); return; }
  /* 17) 동화 펼침 뒤 6총사 일러스트 버튼 */
  if(t.closest('[data-v77bookopen]')){ setTimeout(function(){ try{storyEnsure83();}catch(x){} },260); setTimeout(function(){ try{storyEnsure83();}catch(x){} },700); }
  /* 18) 달력 날짜·달 이동 뒤 수노 신곡 카드 재부착 */
  if(t.closest('[data-v77calday],[data-v77calnav]')){ setTimeout(function(){ try{calEnsure83();}catch(x){} },40); setTimeout(function(){ try{calEnsure83();}catch(x){} },200); }
 },true);
 D.addEventListener('keydown',function(e){ if(e.key==='Escape'){ try{closeVid();}catch(x){} } });
}

function tick83(){
 try{ xmasOff83(); }catch(e){}
 try{ applyGreens83(); }catch(e){}
 try{ buildGate83(); }catch(e){}
 try{ ensureGateHintText(); }catch(e){}
 try{ libEnsure83(); }catch(e){}
 try{ ensureTube83(); }catch(e){}
 try{ tmEnsure83(); }catch(e){}
 try{ ensureBooks83(); }catch(e){}
 try{ refreshCode9Row(); }catch(e){}
 try{ calEnsure83(); }catch(e){}
 try{ museumEnsure83(); }catch(e){}
 try{ storyEnsure83(); }catch(e){}
 try{ observe83(); }catch(e){}
 try{ patchGreensDom83(); }catch(e){}
 try{ awardsEnsure83(); }catch(e){}
}

var booted83=false;
function boot83(){
 try{ bind83(); }catch(e){ W.__v83errs=(W.__v83errs||[]).concat('bind:'+e); }
 try{ xmasOff83(); }catch(e){}
 try{ applyGreens83(); }catch(e){}
 try{ buildGate83(); }catch(e){}
 try{ ensureGateHintText(); }catch(e){}
 try{ observe83(); }catch(e){}
 try{
  var _show=W.gdfShowTab;
  if(_show&&!_show.__v83){
   var _sh=function(tab,cat){ var r=_show.apply(this,arguments); try{ afterTab83(tab||''); }catch(e){} setTimeout(function(){try{afterTab83(tab||'');}catch(e){}},340); return r; };
   _sh.__v83=true; W.gdfShowTab=_sh;
  }
 }catch(e){}
 if(!booted83){ booted83=true; try{ tick83(); }catch(e){} setInterval(function(){ try{tick83();}catch(e){} }, 1400); }
}
if(D.readyState==='loading'){ D.addEventListener('DOMContentLoaded',function(){ setTimeout(boot83,120); }); } else { setTimeout(boot83,120); }
setTimeout(boot83,500); setTimeout(boot83,1300); setTimeout(boot83,2500);
try{ boot83(); }catch(e){}

V83.buildGate83=buildGate83; V83.ensureTube83=ensureTube83; V83.tubeHtml83=tubeHtml83; V83.openVid=openVid; V83.closeVid=closeVid;
V83.ensureBooks83=ensureBooks83; V83.libEnsure83=libEnsure83; V83.tmEnsure83=tmEnsure83; V83.applyGreens83=applyGreens83;
V83.openExt=openExt; V83.openCode9=openCode9; V83.toggleStarBook=toggleStarBook; V83.GH=GH; V83.videos83=videos83; V83.rawUrl=rawUrl;
V83.ensureGateHintText=ensureGateHintText; V83.gateEnter=gateEnter; V83.museumEnsure83=museumEnsure83; V83.imgSheet=imgSheet; V83.tick83=tick83; V83.calEnsure83=calEnsure83;
})();


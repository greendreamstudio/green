/* ═══════════════════════════════════════════════════════════════════
   v82 · 🎟️ 피클 초대 팝업 · invite.html · 🎬 영상관 아코디언(1~27호) ·
   💻 1분 코딩 #1~#8 목록/서랍 · ✍️ AI 4파전 서랍 · 🌾 나의 밭 접기/자동 가꾸기 ·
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

/* ───────────── 🎬 영상관 — 1~27호 + 보너스 아코디언 (제목만 → 탭 시 펼침) ───────────── */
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
  '<h3>🎬 왕국 영상관 — 말랑이공주·달랑이 5초 영상 1~27호 + 🎁 보너스 <small>제목을 누르면 썸네일·설명·버튼이 펼쳐져요 (미니앱 용량 0KB)</small></h3>'+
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
  extA('https://github.com/greendreamstudio/green/blob/main/mallang/videos/INDEX.md','📋 mallang/videos/INDEX.md (1~27호 목록) ↗','pk')+'</div>'+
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

/* ───────────── 💻 1분 코딩 #1~#8 · ✍️ AI 4파전 · 🪵 책장 · 내 서재 추가 카드 ───────────── */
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
 var h='<h3>💻 1분 코딩 #1~#8 <small>제목을 누르면 서랍에서 본문이 열려요 · 본 글엔 ✓ 체크</small></h3>'+
  '<div class="v82codelist-rows">';
 L.forEach(function(b){
  var rd=isCodeRead(b.id);
  h+='<button type="button" class="v82coderow'+(rd?' read':'')+'" data-v82code="'+esc(b.id)+'" data-no="'+b.no+'">'+
   '<span class="ck" aria-hidden="true">'+(rd?'✓':'○')+'</span>'+
   '<span class="tt"><b>#'+b.no+' '+esc(b.title)+'</b><small>'+esc(b.sub||'')+(rd?' · ✅ 읽음':'')+'</small></span>'+
   '<span class="ar" aria-hidden="true">▸</span></button>';
 });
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
    '<li><b>영상관 기록</b> — 영상 1~27호 + 보너스 · 14호 《AI 비서의 황당한 전화》 22초 개그 · 영화 《별을 기다리는 작은 정원》 30초 예고편</li>'+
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
  coding:'내 서재 → 1분 코딩 #1~#8 중 하나라도 읽으면 열려요',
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
   '<button type="button" class="v82dwinv-btn" data-v82veropen="1">📜 v82 달라진 점</button>';
  b.appendChild(wrap);
 }catch(e){}
}
/* ───────────── 🔊 외부 링크 안내 (미니앱: 새 창 타깃 제거) ───────────── */
function patchNames82(){
 try{
  var vb=Q('v79VaultTubeBtn'); if(vb&&vb.innerHTML.indexOf('1~27호')<0) vb.innerHTML='🎬 <b>왕국 영상관</b> <small>말랑이공주·달랑이 5초 영상 1~27호 보기 →</small>';
  var b=qs('#subTabs button[data-tab="royaltube"]'); if(b){ b.setAttribute('data-name','🎬 왕국 영상관'); if(b.textContent.indexOf('영상관')<0)b.textContent='🎬 왕국 영상관'; b.setAttribute('data-v81kw','왕실튜브 영상관 말랑이공주 달랑이 5초 영상 티저 영화관 27호 초대장 invite'); }
  var kt=Q('v79TubeChatBtn'); if(kt)kt.setAttribute('aria-label','왕국 영상관 열기 — 5초 영상 1~27호');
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

V82.afterTab82=afterTab82; V82.applyBooks82=applyBooks82; V82.applyGreens82=applyGreens82; V82.tubeHtml82=tubeHtml82;
V82.showInvite=showInvite; V82.hideInvite=hideInvite; V82.avatarApply82=avatarApply82; V82.farmEnsure82=farmEnsure82;
V82.sheetOpen=sheetOpen; V82.sheetClose=sheetClose; V82.urlSheet=urlSheet; V82.booksExtraHtml82=booksExtraHtml82;
})();

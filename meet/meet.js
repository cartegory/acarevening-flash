(function(){
/* ===== 내 사이트에 맞게 고치는 곳 ===== */
var CFG={
  board:'/meetboard',                 // 게시판을 넣은 페이지 주소
  write:'/meetboard?bmode=write',     // 그 게시판의 글쓰기 주소
  page:'/meet',                      // MEET! 페이지 주소(메인에서 '전체 보기'로 연결)
  official:['A CAR EVENING'],         // 이 닉네임으로 올린 글은 공식 모임(빨간 표시, 맨 위 고정)
  max:30                              // 불러올 최근 글 수
};
/* ==================================== */

var root=document.getElementById('acm');if(!root||root.dataset.ready)return;root.dataset.ready=1;
if(!root.querySelector('#acmFeed'))root.innerHTML="<div class=\"acm-page\">\n    <main class=\"acm-tl\">\n      <div class=\"acm-colhead\">\n        <div class=\"acm-t\"><h1>MEET!</h1><span>누구나 여는 차 모임</span></div>\n        <div class=\"acm-tabs\" role=\"tablist\">\n          <button class=\"on\" data-f=\"up\" role=\"tab\">다가오는 모임</button>\n          <button data-f=\"past\" role=\"tab\">기록</button>\n          <button data-f=\"all\" role=\"tab\">전체</button>\n        </div>\n      </div>\n\n      <form class=\"acm-compose\" id=\"acmForm\" autocomplete=\"off\">\n        <div class=\"acm-av ghost\" id=\"acmMe\">나</div>\n        <div>\n          <textarea id=\"acmMemo\" maxlength=\"140\" rows=\"1\" placeholder=\"어디서 모일까요?\"></textarea>\n          <div class=\"acm-fields\">\n            <label><input id=\"acmDate\" type=\"date\" required aria-label=\"날짜\"></label>\n            <label><input id=\"acmTime\" type=\"time\" value=\"21:00\" required aria-label=\"시간\"></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/></svg><input id=\"acmAddr\" placeholder=\"주소\" required maxlength=\"40\" aria-label=\"주소\"></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5\"/></svg><select id=\"acmMax\" aria-label=\"인원\"><option value=\"5\">5대</option><option value=\"10\" selected>10대</option><option value=\"20\">20대</option><option value=\"0\">제한 없음</option></select></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M3 16v-3l2-5h14l2 5v3H3z\"/><circle cx=\"7.5\" cy=\"16.5\" r=\"1.8\"/><circle cx=\"16.5\" cy=\"16.5\" r=\"1.8\"/></svg><input id=\"acmCars\" placeholder=\"모이는 차\" required maxlength=\"30\" aria-label=\"모이는 차\"></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z\"/></svg><select id=\"acmMood\" aria-label=\"분위기\"><option>야간 카밋</option><option>모닝 커피</option><option>드라이브</option><option>세차</option><option>정비 품앗이</option></select></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1-4 4.2-6 8-6s7 2 8 6\"/></svg><input id=\"acmName\" placeholder=\"닉네임\" required maxlength=\"16\" aria-label=\"닉네임\"></label>\n            <label><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/></svg><input id=\"acmMy\" placeholder=\"내 차\" required maxlength=\"20\" aria-label=\"내 차\"></label>\n          </div>\n          <div class=\"acm-crow\">\n            <small>출발!을 누르면 바로 올라가요.</small>\n            <button class=\"acm-go\" type=\"submit\">출발!</button>\n          </div>\n        </div>\n      </form>\n\n      <div id=\"acmFeed\" aria-live=\"polite\"><div class=\"acm-empty\">모임을 불러오는 중이에요…</div></div>\n    </main>\n\n    <aside class=\"acm-side\">\n      <label class=\"acm-search\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input id=\"acmQ\" placeholder=\"차종·동네로 찾기\" aria-label=\"모임 찾기\"></label>\n      <div class=\"acm-box\"><h2>곧 출발</h2><div id=\"acmSoon\"></div></div>\n      <div class=\"acm-box\"><h2>MEET! 약속</h2>\n        <ol class=\"acm-rule\">\n          <li>공회전·급가속·소음은 없이, 머문 자리는 깨끗하게.</li>\n          <li>모임은 각자의 책임으로 열고 참여해요.</li>\n          <li>광고·판매 글은 지워질 수 있어요.</li>\n        </ol>\n      </div>\n    </aside>\n  </div>\n  <div class=\"acm-toast\" id=\"acmToast\" role=\"status\"></div>";
var MINI=root.dataset.mode==='mini';
if(MINI){root.classList.add('mini');var ht=root.querySelector('.acm-t');ht.insertAdjacentHTML('beforeend','<a class="acm-more" href="'+CFG.page+'">전체 보기 →</a>')}
var $=function(s){return root.querySelector(s)};
var esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var today=new Date();today.setHours(0,0,0,0);
var W=['일','월','화','수','목','금','토'];
var ymd=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
var ini=function(s){s=String(s||'');return ((s.match(/[A-Za-z0-9]+/)||[])[0]||s.replace(/\s/g,'')).slice(0,4).toUpperCase()||'?'};
var KEYS={'날짜':'date','시간':'time','주소':'addr','모이는 차':'cars','인원':'max','분위기':'mood','닉네임':'name','내 차':'my','메모':'memo'};
var I={
 join:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 7h11l-3-3M17 17H6l3 3"/><path d="M18 7v4M6 17v-4"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3l6 6-3 1-4 4 .5 4.5L13 20l-3.5-3.5L4 22l-.5-.5L9 16l-3.5-3.5L7 11l4.5.5 4-4z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'
};

/* 날짜 글자 → Date (2026-12-29, 2026.12.29, 12/29, 12.29, 12월 29일) */
function pdate(s){
  s=String(s||'').trim();var m;
  if(m=s.match(/(\d{4})\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/))return new Date(+m[1],m[2]-1,+m[3]);
  if(m=s.match(/(\d{1,2})\s*[-./월]\s*(\d{1,2})/)){var d=new Date(today.getFullYear(),m[1]-1,+m[2]);if(d<new Date(today-180*864e5))d.setFullYear(d.getFullYear()+1);return d}
  return null;
}
function dlabel(d){var n=Math.round((d-today)/864e5),b=(d.getMonth()+1)+'.'+d.getDate()+' ('+W[d.getDay()]+')';return n===0?'오늘 '+b:n===1?'내일 '+b:b}
function dleft(d){var n=Math.round((d-today)/864e5);return n===0?'오늘':n===1?'내일':n>0?n+'일 뒤':''}

/* 게시글 페이지 HTML → 양식 칸 읽기 (화면 구조와 상관없이 "날짜: …" 줄을 찾음) */
function readPost(html,url){
  var doc=new DOMParser().parseFromString(html,'text/html');
  doc.querySelectorAll('script,style,noscript,#acm').forEach(function(e){e.remove()});
  doc.querySelectorAll('br').forEach(function(b){b.replaceWith('\n')});
  doc.querySelectorAll('p,div,li,ul,ol,h1,h2,h3,h4,h5,h6,tr,td,th,dt,dd,section,article,nav,header,footer,main,aside,form,table,blockquote').forEach(function(e){e.prepend('\n');e.append('\n')});
  var text=(doc.body?doc.body.textContent:'').replace(/\u00a0/g,' ');
  var o={url:url},hit=0;
  Object.keys(KEYS).forEach(function(k){
    var re=new RegExp('^[ \\t]*'+k.replace(' ','\\s*')+'[ \\t]*[:：][ \\t]*(.*)$','m'),m=text.match(re);
    if(m&&m[1].trim()){o[KEYS[k]]=m[1].trim();hit++}
  });
  if(!o.date||hit<3)return null;
  o.d=pdate(o.date);if(!o.d)return null;
  o.max=parseInt(o.max,10)||0;
  o.idx=(url.match(/idx=(\d+)/)||[])[1]||url;
  o.pin=CFG.official.indexOf(o.name)>-1;
  return o;
}

/* 게시판 목록에서 글 주소 모으기 (아임웹 글 주소에는 bmode=view가 들어 있어요) */
function links(html){
  var doc=new DOMParser().parseFromString(html,'text/html'),seen={},out=[];
  doc.querySelectorAll('a[href*="bmode=view"]').forEach(function(a){
    var h=a.getAttribute('href');var u=new URL(h,location.origin+CFG.board);var id=u.searchParams.get('idx')||u.href;
    if(!seen[id]){seen[id]=1;out.push(u.pathname+u.search)}
  });
  return out.slice(0,CFG.max);
}

var POSTS=[],filter='up',q='',WRITE='';
function findWrite(h){try{var wd=new DOMParser().parseFromString(h,'text/html'),wa=wd.querySelector('a[href*="bmode=write"]');if(wa){WRITE=new URL(wa.getAttribute('href'),location.origin+CFG.board).href;try{sessionStorage.setItem('acm-write',WRITE)}catch(e){}}}catch(e){}}
function load(){
  var ck='acm-cache-v1';
  try{var c=JSON.parse(sessionStorage.getItem(ck));if(c&&Date.now()-c.t<120000){POSTS=c.p.map(function(p){p.d=new Date(p.d);return p});render();fetch(CFG.board,{credentials:'same-origin'}).then(function(r){return r.text()}).then(findWrite).catch(function(){});return}}catch(e){}
  fetch(CFG.board,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){
    findWrite(h);
    var L=links(h);if(!L.length){POSTS=[];render();return}
    var out=[],i=0;
    function next(){
      if(i>=L.length){POSTS=out;try{sessionStorage.setItem(ck,JSON.stringify({t:Date.now(),p:out}))}catch(e){}render();return}
      var batch=L.slice(i,i+4);i+=4;
      Promise.all(batch.map(function(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){return readPost(t,u)}).catch(function(){return null})}))
        .then(function(r){r.forEach(function(p){if(p)out.push(p)});next()});
    }
    next();
  }).catch(function(){$('#acmFeed').innerHTML='<div class="acm-empty">모임을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</div>'});
}

function post(m){
  var past=m.d<today;
  return '<article class="acm-post'+(m.pin?' pin':'')+(past?' past':'')+'">'+
  (m.pin?'<div class="acm-pinline">'+I.pin+'고정된 모임</div>':'')+
  '<div class="acm-av">'+esc(ini(m.my||m.name))+'</div><div>'+
  '<div class="acm-l1"><b>'+esc(m.name||'익명')+'</b>'+(m.pin?'<span class="acm-badge">'+I.check+'</span>':'')+'<span class="sub">'+(m.my?'· '+esc(m.my):'')+'</span></div>'+
  (m.pin?'<div class="acm-official">A CAR EVENING 공식 모임</div>':'')+
  (m.memo?'<p class="acm-text">'+esc(m.memo)+'</p>':'<div style="height:8px"></div>')+
  '<a class="acm-wo" href="'+esc(m.url)+'">'+
    '<div class="bar"><span>WORK ORDER № '+esc(String(m.idx).slice(-4).padStart(4,'0'))+(m.mood?' · '+esc(m.mood):'')+'</span><span>'+(past?'':esc(dleft(m.d)))+'</span></div>'+
    (past?'<span class="acm-done">DONE</span>':'')+
    '<div class="acm-spec"><div><small>DATE</small><b>'+esc(dlabel(m.d))+'</b></div><div><small>TIME</small><b class="big">'+esc(m.time||'-')+'</b></div><div><small>ADDRESS</small><b>'+esc(m.addr||'-')+'</b></div><div><small>CARS</small><b>'+esc(m.cars||'누구나')+'</b></div></div>'+
  '</a>'+
  '<div class="acm-acts">'+
    (past?'':'<a href="'+esc(m.url)+'#comment">'+I.join+'<span>댓글로 합류'+(m.max?' · '+m.max+'대':'')+'</span></a>')+
    '<button data-share="'+esc(m.url)+'">'+I.share+'<span>공유</span></button>'+
  '</div></div></article>';
}

function render(){
  var L=POSTS.slice();
  if(filter==='up')L=L.filter(function(m){return m.d>=today});
  if(MINI)L=L.filter(function(m){return m.d>=today});
  if(filter==='past')L=L.filter(function(m){return m.d<today});
  if(q){var k=q.toLowerCase();L=L.filter(function(m){return [m.addr,m.cars,m.my,m.memo,m.name,m.mood].join(' ').toLowerCase().indexOf(k)>-1})}
  L.sort(function(a,b){return (b.pin-a.pin)||(filter==='past'?b.d-a.d:((a.d<today)-(b.d<today))||(a.d<today?b.d-a.d:a.d-b.d))});
  if(MINI)L=L.slice(0,3);
  $('#acmFeed').innerHTML=L.map(post).join('')+(MINI?'<div class="acm-minifoot"><a class="acm-go" href="'+CFG.page+'">모임 열기</a><a class="acm-ghost" href="'+CFG.page+'">MEET! 전체 보기</a></div>':'')||'<div class="acm-empty">'+(q?'찾는 모임이 없어요.':filter==='past'?'아직 기록이 없어요.':'아직 올라온 모임이 없어요. 첫 출발 신호를 보내 보세요.')+'</div>';
  var up=POSTS.filter(function(m){return m.d>=today}).sort(function(a,b){return a.d-b.d}).slice(0,3);
  $('#acmSoon').innerHTML=up.map(function(m){return '<a class="acm-row" href="'+esc(m.url)+'"><small>'+esc(dleft(m.d))+' · '+esc(m.time||'')+' · '+esc(m.addr||'')+'</small><b>'+esc(m.cars||'누구나')+'</b></a>'}).join('')||'<div class="acm-row"><small>예정된 모임이 없어요</small></div>';
}

function toast(t){var e=$('#acmToast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('show')},2200)}
function copy(t){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);
  return new Promise(function(ok){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();ok()});
}

root.querySelectorAll('.acm-tabs button').forEach(function(b){b.addEventListener('click',function(){root.querySelectorAll('.acm-tabs button').forEach(function(x){x.classList.toggle('on',x===b)});filter=b.dataset.f;render()})});
$('#acmQ').addEventListener('input',function(e){q=e.target.value.trim();render()});
$('#acmFeed').addEventListener('click',function(e){var b=e.target.closest('[data-share]');if(!b)return;copy(location.origin+b.dataset.share).then(function(){toast('링크를 복사했어요')},function(){toast(location.origin+b.dataset.share)})});
$('#acmDate').value=ymd(new Date(today.getTime()+864e5));$('#acmDate').min=ymd(today);
$('#acmMy').addEventListener('input',function(e){var v=e.target.value.trim(),a=$('#acmMe');a.textContent=v?ini(v):'나';a.classList.toggle('ghost',!v)});
function ids(h){var d=new DOMParser().parseFromString(h,'text/html'),o={};d.querySelectorAll('a[href*="bmode=view"]').forEach(function(a){var m=(a.getAttribute('href')||'').match(/idx=(\d+)/);if(m)o[m[1]]=1});return o}
function getBoard(){return fetch(CFG.board,{credentials:'same-origin',cache:'no-store'}).then(function(r){return r.text()})}
var busy=false;
$('#acmForm').addEventListener('submit',function(e){
  e.preventDefault();if(busy)return;
  var g=function(id){return $(id).value.trim()},mx=g('#acmMax');
  var lines=['날짜: '+g('#acmDate'),'시간: '+g('#acmTime'),'주소: '+g('#acmAddr'),'모이는 차: '+g('#acmCars'),'인원: '+(mx==='0'?'제한 없음':mx),'분위기: '+g('#acmMood'),'닉네임: '+g('#acmName'),'내 차: '+g('#acmMy'),'메모: '+g('#acmMemo').replace(/\n/g,' ')];
  var t=lines.join('\n');
  var subj=(g('#acmMemo').split('\n')[0]||(g('#acmDate').slice(5).replace('-','.')+' '+g('#acmAddr')+' · '+g('#acmCars'))).slice(0,60);
  var html=lines.map(function(l){return '<p>'+esc(l)+'</p>'}).join('');
  var btn=root.querySelector('.acm-go[type=submit]'),label=btn.textContent;
  busy=true;btn.disabled=true;btn.textContent='보내는 중…';
  var fr=null,done=false;
  function finish(ok,msg){if(done)return;done=true;busy=false;btn.disabled=false;btn.textContent=label;if(fr&&ok)fr.remove();toast(msg);if(ok){$('#acmForm').reset();$('#acmDate').value=ymd(new Date(today.getTime()+864e5));$('#acmTime').value='21:00';$('#acmMe').textContent='나';$('#acmMe').classList.add('ghost');try{sessionStorage.removeItem('acm-cache-v1')}catch(e){}load()}}
  function manual(why){try{console.warn('[MEET] manual:',why)}catch(e){} // 숨긴 창으로 안 되면: 내용 복사 후 아임웹 글쓰기 화면으로
    done=true;busy=false;btn.disabled=false;btn.textContent=label;if(fr)fr.remove();
    var go=function(){toast('복사했어요. 글쓰기 창 본문에 붙여 넣어 주세요');setTimeout(function(){location.href=WRITE||CFG.board},900)};copy(t).then(go,go);
  }
  function show(){ // 스팸 확인 등 사람이 봐야 할 때 숨긴 창을 보여 줌
    fr.style.cssText='position:fixed;inset:5vh 5vw;width:90vw;height:90vh;z-index:99999;background:#fff;border:1px solid #141312;border-radius:16px;box-shadow:0 0 0 100vmax rgba(0,0,0,.4)';
    btn.textContent='확인 대기…';
  }
  getBoard().then(function(h){
    findWrite(h);var before=ids(h);
    if(!WRITE)return manual('no write link');
    fr=document.createElement('iframe');
    fr.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin allow-popups');
    fr.setAttribute('aria-hidden','true');fr.tabIndex=-1;
    fr.style.cssText='position:fixed;left:-4000px;top:0;width:1000px;height:800px;border:0';
    fr.src=WRITE;document.body.appendChild(fr);
    var tries=0;
    (function ready(){
      if(done)return;var w,d;try{w=fr.contentWindow;d=fr.contentDocument}catch(e){}
      var f=d&&d.querySelector('#post_form'),ed=null;
      try{(w.FroalaEditor.INSTANCES||[]).forEach(function(x){if(x&&x.html&&x.el&&(x.el.id==='post_body'||x.$oel&&x.$oel[0]&&x.$oel[0].id==='post_body'))ed=x})}catch(e){}
      if(!(f&&ed)){if(++tries>60)return manual('frame not ready');return setTimeout(ready,250)}
      setTimeout(function(){
        try{
          f.querySelector('input[name=subject]').value=subj;
          ed.html.set(html);
          var b=[].filter.call(d.querySelectorAll('a,button'),function(x){return x.textContent.trim()==='작성'})[0];
          if(!b)return manual('no button');b.click();
        }catch(err){return manual('fill: '+err.message)}
        var n=0;
        (function poll(){
          if(done)return;n++;
          try{var cd=fr.contentDocument;if(cd&&cd.querySelector('[data-fo-captcha-challenge]')&&!fr._shown){fr._shown=1;show()}}catch(e){}
          getBoard().then(function(h2){var now=ids(h2);for(var k in now)if(!before[k])return finish(true,'출발 신호를 보냈어요!');
            if(n>=(fr._shown?120:14)){if(!fr._shown){fr._shown=1;show();n=0;return setTimeout(poll,1500)}return finish(false,'올라가지 않았어요. 다시 시도해 주세요')}
            setTimeout(poll,1500)}).catch(function(){setTimeout(poll,1500)});
        })();
      },600);
    })();
  }).catch(function(err){manual('board: '+(err&&err.message))});
});
load();
})();

/* 이용 시간과 횟수 제한. 모든 게임 화면이 이 파일을 함께 쓴다. 기록을 저장소로 보내는 일은 sync.js가 한다. */
(()=>{
if(/dad\.html$/.test(location.pathname))window.gdOff=1;
const g=k=>{try{return JSON.parse(localStorage.getItem('dolmen-g-'+k))}catch(e){return null}},s=(k,v)=>{try{localStorage.setItem('dolmen-g-'+k,JSON.stringify(v))}catch(e){}};
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const set=()=>({min:120,max:2,...g('set')}),log=()=>g('log')||{},today=()=>({s:0,x:0,n:{},w:{},m:{},...log()[day()]});
const put=t=>{const l=log();l[day()]=t;const k=Object.keys(l).sort();while(k.length>120)delete l[k.shift()];s('log',l)};
const hash=t=>{let a=2166136261,b=5381;for(let r=0;r<400;r++)for(let i=0;i<t.length;i++){a=Math.imul(a^t.charCodeAt(i)^r,16777619)>>>0;b=(Math.imul(b,33)^t.charCodeAt(i)^a)>>>0}return String((a^b)>>>0)};
const code=(pw,req,kind)=>hash('hae|'+pw+'|'+req+'|'+kind).slice(-6).padStart(6,'0');
const req=()=>{let r=g('req');if(!r){r=String(100000+Math.random()*900000|0);s('req',r)}return r};
const lim=()=>set().min*60+today().x,left=()=>Math.max(0,lim()-today().s),hm=n=>{n=Math.floor(n/60);const h=n/60|0;return(h?h+'시간 ':'')+(n%60)+'분'};
const css=document.createElement('style');css.textContent=`#gd{position:fixed;inset:0;z-index:9999;background:#10201cf7;color:#fff8e6;overflow-y:auto;padding:28px max(20px,calc(50vw - 230px));font:600 19px/1.55 "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;touch-action:pan-y;text-align:left;text-shadow:none}
#gd h2{font-size:29px;line-height:1.3;margin:0 0 10px;color:#ffd34d}#gd p{margin:0 0 14px;font-size:19px;color:#fff8e6}#gd .no{font-size:38px;letter-spacing:4px;color:#ffd34d;background:#1d3a32;border-radius:10px;padding:10px;text-align:center}
#gd input{width:100%;font:700 24px/1.4 sans-serif;padding:10px 14px;border-radius:8px;border:3px solid #7fd6b8;background:#fff;color:#1d2a26;margin:0 0 12px;user-select:text;-webkit-user-select:text}
#gd button{font:inherit;width:100%;min-height:52px;border:0;border-radius:8px;background:#7fd6b8;color:#0c2b22;margin:0 0 10px;cursor:pointer;padding:8px 14px}#gd .b2{background:#2f4a42;color:#fff8e6}#gd label{display:block;margin:0 0 4px}
#gd table{width:100%;border-collapse:collapse;font-size:17px;margin:0 0 16px}#gd td{padding:6px 4px;border-bottom:1px solid #47665c}#gd td:last-child{text-align:right;white-space:nowrap}#gdt{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9998;background:#ffd34d;color:#2a1c14;border-radius:10px;padding:10px 18px;font:700 18px/1.4 "Noto Sans KR","Malgun Gothic",sans-serif;width:max-content;max-width:92vw}`;document.head.append(css);
let el=null,lk=null;const show=h=>{close();el=document.createElement('div');el.id='gd';el.innerHTML=h;document.body.append(el);return q=>el.querySelector(q)},close=()=>{el?.remove();el=null;lk=null};
const toast=t=>{document.getElementById('gdt')?.remove();const e=document.createElement('div');e.id='gdt';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),6000)};
const now=()=>new Date().toTimeString().slice(0,5),MUST=false,need=()=>MUST&&!window.gdOff&&/github\.io$/.test(location.hostname)&&!g('tok'); /* MUST를 true로 바꾸면 연결한 기기에서만 시작된다 */
const KIND=[['t30','30분 더'],['cnt','횟수 처음으로'],['all','오늘 기록 모두 처음으로']];
const apply=k=>{const t=today();if(k=='t30')t.x=Math.max(t.x,t.s-set().min*60)+1800;if(k=='cnt')t.n={};if(k=='all'){t.s=0;t.x=0;t.n={}}t.u=[...(t.u||[]),now()+' '+KIND.find(z=>z[0]==k)[1]];put(t);s('req',null);s('ask',null)};
/* 막힌 화면: 요청 번호를 아빠에게 보내고, 받은 해제 번호를 넣는다 */
const lock=(title,text,back,key,what)=>{const pw=g('pw'),net=!!g('tok');try{window.dispatchEvent(new Event('gdlock'))}catch(e){}
 const q=show(`<h2>${title}</h2><p>${text}</p>${net?`<button id="gk">아빠에게 부탁하기</button><p id="gn" aria-live="polite">${g('ask')?'부탁을 남겼다. 아빠가 풀어 주면 저절로 열린다.':''}</p>`:''}${pw?`<p>${net?'인터넷이 안 되면 ':'더 하고 싶으면 '}아빠에게 이 번호를 보내자.</p><p class="no">${req()}</p><label for="gc">아빠가 보내 준 해제 번호</label><input id="gc" inputmode="numeric" maxlength="6" autocomplete="off"><p id="gm" aria-live="polite"></p><button id="go">풀기</button>`:(net?'':'<p>아빠에게 보호자 설정을 부탁하자. 아직 암호가 정해지지 않았다.</p>')}${back?'<button class="b2" id="gb">돌아가기</button>':'<button class="b2" id="gp">보호자 설정</button>'}`);
 lk={key};if(q('#gk'))q('#gk').onclick=()=>{s('ask',day()+' '+now()+' '+(what||'시간 더'));q('#gn').textContent='부탁을 남겼다. 아빠에게 말하면 여기서 저절로 열린다.';GD.net.sync()};
 if(q('#go'))q('#go').onclick=()=>{const v=q('#gc').value.trim(),k=KIND.find(z=>code(g('pw'),req(),z[0])==v);if(!k){q('#gm').textContent='번호가 맞지 않는다. 다시 확인하자.';return}apply(k[0]);close();toast('풀렸다: '+k[1]);if(left()<=0)check()};
 if(q('#gb'))q('#gb').onclick=()=>{close();back()};if(q('#gp'))q('#gp').onclick=()=>parent()};
const check=()=>{if(window.gdOff||window.gdJoin)return false;if(need()){if(!el){const q=show('<h2>아빠와 연결하자</h2><p>이 기기는 아직 연결되지 않았다. 아빠 화면의 QR을 이 휴대폰 카메라로 찍으면 바로 시작할 수 있다.</p><button class="b2" id="gp">보호자 설정</button>');q('#gp').onclick=()=>parent()}return true}if(left()<=0&&!el){lock('오늘은 여기까지!',`오늘 ${hm(today().s)} 동안 했다. 하던 게임은 저장되어 있다. 눈을 쉬고 내일 이어서 하자.`);return true}return left()<=0};
/* 아빠가 풀어 주면 저절로 열린다 */
const recheck=()=>{if(lk&&left()>0&&(!lk.key||(today().n[lk.key]||0)<set().max)){close();toast('아빠가 풀어 줬다!')}else check()};
/* 연결: QR로 들어오거나 보호자 설정에서 열쇠를 넣는다 */
const join=(tok,p)=>{const has=g('pw'),q=show(`<h2>아빠와 연결하기</h2><p>연결하면 이용 시간, 진도, 틀린 사건을 아빠와 함께 본다. 휴대폰이 바뀌어도 진도가 돌아온다.</p>${has?'<label for="p1">이 기기의 보호자 암호</label><input id="p1" type="password" autocomplete="off">':''}<p id="gm" aria-live="polite"></p><button id="go">연결하기</button><button class="b2" id="gb">그만두기</button>`);
 q('#gb').onclick=()=>{window.gdJoin=0;close();check()};q('#go').onclick=async()=>{if(has&&!same(q('#p1').value))return q('#gm').textContent='암호가 맞지 않는다.';q('#go').disabled=true;q('#gm').textContent='연결하는 중…';try{if(p.length>=6)s('pw',p);await GD.net.link(tok)}catch(e){if(q('#go')){q('#go').disabled=false;q('#gm').textContent=e.message=='Failed to fetch'||e.name=='TypeError'?'인터넷에 연결할 수 없다.':e.message}}}};
/* 보호자 설정 */
const same=p=>hash('pw|'+p)==hash('pw|'+(g('pw')||''));
const parent=()=>{if(!g('pw')){const q=show(`<h2>보호자 설정</h2><p>아빠가 이 기기에서 암호를 정한다. 아빠 휴대폰의 해제 화면에서도 같은 암호를 쓴다.</p><label for="p1">새 암호(6자 이상)</label><input id="p1" type="password" autocomplete="off"><label for="p2">한 번 더</label><input id="p2" type="password" autocomplete="off"><p id="gm" aria-live="polite"></p><button id="go">정하기</button><button class="b2" id="gb">닫기</button>`);
  q('#go').onclick=()=>{const a=q('#p1').value;if(a.length<6)return q('#gm').textContent='6자 이상으로 정하자.';if(a!=q('#p2').value)return q('#gm').textContent='두 암호가 다르다.';s('pw',a);panel()};q('#gb').onclick=()=>{close();check()};return}
 const q=show(`<h2>보호자 설정</h2><label for="p1">암호</label><input id="p1" type="password" autocomplete="off"><p id="gm" aria-live="polite"></p><button id="go">열기</button><button class="b2" id="gb">닫기</button>`);q('#go').onclick=()=>same(q('#p1').value)?panel():q('#gm').textContent='암호가 맞지 않는다.';q('#gb').onclick=()=>{close();check()}};
const panel=()=>{const t=today(),l=log(),d=Object.keys(l).sort().reverse().slice(0,14),c=set();const q=show(`<h2>이용 기록</h2><p>오늘 ${hm(t.s)}${t.u?` · 풀어 준 것: ${t.u.join(', ')}`:''}</p><table>${Object.entries(t.w).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${k}</td><td>${hm(v)}</td></tr>`).join('')||'<tr><td>아직 기록이 없다.</td><td></td></tr>'}</table><h2>지난 날</h2><table>${d.map(k=>`<tr><td>${k}</td><td>${hm(l[k].s||0)}</td></tr>`).join('')}</table><h2>기록 저장</h2><p>${GD.net.state()||'아직 연결되지 않았다. 기록은 이 기기에만 있다.'}</p>${g('tok')?'':'<label for="tk">깃허브 열쇠(토큰)</label><input id="tk" type="password" autocomplete="off"><button id="tb">연결하기</button>'}<h2>제한</h2><label for="m1">하루 이용 시간(분)</label><input id="m1" type="number" min="10" max="600" value="${c.min}"><label for="m2">같은 판을 하루에 할 수 있는 횟수</label><input id="m2" type="number" min="1" max="20" value="${c.max}"><button id="sv">제한 저장</button>${KIND.map(([k,n])=>`<button class="b2" data-k="${k}">${n}</button>`).join('')}<p id="gm" aria-live="polite"></p><button id="gb">닫기</button>`);
 if(q('#tb'))q('#tb').onclick=()=>q('#tk').value.trim()&&join(q('#tk').value,'');
 q('#sv').onclick=()=>{s('set',{min:Math.max(10,+q('#m1').value||120),max:Math.max(1,+q('#m2').value||2)});q('#gm').textContent='저장했다.'};el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{apply(b.dataset.k);panel()});q('#gb').onclick=()=>{close();if(!check()&&window.hub&&!document.getElementById('book')?.hidden)window.hub()}};
/* 시간 재기: 화면이 보이고 1분 30초 안에 만졌을 때만 센다 */
let act=Date.now(),prev=Date.now(),warn=0;['pointerdown','pointermove','keydown'].forEach(n=>addEventListener(n,()=>act=Date.now(),{passive:true,capture:true}));
addEventListener('keydown',e=>{if(el&&!el.contains(e.target))e.stopImmediatePropagation()},true);
setInterval(()=>{const n=Date.now(),d=Math.min(10,(n-prev)/1000);prev=n;if(window.gdOff||document.hidden||n-act>90000||el)return;const t=today(),w=(window.gdName||(()=>document.title))();t.s+=d;t.w[w]=(t.w[w]||0)+d;put(t);const r=left();if(r<=600&&!warn&&r>0){warn=1;toast('오늘 남은 시간이 10분이다.')}if(r>600)warn=0;check()},5000);
window.GD={in:{g,s,log,join,recheck,locked:()=>!!lk,act:()=>act,day,now},miss(t){const d=today();d.m[t]=(d.m[t]||0)+1;put(d)},on:()=>!!el,code,KIND,left,parent,check,hm,used:()=>today().s,count:k=>today().n[k]||0,max:()=>set().max,
 /* 게임을 시작해도 되는지 묻는다. 되면 횟수를 하나 올린다 */
 play(k,name,back){if(check())return false;const t=today(),n=t.n[k]||0;if(n>=set().max){lock('다른 게임을 해 보자',`${name}<br>이 판은 오늘 ${n}번 했다. 같은 판은 하루에 ${set().max}번까지 할 수 있다.`,back||(()=>{}),k,name+' 한 번 더');return false}t.n[k]=n+1;put(t);GD.net?.play();return true}};
document.readyState=='loading'?addEventListener('DOMContentLoaded',check):check();
})();

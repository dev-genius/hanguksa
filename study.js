/* 시험 공부: 연표, 심화 유형 문제, 복습 날짜 계산. 내용은 data.js에 있다. */
const EXAM=new Date(2027,1,13),DAY=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const GAP=[1,2,4,7,12,20];
let srs=mem('srs')||{};
const seen=v=>!!srs[v.t],due=()=>EV.filter(v=>srs[v.t]&&srs[v.t][1]<=DAY()).sort((a,b)=>srs[a.t][1]-srs[b.t][1]);
const mark=(v,ok)=>{const s=srs[v.t];if(!ok)GD.miss(v.t);
 const b=ok?Math.min((s?s[0]:0)+1,GAP.length-1):0;if(s&&ok&&s[1]>DAY())return;srs[v.t]=[b,DAY()+GAP[b]];mem('srs',srs)};
const pick=(a,n)=>{a=[...a];const r=[];while(n--&&a.length)r.push(a.splice(Math.random()*a.length|0,1)[0]);return r},mix=a=>pick(a,a.length);
const more=v=>`<b>${v.t}</b> · ${v.lb}${v.k?' · '+v.k:''}`;
/* ── 문제 만들기: 오답도 모두 다른 사건의 진짜 사실이라, 무엇을 골라도 배운다 ── */
const Q={
 about(v){if(!v.th)return;const near=EV.filter(o=>o!=v&&o.th&&o.e==v.e).sort((a,b)=>(a.lb!=v.lb)-(b.lb!=v.lb)||Math.abs(a.i-v.i)-Math.abs(b.i-v.i)).slice(0,7);
  return{h:`${v.t}에 대한 설명으로 옳은 것은?`,o:mix([v,...pick(near,4)]).map(o=>({t:o.f,ok:o==v,r:more(o)}))}},
 what(v){const near=EV.filter(o=>o!=v&&o.e==v.e&&!o.th==!v.th).sort((a,b)=>Math.abs(a.i-v.i)-Math.abs(b.i-v.i)).slice(0,8);
  return{h:'다음 설명에 해당하는 것은?',box:v.f,o:mix([v,...pick(near,4)]).map(o=>({t:o.t,ok:o==v,r:`${o.lb}${o.k?' · '+o.k:''}<br>${o.f}`}))}},
 king(v){if(!v.k)return;const names=o=>o.k.split(' ')[0],same=EV.filter(o=>o.k&&!o.th==!v.th&&o.k!=v.k&&Math.abs(o.e-v.e)<2&&(names(o)==names(v)||o.e==v.e)).sort((a,b)=>Math.abs(a.i-v.i)-Math.abs(b.i-v.i)).slice(0,10);if(same.length<4)return;
  return{h:`${v.k} 때 있었던 사실로 옳은 것은?`,o:mix([v,...pick(same,4)]).map(o=>({t:o.th?`${o.t}: ${o.f}`:o.f,ok:o==v,r:more(o)}))}},
 mid(v){if(v.ap)return;const ex=EV.filter(o=>!o.ap),a=ex.filter(o=>o.y<v.y).slice(-7),b=ex.filter(o=>o.y>v.y).slice(0,7);if(a.length<2||b.length<2)return;
  const p=pick(a.slice(-5),1)[0],n=pick(b.slice(0,5),1)[0],out=ex.filter(o=>(o.y<p.y||o.y>n.y)&&Math.abs(o.i-v.i)<22);if(out.length<4)return;
  return{h:'(가)와 (나) 사이에 있었던 사실로 옳은 것은?',box:`(가) ${p.t}<br>(나) ${n.t}`,o:mix([v,...pick(out,4)]).map(o=>({t:o.f,ok:o==v,r:more(o)})),end:`(가)는 ${p.lb}, (나)는 ${n.lb}이다.`}},
 order(v){if(v.ap)return;const near=EV.filter(o=>!o.ap&&o.y!=v.y&&Math.abs(o.i-v.i)<9),a=pick(near,1)[0],b=pick(near.filter(o=>o.y!=a?.y),1)[0];if(!a||!b)return;
  const s=mix([v,a,b]),L=['(가)','(나)','(다)'],key=[0,1,2].sort((i,j)=>s[i].y-s[j].y).join(''),P=['012','021','102','120','201','210'],o=[key,...pick(P.filter(k=>k!=key),4)].sort();
  return{h:'(가)~(다)를 일어난 순서대로 옳게 나열한 것은?',box:s.map((e,i)=>`${L[i]} ${e.f}`).join('<br>'),o:o.map(k=>({t:[...k].map(i=>L[i]).join(' - '),ok:k==key,r:''})),end:s.map((e,i)=>`${L[i]} ${more(e)}`).join('<br>')}}};
const make=(v,kinds)=>{for(const k of mix(kinds)){const r=Q[k](v);if(r)return{...r,v}}return{...Q.what(v),v}};
/* ── 문제 풀기 ── */
const NUM=['①','②','③','④','⑤'];
const quiz=(name,list,kinds,rec)=>{let n=0,ok=0;const L=list.map(v=>({v})),bad=[];
 const next=()=>{if(n>=L.length)return end();const it=L[n],q=make(it.v,kinds);
  const b=book(`<p class="bar">${name} ${n+1}/${L.length}<button id="out">그만하기</button></p><h2>${it.re?'다시 한 번. ':''}${q.h}</h2>${q.box?`<div class="src">${/^\(가\)/.test(q.box)?q.box.split('<br>').map(l=>`<span class="ln">${l}</span>`).join(''):q.box}</div>`:''}<div class="ans">${q.o.map((o,i)=>`<button data-i="${i}">${NUM[i]} ${o.t}</button>`).join('')}</div><div id="res" aria-live="polite"></div>`);
  $('out').onclick=()=>n?end():hub();
  b.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const o=q.o[+e.dataset.i];
   b.querySelectorAll('.ans button').forEach((z,i)=>{const w=q.o[i];z.disabled=true;z.className=w.ok?'ok':z==e?'bad':'';if(w.r)z.insertAdjacentHTML('beforeend',`<small>${w.r}</small>`)});
   if(o.ok){jingle();if(!it.re)ok++}else{blip(160,.15);if(!it.re){bad.push(it.v);L.push({v:it.v,re:1})}}
   if(!it.re&&(rec||seen(it.v)))mark(it.v,o.ok);n++;
   $('res').innerHTML=`<p><b>${o.ok?'맞았다!':'아깝다. 고른 것이 무엇이었는지 보고 가자.'}</b>${q.end?'<br>'+q.end:''}</p><button class="next" id="nx">${n<L.length?'다음 문제':'결과 보기'}</button>`;$('nx').onclick=next;$('nx').scrollIntoView({block:'end'})})};
 const end=()=>{const t=L.slice(0,n).filter(i=>!i.re).length;book(`<h1>${name} 끝</h1><p>${t}문제 가운데 ${ok}문제를 한 번에 맞혔다.</p>${earn(ok*3,t>=10&&ok==t?1:0)}${bad.length?`<h2>${rec?'내일 다시 나올 사실':'틀린 사실'}</h2><ul>${bad.map(v=>`<li>${more(v)}<br>${v.f}</li>`).join('')}</ul>`:'<p>틀린 문제가 없다.</p>'}<button class="next" id="hb">처음 화면으로</button>`);$('hb').onclick=hub};
 next()};
/* ── 전체 연표 ── */
const line=()=>{const cur=ERAS.findIndex((_,e)=>EV.some(v=>v.e==e&&!seen(v)));const b=book(`<h1>전체 연표</h1><p>사건과 제도, 문화, 인물 ${EV.length}개 가운데 ${EV.filter(seen).length}개를 배웠다. 누르면 설명이 열린다.</p><button class="next" id="hb">처음 화면으로</button>${ERAS.map(([n],e)=>{const l=EV.filter(v=>v.e==e);return `<details class="era"${e==Math.max(0,cur)?' open':''}><summary>${n}<span>${l.filter(seen).length}/${l.length}</span></summary>${l.map((v,j)=>`${v.th&&v.lb!=l[j-1]?.lb?`<p class="grp"><b>${v.lb}</b></p>`:''}<details class="ev${seen(v)?' got':''}"><summary>${v.th?'':`<i>${v.lb}</i>`}${v.t}</summary><p>${v.f}${v.k?`<br>${v.k} 때의 일이다.`:''}</p>${v.c===null?'':`<button class="next" data-w="${v.c}">이 장면 걸어 보기</button>`}</details>`).join('')}${ROADS.map((r,i)=>r.e==e?`<button class="next" data-r="${i}">길 걷기: ${r.n} (${r.l.filter(seen).length}/${r.l.length})</button>`:'').join('')}<button class="next" data-e="${e}">이 시대만 10문제 풀기</button></details>`}).join('')}`);
 $('hb').onclick=hub;b.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>walk(ROADS[+e.dataset.r]));b.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>story(+e.dataset.w));b.querySelectorAll('[data-e]').forEach(e=>e.onclick=()=>quiz(ERAS[+e.dataset.e][0],pick(EV.filter(v=>v.e==+e.dataset.e),10),['what','king','mid','order','about'],0))};
const exam=()=>{if(!GD.play('exam','유형 문제',hub))return;const l=ERAS.flatMap((_,e)=>[...pick(EV.filter(v=>v.e==e&&!v.th&&(!v.ap||v.k)),1),...pick(EV.filter(v=>v.e==e&&v.th),e&&e!=2?1:0)]),m=[...l,...pick(EV.filter(v=>v.e>2&&!v.ap&&!l.includes(v)),4)].sort((a,b)=>a.e-b.e||!!a.th-!!b.th);quiz('심화 유형 섞어 풀기',m,['king','mid','order','about'],0)};
/* ── 처음 화면 위쪽 ── */
const studyTop=s=>{const d=Math.round((EXAM-new Date(new Date().setHours(0,0,0,0)))/864e5),r=due().length,n=nextRoad(),all=EV.filter(seen).length;
 return `<div class="study"><p>${d>0?`제82회 심화까지 <b>${d}일</b>`:d==0?'<b>오늘이 시험날이다. 잘하고 오자!</b>':'한국사 공부'}<br>되찾은 시간 ${all}/${EV.length}</p>
 ${s?`<button class="next" id="cont">걷던 곳에서 이어서 하기</button>`:''}${r?`<button class="next" id="td">오늘의 복습 길 (${r}개)</button>`:''}${sDue().length?`<button class="next" id="sr">밀정 찾으며 복습하기 (${sDue().length}개)</button>`:''}${vDue().length?`<button class="next" id="vr">금고 열며 복습하기 (${vDue().length}개)</button>`:''}${n?`<button class="next" id="nr">${all?'다음':'첫'} 길 걷기: ${n.n}</button>`:'<p>모든 길을 걸었다. 복습 길과 유형 문제로 다지자.</p>'}
 <button id="ln" class="pl">연표와 모든 길 보기</button></div>`};
const studyOn=()=>{if($('td'))$('td').onclick=review;if($('sr'))$('sr').onclick=spMenu;if($('vr'))$('vr').onclick=vtMenu;if($('nr'))$('nr').onclick=()=>walk(nextRoad());$('ln').onclick=line;};

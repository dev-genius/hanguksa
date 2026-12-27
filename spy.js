/* 밀정을 찾아라: 경성의 밤거리에서 다섯 사람을 만나 한 명을 가려낸다. 만나는 장면은 지어낸 것이고, 단체가 한 일은 사실이다.
   단체를 고치거나 넣을 때는 ORG만 고친다. 거짓말도 지어내지 않고 다른 단체의 실제 사실을 쓴다.
   n 이름, y 생긴 해, f 한 일(모두 '~다'로 끝낸다), s 사료(d 글, w 풀어 옮긴 글인지, c 알아보는 말, no 사료와 겹치는 f), x 함께 내면 헷갈리는 다른 단체의 사실 */
const ORG=[
{n:'신민회',y:1907,f:['안창호, 양기탁 등이 비밀 단체로 만들었다.','평양에 대성 학교, 정주에 오산 학교를 세웠다.','태극 서관을 열어 책을 널리 보급했다.','평양에 자기 회사를 세워 민족 산업을 키웠다.','일제가 꾸며 낸 105인 사건으로 무너졌다.']},
{n:'독립 의군부',y:1912,f:['고종의 비밀 명령을 받은 임병찬이 만들었다.','나라를 되찾아 고종을 다시 황제로 모시려 했다.','일본 총리와 조선 총독에게 국권 반환 요구서를 보내려 했다.','전라도의 의병과 유생을 중심으로 모였다.']},
{n:'대한 광복회',y:1915,f:['박상진이 총사령을 맡았다.','대구 달성공원에서 결성했다.','칠곡의 부호 장승원 같은 친일 인사를 처단했다.','경주에서 세금을 실은 우편 마차를 습격해 군자금을 모았다.']},
{n:'의열단',y:1919,f:['김원봉이 만주 지린에서 만들었다.','신채호가 써 준 「조선 혁명 선언」을 활동의 지침으로 삼았다.','단원 김익상이 조선 총독부에 폭탄을 던졌다.','단원 나석주가 동양 척식 주식회사에 폭탄을 던졌다.','단원 김상옥이 종로 경찰서에 폭탄을 던졌다.'],
 s:{d:'강도 일본을 몰아낼 길은 민중이 직접 일어나는 혁명뿐이다. 자치를 바라거나, 외교에 기대거나, 준비만 하자는 주장으로는 독립할 수 없다.',w:1,c:'‘민중의 직접 혁명’, 외교론과 준비론 비판은 신채호의 「조선 혁명 선언」이다.',no:[1]}},
{n:'조선 형평사',y:1923,f:['경상남도 진주에서 시작했다.','백정에 대한 차별을 없애자고 외쳤다.','이학찬, 강상호 등이 앞장서 만들었다.','백정 자녀가 입학을 거부당한 일이 계기가 되었다.'],
 s:{d:'본사는 계급 타파, 모욕적 칭호 폐지, 교육 권장, 상호의 친목을 목적으로 한다.',c:'‘계급 타파, 모욕적 칭호 폐지’는 백정의 신분 해방을 바란 조선 형평사의 목표다.',no:[1]}},
{n:'신간회',y:1927,f:['민족주의와 사회주의 세력이 손잡고 만들었다.','이상재를 첫 회장으로 뽑았다.','기회주의를 일체 부인한다고 밝혔다.','광주 학생 항일 운동에 진상 조사단을 보냈다.','원산 노동자들의 총파업을 지원했다.'],
 s:{d:'하나, 정치적·경제적 각성을 촉진한다. 하나, 단결을 공고히 한다. 하나, 기회주의를 일체 부인한다.',w:1,c:'‘기회주의를 일체 부인’은 타협을 거부한 신간회의 강령이다.',no:[2]}},
{n:'근우회',y:1927,f:['신간회의 자매 단체로 만들어졌다.','여성의 단결과 지위 향상을 내걸었다.','부인 강좌와 야학을 열어 여성을 깨우쳤다.','조혼을 없애고 결혼의 자유를 얻자고 주장했다.'],x:[[5,3],[5,4]],
 s:{d:'여성에 대한 사회적·법률적 차별을 없앤다. 여성 노동자의 임금 차별을 없애고 산전·산후 휴가를 보장한다.',w:1,c:'여성에 대한 차별 철폐를 요구한 것은 근우회의 행동 강령이다.',no:[1,3]}},
{n:'한인 애국단',y:1931,f:['김구가 상하이에서 만들었다.','단원 이봉창이 도쿄에서 일왕의 행렬에 폭탄을 던졌다.','단원 윤봉길이 상하이 훙커우 공원에서 폭탄을 던졌다.','중국 국민당 정부가 임시 정부를 적극 돕는 계기를 만들었다.'],
 s:{d:'나는 참된 정성으로 (가)의 일원이 되어 적국의 수괴를 도륙하기로 맹세합니다.',w:1,c:'이봉창이 1931년 한인 애국단에 들어가며 한 선서다. ‘적국의 수괴’는 일왕을 가리킨다.',no:[1]}},
{n:'조선어 학회',y:1931,f:['「한글 맞춤법 통일안」을 발표했다.','표준말을 정해 책으로 펴냈다.','『우리말 큰사전』을 엮으려 힘썼다.','1942년에 독립운동 단체로 몰려 회원들이 잡혀갔다.']},
{n:'조선 의용대',y:1938,f:['김원봉이 중국 한커우에서 만들었다.','중국 국민당 정부의 지원을 받아 중국군과 함께 싸웠다.','일부 대원이 화북으로 옮겨 가 싸움을 이어 갔다.','남은 본부가 1942년 한국 광복군에 합류했다.']},
{n:'한국 광복군',y:1940,f:['충칭에서 임시 정부의 군대로 만들어졌다.','지청천이 총사령을 맡았다.','영국군의 요청으로 인도·미얀마 전선에 대원을 보냈다.','미국 OSS와 함께 국내 진공 작전을 준비했다.'],x:[[9,1]],
 s:{d:'(가)는 한·중 두 나라의 독립을 회복하고자 공동의 적인 일본 제국주의를 타도하며 연합군의 일원으로 항전할 것을 목적으로 한다.',c:'‘연합군의 일원으로 항전’은 1940년 한국 광복군 선언문에 나온다.',no:[]}}];
const SPSRC=[['의열단','https://encykorea.aks.ac.kr/Article/E0043334'],['신민회','https://encykorea.aks.ac.kr/Article/E0032974'],['대한광복회','https://encykorea.aks.ac.kr/Article/E0014922'],['형평사','https://encykorea.aks.ac.kr/Article/E0063567'],['신간회','https://encykorea.aks.ac.kr/Article/E0032606'],['근우회','https://encykorea.aks.ac.kr/Article/E0007442'],['한인애국단','https://encykorea.aks.ac.kr/Article/E0061905'],['조선의용군','https://encykorea.aks.ac.kr/Article/E0052177'],['한국광복군','https://encykorea.aks.ac.kr/Article/E0005134'],['독립 의군부(IT위키)','https://itwiki.kr/w/%EB%8F%85%EB%A6%BD_%EC%9D%98%EA%B5%B0%EB%B6%80'],['조선어 학회(IT위키)','https://itwiki.kr/w/%EC%A1%B0%EC%84%A0%EC%96%B4%ED%95%99%ED%9A%8C']];
const SPI=CH.length,SPN=4,SPY_=[[6,27],[12,22],[6,17],[12,12],[6,7]];
const FOLK=[['갓 쓴 사람','#5a4a6a',{hat:'gat'}],['인력거꾼','#a8743f',{band:1}],['모자 쓴 학생','#2a2f3a',{hat:'cap'}],['찻집 주인','#8a4a52',{}],['두루마기 입은 사람','#d9d2c0',{}]];
/* 말로 옮기기, 복습 상자. 상자 하나는 'ORG 이름|몇 번째 사실'이고 값은 [단계, 다시 볼 날]이다 */
const talkO=t=>t.replace(/다\.$/,'소.'),sKey=([o,l])=>ORG[o].n+'|'+l,sBox=()=>mem('spy')||{};
const sDue=()=>{const b=sBox();return ORG.flatMap((o,i)=>o.f.map((_,l)=>[i,l])).filter(k=>b[sKey(k)]?.[1]<=DAY())};
const sMark=(k,ok)=>{const b=sBox(),s=b[sKey(k)];if(!ok)GD.miss('단체: '+ORG[k[0]].n);if(s&&ok&&s[1]>DAY())return;const n=ok?Math.min((s?s[0]:0)+1,GAP.length-1):0;b[sKey(k)]=[n,DAY()+GAP[n]];mem('spy',b)};
/* 판 만들기: 오늘 다시 볼 사실, 처음 보는 사실 순으로 고른다 */
const spRank=()=>{const b=sBox(),d=DAY();return k=>{const s=b[sKey(k)];return(s?s[1]<=d?0:2+s[0]:1)+Math.random()*.9}};
const spFit=(t,[o,l])=>o!=t&&!ORG[o].f[l].includes(ORG[t].n)&&!(ORG[t].x||[]).some(([a,b])=>a==o&&b==l);
const spRounds=()=>{const rk=spRank(),used=[],r=[];
 for(let i=0;i<SPN;i++){const ty=i%2,ok=ORG.map((_,o)=>o).filter(o=>!used.includes(o)&&(!ty||ORG[o].s)),all=o=>ORG[o].f.map((_,l)=>[o,l]).filter(([,l])=>!ty||!ORG[o].s.no.includes(l)).sort((a,b)=>rk(a)-rk(b));
  const t=ok.map(o=>[o,Math.min(...all(o).map(rk))]).sort((a,b)=>a[1]-b[1])[0][0];used.push(t);
  /* 시기가 가까운 단체일수록 헷갈리므로 먼저 섞는다 */
  const oth=ORG.map((_,o)=>o).filter(o=>o!=t).sort((a,b)=>Math.abs(a-t)-Math.abs(b-t)),line=o=>ORG[o].f.map((_,l)=>[o,l]).filter(k=>spFit(t,k)).sort((a,b)=>rk(a)-rk(b))[0];
  const o=ty?[all(t)[0],...pick(oth.slice(0,6),4).map(line)]:[...all(t).slice(0,4),line(pick(oth.slice(0,4),1)[0])],odd=ty?o[0]:o[4],m=mix(o);
  r.push({ty,t,o:m,k:m.indexOf(odd),w:mix([0,1,2,3,4])})}
 return r};
const spR=()=>g.rs[g.rn],spOrg=()=>ORG[spR().t].n,spSrc=r=>`<div class="src">${ORG[r.t].s.d}</div>${ORG[r.t].s.w?'<p>사료의 내용을 쉽게 풀어 옮긴 글이다.</p>':''}`;
CH.push({id:SPI,road:1,spy:1,era:'일제 강점기',name:'밀정을 찾아라',W:19,H:34,solid:'twrx',facts:{},hints:{},start:{e:1},src:[],env:()=>['night','night','snow','night'][g.rn]||'night',edge:'#26332f',base:()=>'#77806c',blade:'#5f6a56',
map(R){R(0,0,19,1,'t');R(0,0,1,34,'t');R(18,0,1,34,'t');R(0,33,19,1,'t');R(8,4,3,29,'k');SPY_.forEach(([a,b])=>R(Math.min(a,9),b,Math.abs(a-9)+1,1,'k'))},
get intro(){const r=spR();return r.ty?['연락책의 쪽지','이번에는 거꾸로다. 쪽지에 적힌 단체의 진짜 동지는 다섯 가운데 한 명뿐이다.',`“${ORG[r.t].s.d}”`,'어느 단체의 글인지 떠올리며 다섯 사람의 말을 들어라. 쪽지는 위쪽 단추로 다시 볼 수 있다.']:['연락책의 쪽지',`오늘 밤 ${spOrg()} 동지들이 모인다. 그런데 다섯 가운데 한 명이 밀정이다.`,`밀정은 다른 단체가 한 일을 ${spOrg()}의 일처럼 말한다. 다섯 사람의 말을 듣고 골목 끝으로 오라.`]},
obs(){if(!g.rs)return[];const r=spR(),l=[{id:'safe',x:9,y:4,k:'man',c:'#46606a',h_:{hat:'gat',beard:'#2a1b17'}},{id:'deco',x:7,y:1,w:5,h:3,k:'house',c:'#3d4a52'}];
 SPY_.forEach(([a,b],i)=>{const f=FOLK[r.w[i]];l.push({id:'p'+i,i,x:a,y:b,k:'man',d:2,c:f[1],h_:f[2]},{id:'deco',x:a<9?2:14,y:b-1,w:3,h:2,k:'deco',t:['brick','stall','hanok'][(i+g.rn)%3],n:i+g.rn},{id:'deco',x:a<9?13:4,y:b,w:1,h:1,k:'deco',t:'lamp',n:i},{id:'m'+i,i,x:a,y:b,k:'mk',ghost:1,walk:1})});return l},
goal(){const r=spR(),n=g.hd.filter(v=>v!=null).length;return n<5?`${r.ty?'쪽지 속 단체의 동지 찾기':`${spOrg()}의 밀정 찾기`} · 들은 말 ${n}/5`:'골목 끝 연락책에게 가자'},
target:o=>o.id=='safe'?g.hd.every(v=>v!=null):o.id[0]=='p'&&g.hd[o.i]==null,
use(o){const r=spR();if(o.id=='safe')return g.hd.some(v=>v==null)?say('연락책','다섯 사람의 말을 모두 듣고 오게.'):(say('연락책',r.ty?'자, 쪽지 속 단체의 진짜 동지는 누구인가?':'자, 누가 밀정인가?'),later(spPick));
 if(o.k=='man'){const [a,l]=r.o[o.i],t=talkO(ORG[a].f[l]),set=v=>()=>{g.hd[o.i]=v;blip(v?640:300)};
  q.push({who:FOLK[r.w[o.i]][0],t:r.ty?`우리 단체는 말이오. ${t}`:`우리 ${spOrg()} 말이오. ${t}`,fix:1,o:r.ty?[['쪽지 속 단체가 맞다',set(1)],['다른 단체다',set(0)]]:[[`${spOrg()}의 일이 맞다`,set(1)],['다른 단체의 일이다',set(0)]]})}
 else say('밤거리','인적이 드물다. 불 켜진 창문만 몇 개 보인다.')},
draw(o,a,b,f){if(o.k=='deco')return DECO[o.t](o,a,b,f);if(o.k=='mk'){const v=g.hd[o.i];if(v==null)return;P('#10151c',a+3,b-27,11,11);P(v?'#7fd6b8':'#ff9a80',a+4,b-26,9,9);if(v){P('#10151c',a+5.5,b-22,2,2);P('#10151c',a+7,b-20.5,2,2);P('#10151c',a+8.5,b-22.5,1.5,2);P('#10151c',a+10,b-24.5,1.5,2)}else for(let i=0;i<5;i++){P('#10151c',a+6+i,b-24+i,1.5,1.5);P('#10151c',a+10-i,b-24+i,1.5,1.5)}}},
end:'',exam:{order:[]},icon(){}});
const spGo=()=>{if(!GD.play('spy','밀정을 찾아라',hub))return;go(spAt({rs:spRounds(),rn:0,sv:0,res:[]}))};
const spAt=o=>({c:SPI,st:0,e:1,px:9,py:31,d:0,fol:[],hd:[null,null,null,null,null],...o});
const spMenu=()=>{const b=sBox(),n=Object.keys(b).length,all=ORG.reduce((s,o)=>s+o.f.length,0),d=sDue().length,s=mem('save');book(`<p class="bar">추리<button id="hb">처음 화면</button></p><h1>밀정을 찾아라</h1><p>경성의 밤거리에서 다섯 사람을 만난다. 누구의 말이 어느 단체의 일인지 가려내 동지 ${SPN}명을 지키자.</p><p>만나 본 사실 ${n}/${all}${d?`<br><b>오늘 다시 떠올릴 사실 ${d}개가 섞여 나온다.</b>`:''}</p>${s?.c==SPI?'<button class="next" id="ct">하던 판 이어서 하기</button>':''}<button class="next" id="nx">새 판 시작하기</button><p>만나는 장면은 지어낸 것이고, 단체가 한 일은 사실이다.</p><p>근거: ${SPSRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(', ')}. 따로 적지 않은 것은 한국민족문화대백과사전이다.</p>`);$('hb').onclick=hub;$('nx').onclick=spGo;if($('ct'))$('ct').onclick=()=>go(s)};
/* 쪽지: 사료와 지금까지 들은 말 */
const spMemo=()=>{const r=spR();book(`<h1>쪽지</h1>${r.ty?spSrc(r):`<p>${spOrg()} 동지 다섯 가운데 한 명이 밀정이다. 밀정은 다른 단체의 일을 말한다.</p>`}<h2>들은 말</h2><ul>${r.o.map(([a,l],i)=>g.hd[i]==null?'':`<li><b>${FOLK[r.w[i]][0]}</b><br>${ORG[a].f[l]}</li>`).join('')||'<li class="no">아직 아무도 만나지 않았다.</li>'}</ul><button class="next" id="sh">거리로 돌아가기</button>`);$('sh').onclick=shut};
$('note').onclick=()=>C().spy?spMemo():notes();
/* 다섯 가운데 하나 고르기 */
const spPick=()=>{const r=spR();book(`<p class="bar">밀정을 찾아라 ${g.rn+1}/${SPN}</p><h2>${r.ty?'이 글을 쓴 단체의 진짜 동지는?':`${spOrg()}의 일이 아닌 말을 한 밀정은?`}</h2>${r.ty?spSrc(r):''}<div class="ans">${r.o.map(([a,l],i)=>`<button data-i="${i}">${NUM[i]} ${ORG[a].f[l]}<small>${FOLK[r.w[i]][0]} · 내 생각: ${r.ty?(g.hd[i]?'쪽지 속 단체':'다른 단체'):(g.hd[i]?'맞는 말':'수상하다')}</small></button>`).join('')}</div>`);
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(i!=r.k||r.ty)return spShow(i,i==r.k);spWho(i)})};
/* 밀정을 잡으려면 그 일이 원래 어느 단체의 것인지도 알아야 한다 */
const spWho=i=>{const r=spR(),[a,l]=r.o[i],near=ORG.map((_,o)=>o).filter(o=>o!=a&&o!=r.t).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a)).slice(0,6);jingle();
 book(`<p class="bar">밀정을 찾아라 ${g.rn+1}/${SPN}</p><h2>수상하다! 이 일은 원래 어느 단체의 일일까?</h2><div class="src">${ORG[a].f[l]}</div><div class="ans">${mix([a,...pick(near,4)]).map((o,j)=>`<button data-o="${o}">${NUM[j]} ${ORG[o].n}</button>`).join('')}</div>`);
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>spShow(i,+e.dataset.o==a,+e.dataset.o))};
const spShow=(i,ok,who)=>{const r=spR(),n=spOrg(),half=who!=null&&!ok,last=g.rn+1>=SPN;
 /* 한 번이라도 잘못 판단한 말은 내일 다시 나온다 */
 r.o.forEach((k,j)=>{const own=k[0]==r.t,good=!!g.hd[j]==own&&(ok||j!=i&&j!=r.k);sMark(k,good);g.res.push([k,good?1:0])});if(ok)g.sv++;
 const seen_=[...g.res],sv=g.sv,rs=g.rs,rn=g.rn+1;mem('save',last?null:spAt({rs,rn,sv,res:seen_}));
 book(`<p class="bar">밀정을 찾아라 ${g.rn+1}/${SPN}</p><h1>${ok?'동지를 지켰다!':half?'밀정이 달아났다':'동지가 잡혀갔다'}</h1><p>${half?`밀정은 찾았지만 ${ORG[who].n}의 일은 아니었다.`:r.ty?`이 글은 <b>${n}</b>의 것이다. ${ORG[r.t].s.c}`:`${ok?'':`밀정은 ${NUM[r.k]}번이었다. `}${n}은(는) ${ORG[r.t].y}년에 생겼다.`.replace('은(는)',(n.slice(-1).charCodeAt(0)-44032)%28?'은':'는')}</p>
 <div class="ans">${r.o.map(([a,l],j)=>`<button disabled class="${j==r.k?'ok':j==i?'bad':''}">${NUM[j]} ${ORG[a].f[l]}<small>${ORG[a].n} · ${ORG[a].y}년${!!g.hd[j]==(a==r.t)?'':' · 거리에서 잘못 짚었다'}</small></button>`).join('')}</div><button class="next" id="nx">${last?'오늘 밤 돌아보기':'다음 골목으로'}</button>`);
 ok?jingle():blip(160,.15);$('nx').onclick=()=>last?spEnd(seen_,sv):go(spAt({rs,rn,sv,res:seen_}))};
/* 마무리: 외울 것은 세 개만. 답을 가리고 먼저 떠올리게 한다 */
const spEnd=(res,sv)=>{const bad=res.filter(z=>!z[1]),uq=new Set(),each=(l,f)=>l.filter(([k])=>!uq.has(f(k))&&uq.add(f(k))),L=each([...each(bad,k=>k[0]),...each(res,k=>k[0])],k=>'o'+k[0]).slice(0,3).map(z=>z[0]),nb=new Set(bad.map(z=>sKey(z[0]))).size;
 book(`<h1>동지 ${SPN}명 가운데 ${sv}명을 지켰다</h1>${earn(sv*8+4,sv==SPN?1:0)}<h2>이 세 가지만 외우고 가자</h2><p>어느 단체인지 먼저 떠올린 다음 눌러서 확인하자.</p><div class="ans">${L.map(([a,l],i)=>`<button data-i="${i}">${ORG[a].f[l]}</button>`).join('')}</div><p>${nb?`잘못 짚은 사실 ${nb}개는 내일 다른 사람의 말로 다시 나온다.`:'하나도 잘못 짚지 않았다! 며칠 뒤 다시 떠올려 보자.'}</p><button class="next" id="nx">한 판 더</button><button class="next" id="hb">처음 화면으로</button>`);
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const [a]=L[+e.dataset.i];e.disabled=true;e.insertAdjacentHTML('beforeend',`<small><b>${ORG[a].n}</b> · ${ORG[a].y}년</small>`);blip(520)});jingle();$('nx').onclick=spGo;$('hb').onclick=hub};

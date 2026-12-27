/* 대통령의 금고: 밤의 기록관에서 단서를 읽고 누구의 금고인지 알아낸 뒤, 자물쇠 세 개를 연다. 기록관 장면은 지어낸 것이고, 정부가 한 일은 사실이다.
   정부를 고치거나 넣을 때는 GOV만 고친다. 거짓 보기도 지어내지 않고 다른 정부의 실제 사실을 쓴다.
   n 정부, y 때, m 헷갈리지 않게 묶은 말, f 한 일 [갈래 p 정치·개헌 / e 경제·사회 / u 통일·외교, 해, '~다'로 끝나는 설명, 단서로 나올 때의 문서(쉽게 풀어 옮긴 글)]
   복습 기록은 f의 순서로 남는다. 새 사실은 그 정부의 맨 뒤에 붙인다. */
const GOV=[
{n:'이승만 정부',y:'1948~1960',m:'발췌 개헌(1952)은 대통령 직선제, 사사오입 개헌(1954)은 첫 대통령의 중임 제한 철폐다.',f:[
 ['p',1952,'전쟁 중 부산에서 발췌 개헌을 해 대통령 직선제로 바꾸었다.'],
 ['p',1954,'사사오입 개헌으로 첫 대통령의 중임 제한을 없앴다.','대통령을 거듭 맡는 횟수를 제한한 규정은 지금의 대통령에게는 적용하지 않는다.'],
 ['p',1959,'평화 통일을 주장한 진보당의 조봉암을 처형했다.'],
 ['p',1960,'3·15 부정 선거를 저질러 4·19 혁명을 불러왔다.'],
 ['e',1949,'유상 매수, 유상 분배의 농지 개혁법을 만들었다.'],
 ['e',1954,'문맹 국민 완전 퇴치 5개년 계획을 시작했다.'],
 ['u',1953,'정전 협정을 앞두고 반공 포로를 석방했다.'],
 ['u',1953,'미국과 상호 방위 조약을 맺었다.']]},
{n:'장면 내각',y:'1960~1961',m:'3차 개헌은 4·19 혁명 뒤 허정 과도 정부 때 이루어졌다. 그 헌법에 따라 장면 내각이 들어섰다.',f:[
 ['p',1960,'국무총리가 나라 살림을 이끈 내각 책임제 정부였다.','행정권은 국무원에 속한다. 국무원은 국무총리와 국무 위원으로 짠다.'],
 ['p',1960,'민의원과 참의원, 두 개의 의회를 두고 나라를 운영했다.'],
 ['p',1960,'4차 개헌으로 3·15 부정 선거 관련자를 처벌할 근거를 만들었다.'],
 ['e',1960,'국토 건설 사업을 벌여 실업 문제를 풀려 했다.'],
 ['e',1961,'경제 개발 5개년 계획안을 만들었으나 군사 정변으로 실행하지 못했다.'],
 ['u',1961,'대학생들이 남북 학생 회담을 제안했다.']]},
{n:'박정희 정부',y:'1961~1979',m:'7·4 성명과 유신 헌법은 모두 1972년이다. 유신 때는 통일 주체 국민 회의가 임기 6년의 대통령을 뽑았다.',f:[
 ['p',1968,'1·21 사태를 겪고 향토 예비군을 만들었다.'],
 ['p',1969,'대통령이 세 번 이어서 할 수 있게 3선 개헌을 했다.'],
 ['p',1972,'통일 주체 국민 회의가 대통령을 뽑게 했다.','대통령은 통일 주체 국민 회의에서 토론 없이 비밀 투표로 뽑는다.'],
 ['p',1979,'YH 무역 사건에 이어 부마 민주 항쟁이 일어났다.'],
 ['e',1970,'경부 고속 국도를 개통했다.'],
 ['e',1970,'농촌을 바꾸자는 새마을 운동을 시작했다.'],
 ['e',1970,'전태일이 근로 기준법을 지키라고 외치며 목숨을 바쳤다.'],
 ['e',1977,'수출 100억 달러를 처음 달성했다.'],
 ['u',1965,'일본과 한일 기본 조약을 맺었다.'],
 ['u',1966,'베트남 추가 파병의 대가를 약속한 브라운 각서를 받았다.'],
 ['u',1972,'7·4 남북 공동 성명을 발표했다.','통일은 남의 힘에 기대지 않고, 무력이 아닌 평화로, 사상과 제도를 넘어 한 민족으로 뭉쳐 이룬다.'],
 ['u',1972,'통일 문제를 협의할 남북 조절 위원회를 두었다.']]},
{n:'전두환 정부',y:'1980~1988',m:'유신은 통일 주체 국민 회의와 임기 6년, 8차 개헌은 대통령 선거인단과 7년 단임이다.',f:[
 ['p',1980,'선거인단이 7년 단임 대통령을 뽑는 8차 개헌을 했다.','대통령은 대통령 선거인단이 뽑는다. 임기는 7년이고 다시 맡을 수 없다.'],
 ['p',1987,'4·13 호헌 조치로 헌법을 바꾸자는 논의를 막았다.'],
 ['p',1987,'대통령 직선제를 요구하는 6월 민주 항쟁이 일어났다.'],
 ['e',1982,'야간 통행금지를 없애고 프로 야구를 시작했다.'],
 ['e',1986,'최저 임금법을 만들었다.'],
 ['e',1986,'저금리, 저유가, 저달러의 3저 호황을 맞았다.'],
 ['u',1984,'북한이 보낸 수해 물자를 받았다.'],
 ['u',1985,'이산가족 고향 방문단이 처음으로 서울과 평양을 오갔다.']]},
{n:'노태우 정부',y:'1988~1993',m:'유엔 동시 가입, 남북 기본 합의서, 비핵화 공동 선언은 모두 노태우 정부다. 7·4 성명(박정희)과 구별하자.',f:[
 ['p',1988,'여소야대 국회에서 5공 비리 청문회가 열렸다.'],
 ['p',1990,'세 정당이 합쳐 민주 자유당이 되었다.'],
 ['p',1991,'30년 만에 지방 의회 선거를 다시 치렀다.'],
 ['e',1988,'서울 올림픽을 열었다.'],
 ['e',1989,'전국 교직원 노동조합이 만들어졌다.'],
 ['u',1990,'북방 외교로 소련과 국교를 맺었다.'],
 ['u',1991,'남북한이 유엔에 동시에 가입했다.'],
 ['u',1991,'남북 기본 합의서를 채택했다.','남과 북은 나라와 나라 사이가 아니라, 통일로 가는 동안 잠시 맺은 특수한 관계이다.'],
 ['u',1991,'한반도 비핵화 공동 선언에 합의했다.']]},
{n:'김영삼 정부',y:'1993~1998',m:'금융 실명제, OECD 가입, 외환 위기가 모두 김영삼 정부다. 외환 위기를 이겨 낸 것은 김대중 정부다.',f:[
 ['p',1995,'시장, 도지사까지 주민이 뽑는 전국 동시 지방 선거를 치렀다.'],
 ['p',1995,'옛 조선 총독부 건물을 철거하기 시작했다.'],
 ['p',1995,'5·18 특별법을 만들어 두 전직 대통령을 처벌했다.'],
 ['e',1993,'금융 실명제를 긴급 명령으로 실시했다.','이제부터 모든 금융 거래는 실제 이름으로만 할 수 있다.'],
 ['e',1996,'경제 협력 개발 기구(OECD)에 가입했다.'],
 ['e',1996,'국민학교를 초등학교로 바꾸었다.'],
 ['e',1997,'외환 위기로 국제 통화 기금(IMF)에 도움을 요청했다.'],
 ['u',1994,'남북 정상 회담에 합의했으나 김일성이 죽어 열리지 못했다.']]},
{n:'김대중 정부',y:'1998~2003',m:'개성 공단은 김대중 정부 때 합의(2000)하고 노무현 정부 때 착공(2003)했다.',f:[
 ['p',2001,'국가 인권 위원회를 출범시켰다.'],
 ['p',2001,'여성부를 새로 만들었다.'],
 ['e',1998,'노사정 위원회를 만들어 외환 위기를 함께 풀려 했다.'],
 ['e',1999,'국민 기초 생활 보장법을 만들었다.'],
 ['e',2001,'국제 통화 기금(IMF)에서 빌린 돈을 모두 갚았다.'],
 ['e',2002,'일본과 함께 월드컵 축구 대회를 열었다.'],
 ['u',1998,'바닷길로 금강산 관광을 시작했다.'],
 ['u',2000,'첫 남북 정상 회담을 열고 6·15 공동 선언을 발표했다.','남측의 연합제 안과 북측의 낮은 단계의 연방제 안에 서로 통하는 점이 있다고 인정한다.'],
 ['u',2000,'개성에 공업 지구를 만들기로 북한과 합의했다.']]},
{n:'노무현 정부',y:'2003~2008',m:'첫 정상 회담은 김대중 정부의 6·15 선언(2000), 두 번째는 노무현 정부의 10·4 선언(2007)이다.',f:[
 ['p',2004,'국회가 대통령을 탄핵 소추했으나 헌법 재판소가 기각했다.'],
 ['p',2005,'진실·화해를 위한 과거사 정리 기본법을 만들었다.'],
 ['e',2004,'경부 고속 철도(KTX)를 개통했다.'],
 ['e',2005,'민법을 고쳐 호주제를 없애기로 했다.'],
 ['e',2007,'미국과 자유 무역 협정(FTA)을 맺었다.'],
 ['u',2003,'개성 공단 공사를 시작했다.'],
 ['u',2007,'두 번째 남북 정상 회담을 열고 10·4 선언을 발표했다.']]}];
const VTSRC=[['헌법 개정(국가기록원)','https://theme.archives.go.kr/next/koreaOfRecord/constitution.do'],['남북 관계(국가기록원)','https://theme.archives.go.kr/next/unikorea/outline/outline01.do'],['개성 공단(국가기록원)','https://theme.archives.go.kr/next/govpo/detail.do?policySeq=610'],['금강산 관광(국가기록원)','https://theme.archives.go.kr/next/govpo/detail.do?policySeq=609'],['호주제(국가기록원)','https://theme.archives.go.kr/next/govpo/detail.do?policySeq=225'],['농지 개혁(국가기록원)','https://theme.archives.go.kr/next/govpo/detail.do?policySeq=300'],...[['이승만','이승만_정부'],['장면','장면_내각'],['박정희','박정희_정부'],['전두환','전두환_정부'],['노태우','노태우_정부'],['김영삼','김영삼_정부'],['김대중','김대중_정부'],['노무현','노무현_정부']].map(([n,u])=>[n+'(IT위키)','https://itwiki.kr/w/'+encodeURIComponent(u)])];
const VTI=CH.length,VTN=3,VTC={p:'정치와 헌법',e:'경제와 사회',u:'통일과 외교'},VTK=['첫째','둘째','셋째'];
const VTP=[['신문 더미',2,10,'news'],['라디오',9,8,'radio'],['서류함',2,5,'file']];
/* 복습 상자. 상자 하나는 '정부|몇 번째 사실'이고 값은 [단계, 다시 볼 날]이다 */
const vKey=([o,l])=>GOV[o].n+'|'+l,vBox=()=>mem('vault')||{},vAll=GOV.flatMap((o,i)=>o.f.map((_,l)=>[i,l])),vF=([o,l])=>GOV[o].f[l],vJ=(w,a,b)=>w+((w.slice(-1).charCodeAt(0)-44032)%28?a:b);
const vDue=()=>{const b=vBox();return vAll.filter(k=>b[vKey(k)]?.[1]<=DAY())};
const vMark=(k,ok)=>{const b=vBox(),s=b[vKey(k)];if(!ok)GD.miss('정부: '+GOV[k[0]].n);if(s&&ok&&s[1]>DAY())return;const n=ok?Math.min((s?s[0]:0)+1,GAP.length-1):0;b[vKey(k)]=[n,DAY()+GAP[n]];mem('vault',b)};
/* 판 만들기: 오늘 다시 볼 사실, 처음 보는 사실 순으로 고른다. 자물쇠에 쓴 사실은 단서로 내지 않는다 */
const vtRounds=()=>{const b=vBox(),d=DAY(),w={};vAll.forEach(k=>{const s=b[vKey(k)];w[vKey(k)]=(s?s[1]<=d?0:2+s[0]:1)+Math.random()*.9});const by=(p,q)=>w[vKey(p)]-w[vKey(q)];
 /* 다시 볼 사실이 많은 정부가 먼저 나온다. 새 사실만 남으면 덜 본 정부부터 */
 const own=GOV.map((_,i)=>{const l=vAll.filter(k=>k[0]==i).sort(by).slice(0,6);return[i,l.reduce((s,k)=>s+w[vKey(k)],0)]}).sort((p,q)=>p[1]-q[1]).slice(0,VTN).map(z=>z[0]);
 return mix(own).map(t=>{const all=vAll.filter(k=>k[0]==t).sort(by),lk=['p','e','u'].map(c=>{const k=all.find(k=>vF(k)[0]==c);
   /* 가까운 시기의 정부일수록 헷갈리므로 먼저 섞는다 */
   const near=pick(GOV.map((_,i)=>i).filter(i=>i!=t).sort((p,q)=>Math.abs(p-t)-Math.abs(q-t)).slice(0,5),4);
   return{k,o:mix([k,...near.map(i=>pick(vAll.filter(z=>z[0]==i&&vF(z)[0]==c),1)[0])])}});
  return{t,lk,cl:mix(all.filter(k=>!lk.some(z=>z.k==k)).slice(0,3)),w:mix([t,...pick(GOV.map((_,i)=>i).filter(i=>i!=t).sort((p,q)=>Math.abs(p-t)-Math.abs(q-t)).slice(0,5),4)]).sort((p,q)=>p-q)}})};
const vtR=()=>g.rs[g.rn],vtClue=k=>vF(k)[3]||vF(k)[2];
CH.push({id:VTI,road:1,vault:1,room:1,era:'현대',name:'대통령의 금고',W:13,H:16,solid:'twrx',facts:{},hints:{},start:{e:1},src:[],env:'day',edge:'#1d2230',base:()=>'#c9c4b8',
map(R){R(0,0,13,16,'x');R(1,3,11,12,'k');R(5,4,3,11,'m')},
get intro(){return g.rn?['기록관 야간 근무',`${g.rn+1}번째 금고다. 이번에도 이름표가 없다. 방 안의 단서를 읽어 보자.`]:['기록관 야간 근무','이름표가 떨어진 대통령 금고가 있다. 방에 흩어진 단서 세 개로 어느 정부의 것인지 알아내자.','단서를 적게 읽고 맞힐수록 엽전을 더 받는다. 떠올랐으면 바로 금고로 가도 된다.']},
obs(){if(!g.rs)return[];return[{id:'safe',x:5,y:1,w:3,h:3,k:'safe'},...VTP.map(([n,x,y,t],i)=>({id:'c'+i,i,x,y,w:2,h:1,k:'clue',t})),{id:'deco',x:1,y:13,k:'pot'},{id:'deco',x:11,y:13,k:'pot'},{id:'deco',x:10,y:4,k:'pot'},{id:'win',x:2,y:1,w:2,h:1,k:'win',ghost:1,walk:1,flat:1},{id:'win',x:9,y:1,w:2,h:1,k:'win',ghost:1,walk:1,flat:1}]},
goal(){return g.lk?`남은 자물쇠 ${3-(g.lk-1)}개를 열자`:!g.sd.length?'방 안의 단서를 찾아 읽자':g.sd.length<3?`단서 ${g.sd.length}/3 · 누구인지 알겠으면 금고로`:'단서를 다 읽었다. 금고로 가자'},
target:o=>o.id=='safe'?!!g.lk||g.sd.length==3:o.k=='clue'&&!g.lk&&!g.sd.includes(o.i),
use(o){if(o.id=='safe')return g.lk?later(g.lk>3?vtOpen:vtLock):g.sd.length?later(vtWho):say('잠긴 금고','누구의 금고인지 아직 모른다. 단서를 하나라도 읽고 오자.');
 if(o.k=='clue'){const f=vF(vtR().cl[o.i]);if(!g.sd.includes(o.i))g.sd.push(o.i);g.st=1;save();say(f[3]?`${VTP[o.i][0]} · 문서(쉽게 풀어 옮긴 글)`:VTP[o.i][0],f[3]?`“${f[3]}”`:f[2])}
 else say('기록관','먼지 하나 없이 깨끗하다. 단서는 아니다.')},
draw(o,a,b,f){if(o.k=='win'){P('#e9e2d0',a+1,b-2,30,20);P('#16213f',a+3,b,26,16);P('#f6edc4',a+20,b+3,4,4);P('#dfe6ff',a+7,b+4,1,1);P('#dfe6ff',a+12,b+9,1,1);P('#e9e2d0',a+15.5,b,1.5,16);return}
 if(o.k=='pot'){P('rgba(0,0,0,.2)',a+2,b+14,13,2);P('#8a4a32',a+4,b+7,8,8);P('#a85f42',a+3,b+6,10,3);P('#2f6b45',a+2,b-4,12,9);P('#4b9460',a+4,b-7,8,9);P('#74b87c',a+6,b-6,3,4);return}
 if(o.k=='safe'){P('rgba(0,0,0,.28)',a-1,b+45,51,5);P('#2b323b',a-1,b-3,50,50);P('#5c6a77',a+1,b-1,46,46);P('#7b8b99',a+1,b-1,46,2);P('#465360',a+5,b+4,38,36);P('#66757f',a+6,b+5,36,1);
  for(let i=0;i<3;i++){P('#1b2026',a+11+i*10,b+8,6,6);P((g.lk||0)>i+1?'#7fe0a8':'#d8503f',a+12+i*10,b+9,4,4)}
  P('#c9d2d8',a+20,b+20,8,16);P('#c9d2d8',a+16,b+24,16,8);P('#2b323b',a+21,b+25,6,6);P('#ffd34d',a+22.5,b+26.5,3,3);P('#39424c',a+4,b+44,8,3);P('#39424c',a+36,b+44,8,3);return}
 P('rgba(0,0,0,.2)',a,b+13,33,4);const s=g.sd.includes(o.i);
 if(o.t=='file'){P('#54616b',a+2,b-14,28,29);P('#6f7f8b',a+3,b-13,26,27);for(let i=0;i<3;i++){P('#54616b',a+4,b-4+i*9-.5,24,1);P('#e9e2d0',a+12,b-10+i*9,8,3)}if(!s){P('#fff8e6',a+7,b-18,12,7);P('#c9b89a',a+9,b-16,8,1)}}
 else{P('#6b4426',a+1,b+1,30,13);P('#a5713f',a,b-2,32,7);P('#c48d55',a,b-2,32,1.5);
  if(o.t=='news'){for(let i=0;i<3;i++){P('#cfc7b2',a+6+i,b-5-i*2,18,4);P('#f7f1df',a+6+i,b-6-i*2,18,3)}P('#4a4338',a+11,b-9.5,10,1.5)}
  else{P('#7a3f2a',a+7,b-12,18,11);P('#99553a',a+7,b-12,18,2);P('#2b1c16',a+9,b-8,7,6);P('#ffe39a',a+18,b-8,5,2.5);P('#e0b040',a+18.5,b-4,1.5,1.5);P('#e0b040',a+21.5,b-4,1.5,1.5);P('#c9d2d8',a+23,b-19,1,7)}}
 if(s){P('#10151c',a+11,b-31,11,11);P('#7fd6b8',a+12,b-30,9,9);P('#10151c',a+13.5,b-26,2,2);P('#10151c',a+15,b-24.5,2,2);P('#10151c',a+16.5,b-26.5,1.5,2);P('#10151c',a+18,b-28.5,1.5,2)}},
end:'',exam:{order:[]},icon(){}});
const vtAt=o=>({c:VTI,st:0,e:1,px:6,py:13,d:0,fol:[],sd:[],lk:0,ok:0,...o});
const vtGo=()=>{if(!GD.play('vault','대통령의 금고',hub))return;go(vtAt({rs:vtRounds(),rn:0,sc:0,res:[]}))};
const vtMenu=()=>{const n=Object.keys(vBox()).length,d=vDue().length,s=mem('save');book(`<p class="bar">현대사<button id="hb">처음 화면</button></p><h1>대통령의 금고</h1><p>이름표가 떨어진 금고 ${VTN}개가 있다. 단서로 어느 정부의 것인지 알아내고 자물쇠를 열자.</p><p>만나 본 사실 ${n}/${vAll.length}${d?`<br><b>오늘 다시 떠올릴 사실 ${d}개가 섞여 나온다.</b>`:''}</p>${s?.c==VTI&&s.rs?'<button class="next" id="ct">하던 판 이어서 하기</button>':''}<button class="next" id="nx">새 판 시작하기</button><p>기록관 장면은 지어낸 것이고, 정부가 한 일은 사실이다. 이승만 정부부터 노무현 정부까지 나온다.</p><p>근거: ${VTSRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(', ')}</p>`);$('hb').onclick=hub;$('nx').onclick=vtGo;if($('ct'))$('ct').onclick=()=>go(s)};
/* 쪽지: 지금까지 읽은 단서 */
const vtClues=()=>g.sd.map(i=>`<span class="ln">${VTP[i][0]}: ${vtClue(vtR().cl[i])}</span>`).join('');
const vtMemo=()=>{book(`<h1>쪽지</h1>${g.sd.length?`<div class="src">${vtClues()}</div>`:'<p>아직 읽은 단서가 없다.</p>'}<button class="next" id="sh">기록관으로 돌아가기</button>`);$('sh').onclick=shut};
{const f=$('note').onclick;$('note').onclick=()=>C().vault?vtMemo():f()}
const vtBar=()=>`<p class="bar">대통령의 금고 ${g.rn+1}/${VTN}<button id="out">그만하기</button></p>`;
/* 단서로 정부 알아내기 */
const vtWho=()=>{const r=vtR();book(`${vtBar()}<h2>어느 정부의 금고일까?</h2><div class="src">${vtClues()}</div><div class="ans">${r.w.map((o,i)=>`<button data-o="${o}">${NUM[i]} ${GOV[o].n}</button>`).join('')}</div>${g.sd.length<3?'<button class="next" id="bk">단서를 더 찾아보기</button>':''}<div id="res" aria-live="polite"></div>`);$('out').onclick=hub;if($('bk'))$('bk').onclick=shut;
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const o=+e.dataset.o,ok=o==r.t;document.querySelectorAll('.ans button').forEach(z=>{z.disabled=true;z.className=+z.dataset.o==r.t?'ok':z==e?'bad':''});$('bk')?.remove();
  g.sd.forEach(i=>{vMark(r.cl[i],ok);g.res.push([r.cl[i],ok?1:0])});if(ok){g.sc+=4-g.sd.length;g.ok++}g.lk=1;save();ok?jingle():blip(160,.15);
  $('res').innerHTML=`<p><b>${ok?`맞았다! 단서 ${g.sd.length}개로 알아냈다.`:`${GOV[r.t].n}의 금고였다.`}</b></p><ul>${g.sd.map(i=>{const f=vF(r.cl[i]);return `<li>${f[1]}년. ${f[2]}</li>`}).join('')}</ul><button class="next" id="nx">자물쇠 열기</button>`;$('nx').onclick=vtLock;$('nx').scrollIntoView({block:'end'})})};
/* 자물쇠 세 개: 정치와 헌법, 경제와 사회, 통일과 외교 */
const vtLock=()=>{const r=vtR(),i=g.lk-1,q=r.lk[i],c=vF(q.k)[0];book(`${vtBar()}<h2>${VTK[i]} 자물쇠 · ${VTC[c]}<br>${GOV[r.t].n} 때의 일로 옳은 것은?</h2><div class="ans">${q.o.map((k,j)=>`<button data-j="${j}">${NUM[j]} ${vF(k)[2]}</button>`).join('')}</div><div id="res" aria-live="polite"></div>`);$('out').onclick=hub;
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const p=q.o[+e.dataset.j],ok=p[0]==r.t;document.querySelectorAll('.ans button').forEach((z,j)=>{const k=q.o[j];z.disabled=true;z.className=k[0]==r.t?'ok':z==e?'bad':'';z.insertAdjacentHTML('beforeend',`<small>${GOV[k[0]].n} · ${vF(k)[1]}년</small>`)});
  vMark(q.k,ok);g.res.push([q.k,ok?1:0]);if(!ok){vMark(p,false);g.res.push([p,0])}else{g.ok++;g.sc+=2}g.lk++;save();ok?jingle():blip(160,.15);
  $('res').innerHTML=`<p><b>${ok?'찰칵! 자물쇠가 열렸다.':`고른 것은 ${GOV[p[0]].n}의 일이다. 내일 다시 나온다.`}</b></p><button class="next" id="nx">${g.lk>3?'금고 열기':'다음 자물쇠'}</button>`;$('nx').onclick=g.lk>3?vtOpen:vtLock;$('nx').scrollIntoView({block:'end'})})};
const vtOpen=()=>{const r=vtR(),o=GOV[r.t],full=g.ok==4,last=g.rn+1>=VTN,{rs,sc,res}=g,rn=g.rn+1;
 book(`${vtBar()}<h1>${full?'금고가 활짝 열렸다!':g.ok>1?'금고가 열렸다':'겨우 금고를 열었다'}</h1><p>네 번 가운데 ${g.ok}번 맞혔다.</p><h2>${o.n} (${o.y})</h2><ul>${r.lk.map(z=>`<li>${vF(z.k)[1]}년. ${vF(z.k)[2]}</li>`).join('')}</ul><h2>헷갈리지 말자</h2><div class="src">${o.m}</div><button class="next" id="nx">${last?'오늘 밤 마무리하기':'다음 금고로'}</button>`);jingle();$('out').onclick=hub;
 $('nx').onclick=()=>{if(!last)return go(vtAt({rs,rn,sc,res}));mem('save',null);vtOrder(rs,sc,res)}};
/* 마무리 1: 세 정부의 일을 시대 순서로 늘어놓기 */
const vtOrder=(rs,sc,res)=>{const l=rs.map(r=>r.lk[2].k).sort((a,b)=>vF(a)[1]-vF(b)[1]);let at=0,miss=0;
 book(`<p class="bar">대통령의 금고</p><h2>마지막 문이다. 먼저 일어난 일부터 누르자.</h2><p id="tip">연도보다 어느 정부의 일인지 먼저 떠올리자.</p><div class="ord">${mix(l).map(k=>`<button data-k="${l.indexOf(k)}">${vF(k)[2]}</button>`).join('')}</div><div id="res"></div>`);
 document.querySelectorAll('.ord button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(b.className=='ok')return;if(k==at){b.className='ok';b.textContent=`${GOV[l[k][0]].n} · ${vF(l[k])[1]}년 · ${vF(l[k])[2]}`;blip(520);if(++at==l.length){$('tip').textContent=miss?`순서를 다 맞췄다. ${miss}번 헷갈렸다.`:'한 번에 다 맞췄다!';jingle();$('res').innerHTML='<button class="next" id="nx">외울 것 세 가지 보기</button>';$('nx').onclick=()=>vtEnd(sc+(miss?0:2),res)}else $('tip').textContent='맞다. 그다음은?'}else{miss++;b.className='bad';blip(160,.15);$('tip').textContent='그보다 먼저 일어난 일이 있다.';setTimeout(()=>b.className=='bad'&&(b.className=''),700)}})};
/* 마무리 2: 외울 것은 세 개만. 답을 가리고 먼저 떠올리게 한다 */
const vtEnd=(sc,res)=>{const bad=res.filter(z=>!z[1]),uq=new Set(),L=[...bad,...res].filter(([k])=>!uq.has(k[0])&&uq.add(k[0])).slice(0,3).map(z=>z[0]),nb=new Set(bad.map(z=>vKey(z[0]))).size;
 book(`<h1>금고 ${VTN}개를 모두 열었다</h1>${earn(sc,nb?0:1)}<h2>이 세 가지만 외우고 가자</h2><p>어느 정부인지 먼저 떠올린 다음 눌러서 확인하자.</p><div class="ans">${L.map((k,i)=>`<button data-i="${i}">${vF(k)[2]}</button>`).join('')}</div><p>${nb?`틀린 사실 ${nb}개는 내일 다른 금고에서 다시 나온다.`:'하나도 틀리지 않았다! 내일부터 간격을 두고 다시 떠올려 보자.'}</p><button class="next" id="nx">한 판 더</button><button class="next" id="hb">처음 화면으로</button>`);
 document.querySelectorAll('.ans button').forEach(e=>e.onclick=()=>{const k=L[+e.dataset.i];e.disabled=true;e.insertAdjacentHTML('beforeend',`<small><b>${GOV[k[0]].n}</b> · ${vF(k)[1]}년</small>`);blip(520)});jingle();$('nx').onclick=vtGo;$('hb').onclick=hub};

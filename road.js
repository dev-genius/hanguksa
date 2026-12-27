/* 시간의 길: data.js의 사건을 걸어다니며 만난다. g.list = 사건 번호들. 관문은 세 가지다.
   p 길을 막은 사람(이름 맞히기), g 세 갈래 문(맞는 문으로 걸어가기), o 시간의 등불(먼저 일어난 일부터 켜기) */
const RI=CH.length,RH=7,GX=[5,9,13];
const LOOK=[
 {b:'#93b866',n:'사냥꾼',c:'#b08a5a',h:{},d:'dol'},{b:'#86ad58',n:'삼국의 병사',c:'#4a7f6a',h:{hat:'helm'},d:'flagS'},{b:'#8fb56a',n:'절에 가는 사람',c:'#8f8a80',h:{},d:'pag'},
 {b:'#a3b060',n:'고려 상인',c:'#6a5a9a',h:{hat:'off'},d:'pag'},{b:'#84b862',n:'조선 선비',c:'#e8e2d2',h:{hat:'gat'},d:'house'},{b:'#8aa85a',n:'장터 상인',c:'#c98a5a',h:{hat:'gat'},d:'house'},
 {b:'#9aa86a',n:'신문 파는 아이',c:'#d9a0a8',h:{},d:'lamp'},{b:'#8f9a72',n:'학생',c:'#2a2f3a',h:{hat:'cap'},d:'lamp'},{b:'#86a878',n:'사진 찍는 사람',c:'#c8553a',h:{},d:'bld'}];
const HOLD=[['이 일을 뭐라고 하더라?'],['이름이 떠오르지 않아.'],['글자가 지워져서 읽을 수가 없어.']];
const segs=ERAS.map((_,e)=>{const l=EV.filter(v=>v.e==e),n=Math.max(1,Math.round(l.length/9)),r=[];for(let i=0;i<n;i++)r.push(l.slice(Math.round(l.length*i/n),Math.round(l.length*(i+1)/n)));return r});
const ROADS=segs.flatMap((s,e)=>s.map((l,i)=>({e,l,n:`${ERAS[e][0]}${s.length>1?` ${i+1}`:''}`})));
const plan=l=>{const s=[],pt='pgopgpg';let i=0,k=0;while(i<l.length){let t=pt[k++%7];const a=l.slice(i,i+3).map(n=>EV[n]);if(t=='o'&&(a.length<3||a.some(v=>v.ap)||new Set(a.map(v=>v.y)).size<3))t='p';s.push({t,v:t=='o'?l.slice(i,i+3):[l[i]]});i+=t=='o'?3:1}return s};
const opts=(v,n)=>{const q=Q.what(v).o;return mix([q.find(o=>o.ok),...q.filter(o=>!o.ok).slice(0,n-1)]).map(o=>EV.findIndex(e=>e.t==o.t))};
const road=(l,e,n,rv)=>{const s=plan(l).map((z,i)=>z.t=='g'?{...z,o:opts(EV[z.v[0]],3)}:z.t=='o'?{...z,o:mix(z.v),x:9}:{...z,x:[9,6,12][(i+l[0])%3]});go({c:RI,st:0,e,n,rv:rv?1:0,s,px:9,py:s.length*RH+3,d:0,rd:0,bad:0,lit:[],res:[],fol:[]})};
const RY_=i=>(g.s.length-i)*RH-2,NO3=['①','②','③'];
const same=v=>`${v.lb}${v.k?`, ${v.k} 때`:''}의 일이다.`;
const got=(v,ok)=>{g.res.push([v.i,ok?1:0]);mark(v,ok);q.push({who:v.t,t:same(v),f:1})};
const wrong=o=>say(`${o.t}은(는) 다른 일이다`.replace('은(는)',((o.t.replace(/[『』]/g,'').slice(-1).charCodeAt(0)-44032)%28)&&/[가-힣]$/.test(o.t.replace(/[』]/g,''))?'은':'는'),`${o.lb}. ${o.f}`);
const pass=()=>then(()=>{g.st++;g.rd=0;g.bad=0;g.lit=[];blip(660,.1);blip(880,.12,.1)});
const cur=()=>g.s[g.st];
const pup=(a,b,d,w)=>{const s=d==3?-1:1,o=s>0?0:1;P('rgba(0,0,0,.2)',a+2,b+14,12,2);P('#e9dcc0',a+3,b+7,10,6);P('#e9dcc0',a+(o?1:8),b+2,7,7);P('#5fb0a0',a+(o?6:4),b+4,4,5);P('#5fb0a0',a+(o?1:8),b,7,3);P('#e0a53f',a+(o?4:11),b-2,2,3);P('#2a1b17',a+(o?3:12),b+5,1,2);P('#e9dcc0',a+3+(w?1:0),b+12,2,3);P('#e9dcc0',a+10-(w?1:0),b+12,2,3);P('#5fb0a0',a+(o?12:1),b+4,3,4)};
CH.push({id:RI,road:1,era:'시간의 길',name:'시간의 길',W:19,get H(){return g.s?g.s.length*RH+6:10},solid:'twrx',facts:{},hints:{},start:{s:[],e:0},src:[],
get edge(){return'#3f7a3a'},base:()=>LOOK[g.e].b,
map(R,M){const H=this.H,L=g.e;R(0,0,19,1,'t');R(0,0,1,H,'t');R(18,0,1,H,'t');R(0,H-1,19,1,'t');R(9,1,1,H-2,'p');
 g.s.forEach((z,i)=>{const y=RY_(i),b=z.t=='g'?'x':['x','w','r','t'][(i*3+L)%4];R(1,y,17,1,b);if(b=='w')R(1,y-1,17,1,'w');
  if(z.t=='g'){GX.forEach(a=>{R(a,y-1,1,4,'p')});R(5,y+2,9,1,'p');R(5,y-1,9,1,'p')}else{R(z.x,y-2,1,5,b=='w'?'p':'p');if(b=='w')R(z.x,y-1,1,2,'b');const m=Math.min(9,z.x),w=Math.abs(9-z.x)+1;R(m,y+2,w,1,'p');R(m,y-2,w,1,'p')}
  if(rnd(i,L,3)%2)M[y+4][5]='t';if(rnd(i,L,4)%2)M[y+3][15]='t';if(rnd(i,L,6)%3==0)M[y+4][13]='t'})},
obs(){const l=[{id:'end',x:9,y:2,k:'stele'}],L=LOOK[g.e];
 g.s.forEach((z,i)=>{const y=RY_(i),dn=i<g.st;
  l.push({id:'deco',x:1,y:y+3,w:3,h:2,k:'deco',t:L.d,n:i});if(i%2)l.push({id:'deco',x:15,y:y+4-(rnd(i,g.e,4)%2?0:0),w:2,h:1,k:'deco',t:L.d=='house'||L.d=='bld'?'lamp':L.d,n:i,sm:1});
  if(z.t=='p')l.push({id:'p'+i,x:dn?z.x+1:z.x,y:dn?y+2:y+(M[y]?.[z.x]=='b'?1:0),k:'man',c:L.c,h_:L.h,dn,i});
  else if(z.t=='g'){GX.forEach((a,j)=>l.push({id:'g'+i+'_'+j,x:a,y,k:'gate',walk:1,i,j,ghost:dn,op:dn&&z.o[j]==z.v[0]}));l.push({id:'sg'+i,x:7,y:y+4,k:'sign',i,dn})}
  else{if(!dn)l.push({id:'door'+i,x:z.x,y:y+(M[y]?.[z.x]=='b'?1:0),k:'door',i});z.o.forEach((n,j)=>l.push({id:'o'+i+'_'+j,x:GX[j],y:y+3,k:'lan',i,n,on:dn||i==g.st&&g.lit.includes(n)}))}});
 return l},
goal(){const z=cur();if(!z)return'기념비에 시간을 새기자';return z.t=='g'&&g.rd?z.o.map((n,j)=>`${NO3[j]} ${EV[n].t}`).join('  '):`${g.n} · ${g.st}/${g.s.length} · ${z.t=='p'?'길을 막은 사람에게 말을 걸자':z.t=='o'?(g.rd?'먼저 일어난 일부터 등불을 켜자':'등불이 있는 곳으로 가자'):'세 갈래 문으로 가자'}`},
target(o){const z=cur();if(!z)return o.id=='end';if(o.i!==g.st)return false;return z.t=='p'?o.k=='man':z.t=='o'?o.k=='lan'&&!o.on:o.k=='sign'&&!g.rd},
use(o){const z=cur(),L=LOOK[g.e];
 if(o.id=='end')return z?say('기념비','아직 글자가 비어 있다. 아래에서부터 길을 열어 오자.'):(say('기념비','지워졌던 시간이 다시 새겨진다!'),later(roadEnd));
 if(o.k=='man'){if(o.dn||o.i!=g.st)return say(L.n,'덕분에 기억났어. 고마워!');const v=EV[z.v[0]];
  const t=()=>ask(L.n,`${v.f} ${HOLD[o.i%3][0]}`,z.a.map(n=>[EV[n].t,()=>{if(n==v.i){say(L.n,'맞아, 그거야! 자, 지나가.');got(v,!g.bad);pass()}else{g.bad=1;wrong(EV[n]);t()}}]));if(!z.a)z.a=opts(v,4);t()}
 else if(o.k=='sign'){if(o.i==g.st)read();else say('표지판','글자가 희미하다.')}
 else if(o.k=='gate')gate(o);
 else if(o.k=='lan'){const v=EV[o.n];if(o.i!=g.st||o.on)return say(v.t,`${v.lb}. ${v.f}`);
  ask(v.t,v.f,[['이 등불을 켠다',()=>{const rest=z.v.filter(n=>!g.lit.includes(n)).sort((a,b)=>EV[a].y-EV[b].y);if(rest[0]==o.n){g.lit.push(o.n);got(v,!(g.bo||[]).includes(o.n));if(g.lit.length==3){say('해치','세 등불이 다 켜졌어! 문이 열린다!');then(()=>g.bo=[]);pass()}}else{g.bo=[...(g.bo||[]),o.n];blip(160,.15);say('해치','등불이 꺼졌어. 이보다 먼저 일어난 일이 있어.')}}],['다른 등불부터 본다']])}
 else if(o.k=='door')say('닫힌 문','등불 세 개를 차례대로 켜야 열린다.');
 else say('해치',['여기도 오래된 곳이야. 냄새로 알아!','길이 헷갈리면 노란 화살표를 봐.','나는 시간을 지키는 해치야. 지워진 역사를 찾으면 배가 불러.'][o.n%3])},
tick(){if(mv)return;const z=cur();if(!z)return;const y=RY_(g.st);
 if(z.t=='g'){const j=GX.indexOf(g.px);if(g.py==y&&j>=0){path=[];goalObj=null;keys=[];gate({i:g.st,j});run();return}}
 if(!g.rd&&g.py<=y+4&&z.t!='p'){path=[];goalObj=null;keys=[];read();run()}},
followers:()=>[{d:pup}],
draw(o,a,b,f){const k=o.k;
 if(k=='gate'){P('#5a3618',a-2,b-14,3,30);P('#5a3618',a+15,b-14,3,30);P('#3d4a52',a-4,b-18,24,5);if(!o.op){P(o.ghost?'#6d645b':'#8e2b26',a+1,b-9,14,22);P('#c9a24a',a+7,b+1,2,3)}P('#fff8e6',a+2,b-13,12,12);x.fillStyle='#2a1c14';x.font='12px Galmuri,sans-serif';x.textAlign='center';x.fillText(o.j+1,a+8,b-3)}
 else if(k=='door'){P('#5a3618',a-2,b-12,20,28);P('#8a5b2c',a,b-9,16,24);P('#5a3618',a+7,b-9,2,24);P('#c9a24a',a+4,b+2,2,3);P('#c9a24a',a+10,b+2,2,3)}
 else if(k=='sign'){P('#7a4a2b',a+7,b+4,2,11);P('#c99a5b',a,b-5,16,11);P('#5a3618',a+3,b-2,10,1);P('#5a3618',a+3,b+1,7,1)}
 else if(k=='lan'){P('#8d8378',a+4,b+11,8,4);P('#a89e92',a+6,b+3,4,9);P('#8d8378',a+2,b-6,12,2);P(o.on?((f>>3)&1?'#ffd34d':'#ffb43a'):'#3a3f44',a+4,b-4,8,7);if(o.on)P('rgba(255,211,77,.25)',a-6,b-12,28,28)}
 else if(k=='stele'){P('#6d645b',a-3,b+11,22,5);P('#a89e92',a,b-12,16,24);P('#c9c4b8',a+2,b-10,12,20);if(!cur())for(let i=0;i<4;i++)P('#8e2b26',a+4,b-8+i*4,8,1);P('#3d4a52',a-2,b-16,20,5)}
 else if(k=='deco'){const t=o.t;if(t=='house')house(a,b-4,o.w*T,o.h*T+2,['#3d4a52','#a97b35'][o.n%2]);
  else if(t=='dol'){P('#8d8378',a+6,b+8,5,20);P('#8d8378',a+(o.sm?20:32),b+8,5,20);P('#a89e92',a,b+2,o.sm?32:44,8)}
  else if(t=='flagS'){P('#7a4a2b',a+8,b-12,2,o.h*T+10);const s=(f>>4)&1;P(['#d8402f','#3f6fb0','#e0a53f'][o.n%3],a+10,b-12,16,10+s)}
  else if(t=='pag'){for(let i=0;i<4;i++){P('#b9b2a4',a+4+i*2,b+(o.h*T)-14-i*9,24-i*4,3);P('#9a9284',a+8+i*2,b+(o.h*T)-11-i*9,16-i*4,6)}P('#8d8378',a+3,b+o.h*T-5,26,5)}
  else if(t=='lamp'){P('#3a3f44',a+8,b-16,2,o.h*T+14);P('#ffe9a8',a+5,b-22,8,8);P('#3a3f44',a+4,b-24,10,2)}
  else if(t=='bld'){P(['#8a94a0','#b08a78','#7f9488'][o.n%3],a,b-22,46,54);for(let i=0;i<12;i++)P((i+o.n)%3?'#dcecf2':'#ffe9a8',a+5+i%4*10,b-17+(i/4|0)*12,6,7);P('#3a3f44',a+19,b+19,9,13)}}},
end:'',exam:{order:[]},icon(){}});
const read=()=>{const z=cur();g.rd=1;if(z.t=='g'){say('해치',EV[z.v[0]].f,`어느 문일까? ${z.o.map((n,j)=>`${NO3[j]} ${EV[n].t}`).join(', ')}. 맞는 문으로 걸어 들어가자!`)}else say('해치','등불 세 개가 꺼져 있어. 하나씩 살펴보고, 먼저 일어난 일부터 켜자.')};
const gate=o=>{const z=cur();if(!z||o.i!=g.st||z.t!='g')return;const n=z.o[o.j],v=EV[z.v[0]],back=()=>{if(g.py==RY_(o.i)){g.py++;g.d=2}};if(!g.rd){back();return read()}
 if(n==v.i){say('해치','문이 활짝 열렸어!');got(v,!g.bad);pass()}else{g.bad=1;blip(160,.15);back();wrong(EV[n])}};
const roadEnd=()=>{const i=ROADS.findIndex(r=>r.n==g.n),n=i>=0&&!g.rv?ROADS[i+1]:null,r=g.res.map(([k,o])=>({v:EV[k],o})).sort((a,b)=>a.v.i-b.v.i),bad=r.filter(z=>!z.o).length;mem('save',null);
 book(`<h1>길이 열렸다!</h1><p>${g.n}의 시간 ${r.length}개를 되찾았다.${bad?` ${bad}개는 내일 복습 길에서 다시 만난다.`:' 한 번도 틀리지 않았다!'}</p><ul>${r.map(({v,o})=>`<li${o?'':' style="background:#7a3a26"'}>${more(v)}</li>`).join('')}</ul>${n?'<button class="next" id="nx">다음 길로: '+n.n+'</button>':''}<button class="next" id="hb">처음 화면으로</button>`);jingle();if(n)$('nx').onclick=()=>walk(n);$('hb').onclick=hub};
const walk=r=>road(r.l.map(v=>v.i),r.e,r.n);
const nextRoad=()=>ROADS.find(r=>r.l.some(v=>!seen(v)));
const review=()=>{const l=due().slice(0,10).sort((a,b)=>a.i-b.i);road(l.map(v=>v.i),l[l.length/2|0].e,'복습 길',1)};

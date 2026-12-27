/* 공통 엔진: 지도, 걷기, 대화, 수첩, 소리. 이야기 장면은 ch1.js부터 ch7.js, 시간의 길은 road.js에 있다. */
const $=i=>document.getElementById(i),T=16,cv=$('c');let x=cv.getContext('2d');
const mem=(k,q)=>{try{if(q===undefined)return JSON.parse(localStorage.getItem('dolmen-'+k));localStorage.setItem('dolmen-'+k,JSON.stringify(q))}catch(e){return null}};
const CH=[],D=[[0,-1],[1,0],[0,1],[-1,0]];
let g,M=[],facts=mem('facts')||[],done=mem('done')||[],talk=null,anim=null,q=[],mv=null,keys=[],trail=[],path=[],goalObj=null,after=null;
const C=()=>CH[g.c],total=()=>CH.reduce((n,c)=>n+Object.keys(c.facts).length,0),left=c=>Object.keys(CH[c].facts).filter(k=>!facts.includes(k)).length;
const fresh=(c,o)=>({c,st:0,fol:[],...CH[c].start,...o});
const build=()=>{const c=C();M=[];for(let j=0;j<c.H;j++)M.push(Array(c.W).fill('.'));c.map((a,b,w,h,k)=>{for(let j=b;j<b+h;j++)for(let i=a;i<a+w;i++)if(M[j]&&i<c.W)M[j][i]=k},M)};
const inside=(o,a,b)=>a>=o.x&&a<o.x+(o.w||1)&&b>=o.y&&b<o.y+(o.h||1);
const solid=(a,b)=>a<0||b<0||a>=C().W||b>=C().H||C().solid.includes(M[b][a])||C().obs().some(o=>!o.walk&&inside(o,a,b));
const save=()=>{mem('save',g);$('goal').textContent=C().goal();$('note').textContent=C().spy||C().vault?'쪽지':`수첩 ${facts.length}/${total()}`};
/* ── 대화 ── */
const say=(who,...ls)=>ls.forEach(t=>q.push({who,t}));
/* 사실 속의 연도와 사건 이름을 노랗게 짚어 준다 */
let emr;const em=t=>{emr??=new RegExp('((?:기원전 )?\\d{2,4}년|'+EV.map(v=>v.t).filter(n=>n.length>3).sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');return t.replace(emr,'<mark>$1</mark>')};
const zoom=n=>{if(n!==undefined)mem('z',n);const z=mem('z')||0;['book','box'].forEach(i=>{$(i).classList.remove('z1','z2');if(z)$(i).classList.add('z'+z)});return z};
const ask=(who,t,o)=>q.push({who,t,o});
const fact=k=>{if(facts.includes(k))return;facts.push(k);mem('facts',facts);q.push({who:'새로 찾은 사실',t:C().facts[k],f:1})};
const then=f=>q.push({fn:f});
const later=f=>after=f;
const run=()=>{const n=q.shift();if(!n){talk=null;$('low').className='';$('box').hidden=true;$('pad').hidden=false;save();if(after){const f=after;after=null;f()}return}
 if(n.fn){n.fn();if(!anim)run();return}
 talk=n;keys=[];const b=$('box');b.hidden=false;$('pad').hidden=true;b.className=n.f?'fact':'';zoom();$('low').className=n.o?'ask':'';b.innerHTML='';
 const w=document.createElement('p');w.className='who';w.textContent=n.who;const p=document.createElement('p');if(n.f)p.innerHTML=em(n.t);else p.textContent=n.t;b.append(w,p);
 const all=n.o?.map((o,i)=>[...o.slice(0,1),o[1],i]);if(all&&!n.fix&&all.every(o=>o[1]))for(let i=all.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[all[i],all[j]]=[all[j],all[i]]}
 if(all)all.forEach(([l,f,i])=>{const e=document.createElement('button');e.className='o';e.dataset.i=i;e.textContent=l;e.onclick=()=>{blip(420);
   const rest=q;q=[];f&&f();q=q.concat(rest);run()};b.append(e)});
 else{const e=document.createElement('button');e.className='next';e.textContent='다음';e.onclick=()=>{blip(330);run()};b.append(e)}
 if(n.f)jingle();b.scrollTop=0};
const play=a=>{anim=a;$('low').className='';$('box').hidden=true};
/* ── 움직임 ── */
const near=()=>{const l=C().obs(),hit=(a,b)=>l.find(o=>!o.ghost&&inside(o,a,b));return hit(g.px+D[g.d][0],g.py+D[g.d][1])||hit(g.px,g.py)};
const act=()=>{if(C().act?.())return;if(talk||anim||mv)return;path=[];const o=near();if(o){blip(520);C().use(o);run()}};
const step=d=>{g.d=d;const a=g.px+D[d][0],b=g.py+D[d][1];C().push?.(a,b,d);if(solid(a,b))return false;trail.unshift([g.px,g.py,d]);trail.length=Math.min(trail.length,8);mv={x:g.px,y:g.py,t:0};g.px=a;g.py=b;return true};
const route=(a,b)=>{const o=C().obs().find(o=>!o.ghost&&inside(o,a,b)),end=(i,j)=>o&&!o.walk?D.some(([p,r])=>inside(o,i+p,j+r)):i==a&&j==b;
 const from={[g.px+','+g.py]:null},qq=[[g.px,g.py]];while(qq.length){const [i,j]=qq.shift();if(end(i,j)){const r=[];let k=i+','+j;while(from[k]){r.unshift(from[k][1]);k=from[k][0]}goalObj=o?[o,i,j]:null;return r}
  D.forEach(([p,r],d)=>{const k=(i+p)+','+(j+r);if(!(k in from)&&!solid(i+p,j+r)){from[k]=[i+','+j,d];qq.push([i+p,j+r])}})}goalObj=null;return[]};
/* ── 길 안내: 가장 가까운 할 일까지의 길을 찾아 방향키를 켠다 ── */
let guide=null,gt=0;
const lead=()=>{const c=C(),keep=goalObj;guide=null;for(const o of c.obs()){if(o.ghost||!c.target(o))continue;const r=route(o.x,o.y),here=near()?.id==o.id;if(!r.length&&!here&&!goalObj)continue;if(!guide||r.length<guide.n)guide={o,n:r.length,d:r.length?r[0]:D.findIndex(([p,w])=>inside(o,g.px+p,g.py+w)),here}}goalObj=keep;
 document.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('hint',!!guide&&!guide.here&&+b.dataset.d===guide.d));$('act').classList.toggle('hint',!!guide?.here||!!c.lock?.())};
const arrow=(a,b,u,w)=>{ // (a,b)에서 (u,w) 쪽을 가리키는 화살표. 여덟 방향으로 맞춘다
 const t=Math.round(Math.atan2(w,u)/(Math.PI/4))*Math.PI/4;u=Math.cos(t);w=Math.sin(t);const k=Math.round(Math.sin(fr/9)*2);a=Math.round(a+u*k);b=Math.round(b+w*k);
 const inn=(i,j,e)=>{const f=i*u+j*w,s=Math.abs(j*u-i*w);return f>=-9-e&&f<=0&&s<=3+e||f>=-.5-e&&f<=10+e*1.4&&s<=(10-f)*.95+e};
 for(const [c,e] of [['#2a1c14',1.5],['#ffd34d',0]])for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++)if(inn(i,j,e))P(c,a+i,b+j)};
/* ── 그리기 ── */
const P=(c,a,b,w=1,h=1)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const rnd=(i,j,k)=>((i*73856093^j*19349663^k*83492791)>>>0)%97;
let tile=(c,i,j,a,b,f)=>{const n=rnd(i,j,1);
 if(c=='w'){P('#4f93b8',a,b,T,T);const s=(f>>4)+i*3&7;P('#86c3d9',a+s,b+4,5,1);P('#86c3d9',a+(s+7)%11,b+11,4,1);if(M[j-1]&&!'wbo'.includes(M[j-1][i]))P('#c9b27a',a,b,T,2);return}
 if(c=='o'){P('#79b4cb',a,b,T,T);const s=(f>>4)+i*3&7;P('#c4e2ea',a+s,b+5,6,1);P('#b9a27a',a+n%10,b+10,4,2);P('#b9a27a',a+(n*3)%11,b+2,3,2);return}
 if(c=='b'){P('#8a5b2c',a,b,T,T);for(let k=0;k<4;k++)P('#b98445',a,b+k*4,T,3);return}
 if(c=='s'){P('#9b8468',a,b,T,T);P('#83705a',a+n%10,b+4,5,1);P('#b39b7c',a+(n*3)%9,b+11,6,1);return}
 if(c=='p'){P('#d9bd83',a,b,T,T);P('#c4a56a',a+n%13,b+n%11,2,1);P('#c4a56a',a+(n*5)%13,b+(n*7)%14,1,1);return}
 if(c=='k'){P('#c9c4b8',a,b,T,T);P('#aaa498',a,b+15,T,1);P('#aaa498',a+(j%2?15:7),b,1,T);return}
 if(c=='f'){P('#a9793f',a,b,T,T);for(let k=1;k<T;k+=5){P('#8a5f2e',a,b+k+3,T,1);for(let m=1;m<T;m+=4)P('#f0cf5c',a+m,b+k-1,1,4)}return}
 if(c=='r'){P('#8d8378',a,b,T,T);P('#a89e92',a,b,T,3);P('#6d645b',a+n%8,b+5,6,2);P('#6d645b',a+(n*3)%9,b+11,5,2);P('#5a524b',a,b+15,T,1);return}
 if(c=='m'){P('#b3a898',a,b,T,T);P('#9a8f80',a+n%12,b+6,3,1);return}
 if(c=='x'){P('#9a9284',a,b,T,T);P('#b9b2a4',a,b,T,2);P('#756e62',a,b+7,T,1);P('#756e62',a,b+15,T,1);P('#756e62',a+(j%2?4:11),b+1,1,6);P('#756e62',a+(j%2?11:4),b+8,1,7);if(!M[j-1]||M[j-1][i]!='x'){P('#b9b2a4',a+1,b-4,5,4);P('#b9b2a4',a+10,b-4,5,4)}return}
 P(C().base(c),a,b,T,T);const dk=C().blade||'#5f9a45';if(n<40){P(dk,a+n%12,b+n%10+2,1,3);P(dk,a+n%12+2,b+n%10+3,1,2)}if(n>88){P('#fff3b0',a+6,b+7,2,2);P('#e8894a',a+7,b+7)}
 if(c=='h'&&M[j+1][i]!='h')P('#6aa04a',a,b+13,T,3);
 };
/* ── 분위기: 나무, 길 가장자리, 구름 그림자, 날리는 잎, 빛 ── */
const tree=(a,b,n,f)=>{const s=Math.round(Math.sin(f/46+n)*.9),k=n%3,D1=['#2f6238','#3a6a34','#2c5f45'][k],D2=['#468a45','#55903f','#3f8557'][k],D3=['#6bb055','#82b852','#5fae70'][k],D4='#a9d873';
 P('rgba(20,30,40,.26)',a-1,b+13,19,4);P('rgba(20,30,40,.18)',a+2,b+16,14,1);P('#4f3220',a+6,b+7,5,9);P('#7a5232',a+7,b+7,2,8);
 const q=(c,p,o,w,h)=>P(c,a+p+s,b+o,w,h);q(D1,0,-3,17,11);q(D1,2,-7,13,17);q(D1,4,-10,9,4);q(D2,1,-3,13,8);q(D2,3,-7,10,12);q(D2,5,-9,6,3);q(D3,3,-5,7,5);q(D3,5,-8,5,4);q(D3,10,0,4,3);q(D4,5,-7,3,2);q(D4,3,-3,2,1);q(D1,6,2,3,2);q(D1,11,-3,2,2)};
const soft=(i,j,a,b)=>{const t=M[j][i];if(!'pmks'.includes(t))return;const gr=(p,o)=>{const z=M[j+o]?.[i+p];return z=='.'||z=='t'||z=='h'},c=C().base(t),n=rnd(i,j,7);
 if(gr(0,-1)){P(c,a,b,16,1);P(c,a+n%5,b+1,5,1);P(c,a+9+n%4,b+1,3,2)}if(gr(0,1)){P(c,a,b+15,16,1);P(c,a+n%7,b+14,4,1);P(c,a+10,b+13,4,2)}
 if(gr(-1,0)){P(c,a,b,1,16);P(c,a+1,b+n%6,1,5);P(c,a+1,b+10,2,3)}if(gr(1,0)){P(c,a+15,b,1,16);P(c,a+14,b+n%7,1,4);P(c,a+13,b+10,2,3)}
 if(gr(-1,0)&&gr(0,-1))P(c,a,b,4,3);if(gr(1,0)&&gr(0,-1))P(c,a+12,b,4,3);if(gr(-1,0)&&gr(0,1))P(c,a,b+13,4,3);if(gr(1,0)&&gr(0,1))P(c,a+12,b+13,4,3)};
let glow=null,gk='';const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LF=[['#f6c1cf','#ffe3ea'],['#e8b04a','#d9803a'],['#d8ecc0','#a9d873']];
const mood=(ox,oy,f)=>{if(C().room)return;const w=cw,h=ch,t=calm?0:f;
 x.fillStyle='rgba(24,42,66,.10)';for(let i=0;i<3;i++){const a=((i*190+t*.16-ox*1)%(w+260)+w+260)%(w+260)-130,b=((i*131-oy)%(h+180)+h+180)%(h+180)-90;for(let k=0;k<9;k++)x.fillRect(a-46+Math.abs(k-4)*8|0,b+k*7|0,96-Math.abs(k-4)*15,7)}
 if(!calm){const L=LF[(C().road?g.e:g.c)%3];for(let i=0;i<9;i++){const a=((i*71+t*(.22+i%3*.09)-ox*.9)%(w+20)+w+20)%(w+20)-10,b=((i*47+t*(.13+i%2*.08)-oy*.9)%(h+20)+h+20)%(h+20)-10;P(L[i%2],(a+Math.sin(t/22+i)*4)|0,b|0,(t/9+i|0)%2?3:2,2)}}
 if(gk!=w+'/'+h){gk=w+'/'+h;glow=document.createElement('canvas');glow.width=w;glow.height=h;const c=glow.getContext('2d');let q=c.createLinearGradient(0,0,w*.7,h);q.addColorStop(0,'rgba(255,226,150,.20)');q.addColorStop(.5,'rgba(255,226,150,0)');q.addColorStop(1,'rgba(38,40,96,.20)');c.fillStyle=q;c.fillRect(0,0,w,h);q=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.42,w/2,h/2,Math.max(w,h)*.72);q.addColorStop(0,'rgba(12,20,40,0)');q.addColorStop(1,'rgba(12,20,40,.30)');c.fillStyle=q;c.fillRect(0,0,w,h)}
 x.drawImage(glow,0,0)};
/* o.hat: helm 투구, king 익선관, off 관모, fur 털모자, gat 갓 */
let man=(a,b,d,f,c,o={})=>{const s='#e9b48a',hr=o.hr||'#2a1b17',l=f&1,h=o.hat;P('rgba(0,0,0,.22)',a+3,b+14,10,2);
 P('#7a4a2b',a+4,b+13,3,l?1:2);P('#7a4a2b',a+9,b+13,3,l?2:1);
 P(c,a+3,b+8,10,5);P('#fff3',a+3,b+8,10,1);P(o.belt||'#4a3020',a+3,b+11,10,1);P(s,a+2,b+9,1,3);P(s,a+13,b+9,1,3);
 P(s,a+4,b+2,8,6);P(hr,a+4,b+1,8,2);P(hr,a+3,b+2,1,4);P(hr,a+12,b+2,1,4);if(!h)P(hr,a+7,b-1,2,2);
 if(d==0)P(hr,a+4,b+2,8,5);else if(d==2){P('#2a1b17',a+5,b+5,1,2);P('#2a1b17',a+10,b+5,1,2);P('#d98a6a',a+4,b+7);P('#d98a6a',a+11,b+7)}else{const m=d==1;P(hr,a+(m?4:9),b+2,3,5);P('#2a1b17',a+(m?10:5),b+5,1,2)}
 if(o.beard&&d){P(o.beard==1?'#eee6d6':o.beard,a+5,b+7,6,2);P(o.beard==1?'#eee6d6':o.beard,a+7,b+9,2,2)}if(o.band)P('#c8322c',a+4,b+3,8,1);
 if(h=='helm'){P(o.hc||'#7f8d96',a+3,b,10,4);P('#c9a24a',a+3,b+4,10,1);P(o.plume||'#d8402f',a+7,b-4,2,4)}
 if(h=='king'){P('#1c1517',a+4,b-1,8,4);P('#3a2c30',a+4,b-4,3,3);P('#3a2c30',a+9,b-4,3,3);P('#e0b040',a+6,b+9,4,2)}
 if(h=='off'){P('#1c1517',a+4,b,8,3);P('#1c1517',a+5,b-2,5,2);P('#1c1517',a,b+1,4,1);P('#1c1517',a+12,b+1,4,1);P('#efe3cf',a+6,b+9,4,2)}
 if(h=='fur'){P('#6b4426',a+3,b-1,10,4);P('#a97b4a',a+3,b+2,10,2);P('#6b4426',a+2,b+3,2,4);P('#6b4426',a+12,b+3,2,4)}
 if(h=='cap'){P('#1b1f28',a+3,b,10,3);P('#1b1f28',a+4,b-2,8,2);P('#0f1218',a+(d==3?1:d==1?9:4),b+3,6,1);P('#e0b040',a+7,b,2,1)}
 if(h=='gat'){P('#17191d',a+1,b+2,14,1);P('#17191d',a+5,b-2,6,4)}};
let house=(a,b,w,h,c='#3d4a52')=>{P('rgba(0,0,0,.2)',a+2,b+h-2,w-2,4);P('#e8c98d',a+4,b+12,w-8,h-13);for(let i=4;i<w-6;i+=12)P('#8e2b26',a+i,b+12,3,h-13);P('#5a2a1c',a+w/2-6|0,b+h-15,12,14);P(c,a-3,b+7,w+6,6);P(c,a+1,b+1,w-2,7);P('#fff2',a+1,b+1,w-2,2);P('#2f7a68',a-3,b+12,w+6,2)};
const tent=(a,b,c='#d8cbb0',k='#a99a7c')=>{P('rgba(0,0,0,.2)',a+2,b+29,30,3);for(let i=0;i<14;i++)P(i%5==4?k:c,a+15-i|0,b+3+i*2,2+i*2,2);P('#3a2416',a+12,b+19,8,12);P('#c8322c',a+15,b-4,2,7);P('#c8322c',a+17,b-4,6,4)};
const flagD=(a,b,f,c='#d8402f')=>{P('#7a4a2b',a+7,b-6,2,20);const s=(f>>4)&1;P(c,a+9,b-6,8,3+s);P(c,a+9,b-3+s,6,3)};
const draw=(o,a,b,f)=>{const k=o.k;
 if(k=='elder')man(a,b,2,0,'#b08cc0',{hr:'#eee6d6',beard:1});else if(k=='man')man(a,b,o.d??2,o.go?2+(f/4.5&3):((f+o.x*9)>>5)&1,o.c,o.h_||{});
 else if(k=='farm'){man(a,b,3,0,'#d8a13a');P('#9aa3a5',a-2,b+9,5,2);P('#9aa3a5',a-1,b+11,3,1)}
 else if(k=='hut')hutD(a,b+3);
 else if(k=='house')house(a,b,o.w*T,o.h*T,o.c);else if(k=='tent')tent(a,b,o.c);
 else C().draw(o,a,b,f)};
let sc=2,cw=0,ch=0;
const HF=v=>Math.round(v*2)/2;
const size=()=>{const r=$('cv').getBoundingClientRect(),dp=window.devicePixelRatio||1;sc=Math.max(2,2*Math.round(r.width*dp/(11*T)/2));if(r.height*dp/sc<9*T)sc=Math.max(2,2*Math.floor(r.height*dp/(9*T)/2));cw=Math.max(1,Math.ceil(r.width*dp/sc));ch=Math.max(1,Math.ceil(r.height*dp/sc));cv.width=cw*2;cv.height=ch*2;x.setTransform(2,0,0,2,0,0);x.imageSmoothingEnabled=false};
let cam=[0,0],fr=0,last=0;const TALK=['elder','man','farm','boat'];
const frame=now=>{requestAnimationFrame(frame);if(!g||!$('book').hidden||GD.on()){last=now;return}const dt=Math.min(3,(now-last)/16.7||1),c=C();last=now;fr+=dt;
 if(mv){mv.t+=dt/11;if(mv.t>=1)mv=null}
 if(!talk&&!anim)c.tick?.(dt);
 if(!mv&&!talk&&!anim&&!c.lock?.()){if(keys.length){path=[];goalObj=null;step(keys[keys.length-1])}else if(path.length){if(!step(path.shift()))path=[]}
  else if(goalObj){const [o,i,j]=goalObj;goalObj=null;if(!o.walk){const d=D.findIndex(([p,r])=>inside(o,i+p,j+r));if(d>=0)g.d=d}act()}
  if(!talk){const n=near();$('act').textContent=c.label?.()||(!n?'살피기':TALK.includes(n.k)?'말하기':n.k=='flag'?'고르기':'살피기')}}
 else if(c.lock?.())$('act').textContent=c.label?.()||'살피기';
 const m=mv?mv.t:1,px=HF((mv?mv.x+(g.px-mv.x)*m:g.px)*T),py=HF((mv?mv.y+(g.py-mv.y)*m:g.py)*T),wk=mv?2+(fr/4.5&3):0;LTS=[];
 if(anim)anim.t+=dt;const [fx,fy]=c.focus?.(anim)||[px,py];
 const cl=(v,s,w)=>s<w?HF((s-w)/2):Math.max(0,Math.min(s-w,v));cam=[cl(HF(fx+8-cw/2),c.W*T,cw),cl(HF(fy+4-ch/2),c.H*T,ch)];
 P(c.edge||'#3f7a3a',0,0,cw,ch);const [ox,oy]=cam;
 for(let j=Math.max(0,oy>>4);j<=Math.min(c.H-1,(oy+ch)>>4);j++)for(let i=Math.max(0,ox>>4);i<=Math.min(c.W-1,(ox+cw)>>4);i++){tile(M[j][i],i,j,i*T-ox,j*T-oy,fr|0);soft(i,j,i*T-ox,j*T-oy)}
 const L=c.obs().filter(o=>!c.hide?.(o,anim)).map(o=>({y:(o.y+(o.h||1))*T-(o.flat?99:0),f:()=>draw(o,HF(o.x*T-ox),HF(o.y*T-oy),fr|0),o}));
 for(let j=Math.max(0,oy>>4);j<=Math.min(c.H-1,(oy+ch>>4)+1);j++)for(let i=Math.max(0,(ox>>4)-1);i<=Math.min(c.W-1,(ox+cw>>4)+1);i++)if(M[j][i]=='t')L.push({y:j*T+15,f:()=>tree(i*T-ox,j*T-oy,i*7+j*3,calm?0:fr)});
 const F=c.followers?.()||[];if(!c.solo?.(anim)){F.forEach((n,k)=>{const a=trail[k]||[g.px,g.py,2],b=trail[k+1]||a,u=mv?b[0]+(a[0]-b[0])*m:a[0],w=mv?b[1]+(a[1]-b[1])*m:a[1];L.push({y:w*T+15,f:()=>n.d?n.d(HF(u*T-ox),HF(w*T-oy),a[2],mv?(fr>>3)&1:0):man(HF(u*T-ox),HF(w*T-oy),a[2],wk,n.c)})});
  if(!c.gone?.()&&!mv&&M[g.py+1]?.[g.px]=='w'&&M[g.py][g.px]!='w')mirror(px-ox,py-oy,()=>man(px-ox,py-oy,g.d,0,...ME()));
  if(!c.gone?.())L.push({y:py+16,f:()=>{man(px-ox,py-oy,g.d,wk||(fr>>5&1),...ME());c.me?.(px-ox,py-oy,g.d,fr|0)}})}
 L.sort((a,b)=>a.y-b.y).forEach(l=>l.f());mood(ox,oy,fr);sky(ox,oy,fr,px-ox,py-oy);
 if(!anim&&!talk)L.forEach(l=>{if(l.o&&!l.o.ghost&&c.target(l.o)){const a=Math.round(l.o.x*T-ox)+((l.o.w||1)*8)-2,b=Math.round(l.o.y*T-oy)-14-(l.o.k=='flag'?6:['man','elder','farm'].includes(l.o.k)?13:0)+Math.round(Math.sin(fr/12)*2);P('#2a1c14',a-1,b-1,6,11);P('#ffd34d',a,b,4,6);P('#ffd34d',a,b+7,4,2)}});
 if(!anim&&!talk){gt-=dt;if(gt<=0){gt=10;lead()}
  if(guide){const o=guide.o,a=(o.x+(o.w||1)/2)*T-ox,b=(o.y+(o.h||1)/2)*T-oy;if(a<4||b<4||a>cw-4||b>ch-4)arrow(Math.max(16,Math.min(cw-16,a)),Math.max(16,Math.min(ch-16,b)),a-cw/2,b-ch/2)}}
 if(anim){const p=Math.min(1,anim.t/anim.n);c.anim?.(anim,p,ox,oy,fr|0);if(p>=1){anim=null;run()}}};
let ac,out,mute=!!mem('mute'),bt=0,wh=0,dg=4;const bufs={};
const blip=(f,l=.06,w=0)=>{if(!ac||mute)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+w;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.07,t);v.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+l)};
const jingle=()=>[523,659,784].forEach((f,i)=>blip(f,.12,i*.09));
const pluck=(s,t,vv)=>{if(!bufs[s]){const A=ac.sampleRate,n=A*2|0,b=ac.createBuffer(1,n,A),a=b.getChannelData(0),l=Math.round(A/(146.8*2**(s/12)));let z=0;for(let i=0;i<l;i++)a[i]=z=z*.55+(Math.random()*2-1)*.45;for(let i=l;i<n;i++)a[i]=.498*(a[i-l]+a[Math.max(0,i-l-1)]);bufs[s]=b}const n=ac.createBufferSource(),v=ac.createGain();n.buffer=bufs[s];v.gain.value=vv;n.connect(v).connect(out);n.start(t)};
const band=()=>{if(!ac||ac.state!='running')return;if(wh<ac.currentTime)wh=ac.currentTime+.1;const k=[0,2,5,7,9];while(wh<ac.currentTime+.5){const b=bt%8;if(!b)pluck(k[bt%32<16?0:3]-12,wh,.5);if(bt%16<14&&Math.random()<(b%2?.4:.65)){dg=Math.max(0,Math.min(9,dg+[-2,-1,-1,1,1,2][Math.random()*6|0]));pluck(k[dg%5]+12*(dg/5|0),wh,.36)}wh+=.4;bt++}};
const sound=()=>{$('snd').textContent=mute?'소리 켜기':'소리 끄기';try{if(!ac&&!mute){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.6;out.connect(ac.destination);setInterval(band,150)}if(ac)(mute||document.hidden?ac.suspend():ac.resume()).catch(()=>{})}catch(e){}};
document.addEventListener('visibilitychange',()=>ac&&sound());document.addEventListener('pointerup',()=>{if(!mute&&(!ac||ac.state!='running'))sound()});
$('snd').onclick=()=>{mute=!mute;mem('mute',mute);sound()};$('snd').textContent=mute?'소리 켜기':'소리 끄기';
/* ── 조작 ── */
const on=d=>{if(!keys.includes(d))keys.push(d);document.querySelector(`[data-d="${d}"]`).classList.add('on')},off=d=>{keys=keys.filter(k=>k!=d);document.querySelector(`[data-d="${d}"]`).classList.remove('on')};
document.querySelectorAll('[data-d]').forEach(b=>{const d=+b.dataset.d;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);on(d)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,()=>off(d)))});
const KD={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,w:0,d:1,s:2,a:3};
addEventListener('keydown',e=>{if(e.key in KD){e.preventDefault();on(KD[e.key])}else if((e.key==' '||e.key=='Enter')&&!talk&&$('book').hidden&&!(document.activeElement?.tagName=='BUTTON'&&document.activeElement.id!='act')){e.preventDefault();act()}else if((e.key==' '||e.key=='Enter')&&talk&&!talk.o){e.preventDefault();run()}});
addEventListener('keyup',e=>{if(e.key in KD)off(KD[e.key])});addEventListener('blur',()=>[0,1,2,3].forEach(off));
$('act').onclick=act;
cv.addEventListener('pointerdown',e=>{if(talk||anim)return;const r=cv.getBoundingClientRect(),a=((e.clientX-r.left)/r.width*cw+cam[0])/T|0,b=((e.clientY-r.top)/r.height*ch+cam[1])/T|0;path=route(a,b)});
/* ── 화면: 시대 고르기, 수첩, 마무리 ── */
const book=h=>{const b=$('book');keys=[];b.hidden=false;b.innerHTML=h;b.scrollTop=0;return b};
const shut=()=>$('book').hidden=true;
const go=c=>{g=typeof c=='number'?fresh(c):c;trail=[];path=[];goalObj=null;mv=null;anim=null;talk=null;q=[];$('low').className='';$('box').hidden=true;$('pad').hidden=false;build();shut();save();if(g.st==0&&C().intro&&!g.r){say(...C().intro);run()}};
const story=i=>{if(GD.play('s'+i,CH[i].name,hub))go(i)};
const WALK=()=>CH.filter(c=>!c.road).sort((a,b)=>(a.when??[-1000,612,993,1443][a.id])-(b.when??[-1000,612,993,1443][b.id])).map(c=>CH.indexOf(c));
window.gdName=()=>!$('book').hidden?($('book').querySelector('.bar')?.firstChild?.textContent.replace(/ ?\d+\/\d+/,'').trim()||'메뉴와 결과'):C().spy||C().vault?C().name:C().road?'시간의 길':'이야기: '+C().name;
addEventListener('gdlock',()=>{keys=[];path=[];if(td)td.stop=1,$('tp')&&($('tp').textContent='이어서 하기');ac?.suspend()});
const hub=()=>{const s=mem('save'),W=WALK(),w=wal(),b=book(`<h1>한국사 게임 모음</h1><div class="wal"><span>엽전 <b>${w.c}</b></span><span>보석 <b>${w.g}</b></span><button id="shop">꾸미기</button></div>${studyTop(s)}<p class="tl">오늘 ${GD.hm(GD.used())} 했다${GD.limited()?' · 남은 시간 '+GD.hm(GD.left()):''}<button id="par">보호자</button></p>${GD.net.tok?'<p>기록은 아빠와 함께 봐요.</p>':''}<p class="tl">글자 크기<button id="zb">${['보통','크게','아주 크게'][zoom()]}</button></p><h2>게임 고르기</h2><div class="games">${GAMES.map(([k,n,t])=>`<button data-g="${k}"><canvas width="144" height="96"></canvas><b>${n}</b><span>${t}</span></button>`).join('')}</div><h2>이야기 장면</h2><div class="eras">${W.map(i=>{const c=CH[i],n=Object.keys(c.facts).length;return `<button data-c="${i}"><canvas width="144" height="144"></canvas><span><b>${c.name}</b>${c.era}<br>찾은 사실 ${n-left(i)}/${n}${done.includes(i)?' · 마침':''}</span></button>`}).join('')}</div><p>인물의 대사는 지어낸 것이고, 초록 상자의 사실만 기록과 연구를 요약했다. 연표의 근거: <a href="https://kstory.kr/ko/timeline" target="_blank" rel="noopener">케이스토리 한국사 연표</a>, 금성출판사 고등 한국사 연표. 문제는 새로 만든 것이며 기출문제가 아니다. 국사편찬위원회와는 관계없는 게임이다.</p>`);
 const keep=x;b.querySelectorAll('[data-c]').forEach(e=>{const i=+e.dataset.c;x=e.querySelector('canvas').getContext('2d');x.setTransform(2,0,0,2,0,0);P(CH[i].sky||'#79b558',0,0,72,72);CH[i].icon();e.onclick=()=>story(i)});x=keep;
 b.querySelectorAll('[data-g]').forEach(e=>{const z=GAMES.find(z=>z[0]==e.dataset.g);gicon(z[0],e.querySelector('canvas'));e.onclick=z[3]});$('shop').onclick=shop;$('par').onclick=GD.parent;$('zb').onclick=()=>{$('zb').textContent=['보통','크게','아주 크게'][zoom((zoom()+1)%3)]};if($('cont'))$('cont').onclick=()=>go(s);studyOn()};
const notes=()=>{const i=g.c;book(`<h1>사실 수첩</h1><p>${total()}개 가운데 ${facts.length}개를 찾았다. 다르게 골라 보면 새로운 사실이 나온다.</p><button class="next" id="shut">게임으로 돌아가기</button>${[i,...WALK()].filter((n,k,a)=>a.indexOf(n)==k&&!CH[n].road).map(n=>{const c=CH[n];return `<h2>${c.era}</h2><ul>${Object.keys(c.facts).filter(k=>facts.includes(k)).map(k=>`<li>${em(c.facts[k])}</li>`).join('')}${Object.entries(Object.keys(c.facts).filter(k=>!facts.includes(k)).reduce((o,k)=>(o[c.hints[k]]=(o[c.hints[k]]||0)+1,o),{})).map(([h,n])=>`<li class="no">${h}에 숨은 사실 ${n}개</li>`).join('')}</ul><p>근거: ${c.src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(', ')}</p>`}).join('')}`);$('shut').onclick=shut};
const finish=()=>{const c=C(),i=g.c,W=WALK(),nx=W[W.indexOf(i)+1];let pay='';if(!done.includes(i)){done.push(i);mem('done',done);pay=earn(50,1)}save();const n=left(i),e=c.exam,mix=e.order.map((o,k)=>({t:o[0],y:o[1],k})).sort((a,b)=>rnd(a.k,i,5)-rnd(b.k,i,5));let at=0,miss=0;
 book(`<h1>${c.era}를 마쳤다</h1><p>${c.end}</p>${pay}<h2>시험에서는 이렇게 묻는다</h2><p>${e.note}</p><p id="tip"><b>먼저 일어난 일부터 차례로 누르자.</b></p><div class="ord">${mix.map(m=>`<button data-k="${m.k}">${m.t}</button>`).join('')}</div>${e.p?`<h2>헷갈리지 말자</h2><ul>${e.p.map(t=>`<li>${t}</li>`).join('')}</ul><button class="next" id="xq">이 시대 시험 문제 ${e.ev.split(',').length}개 풀기</button>`:''}<p>${n?`이 시대에 아직 못 찾은 사실이 ${n}개 있다. 고르지 않은 길에 숨어 있다.`:'이 시대의 사실을 모두 찾았다!'}</p>${nx!==undefined?`<button class="next" id="nx">다음 이야기로: ${CH[nx].name}</button>`:''}${n?'<button class="next" id="st">이 장면 더 둘러보기</button>':''}<button class="next" id="nl">사실 수첩 보기</button><button class="next" id="hb">시대 고르기</button>`);jingle();
 document.querySelectorAll('.ord button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(b.className=='ok')return;if(k==at){b.className='ok';b.textContent=`${e.order[k][1]} · ${e.order[k][0]}`;at++;blip(520);if(at==e.order.length){$('tip').textContent=miss?`순서를 다 맞췄다. ${miss}번 헷갈렸다.`:'한 번에 다 맞췄다!';jingle()}else $('tip').textContent='맞다. 그다음은?'}else{miss++;b.className='bad';blip(160,.15);$('tip').textContent='그보다 먼저 일어난 일이 있다.';setTimeout(()=>b.className=='bad'&&(b.className=''),700)}});
 if($('xq'))$('xq').onclick=()=>quiz(c.name,pick(e.ev.split(',').map(t=>EV.find(v=>v.t==t)),99),['what','king','mid','about'],1);if($('nx'))$('nx').onclick=()=>story(nx);if($('st'))$('st').onclick=shut;$('nl').onclick=notes;$('hb').onclick=hub};
$('note').onclick=notes;$('home').onclick=hub;
const ro=new ResizeObserver(size);
const boot=()=>{ro.observe($('cv'));size();
 const start=d=>{let s=d&&d.g||mem('save');if(s&&s.s&&s.c===RI&&s.ev!==EV.length){s=null;mem('save',null)}if(s&&s.c===undefined){s.c=0;mem('save',s)}g=s||fresh(0);if(g.r&&[1,4].includes(g.st))g=fresh(0,{r:1});build();$('goal').textContent=C().goal();$('note').textContent=`수첩 ${facts.length}/${total()}`;if(d&&d.g)shut();else hub()};
 window.claude?.hot?.snapshot?.(()=>$('book').hidden?{g}:{});
 if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start();
 if(!g)start();requestAnimationFrame(frame);window.hub=hub};

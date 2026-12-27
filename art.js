/* 그림: 인물, 건물, 바닥, 물. 한 칸은 16이고 0.5 단위까지 그릴 수 있다(화면은 두 배로 촘촘하다). engine.js 다음에 불러온다. */
const SHC={},sh=(c,k)=>SHC[c+k]??=(()=>{let h=c.slice(1);if(h.length<6)h=[...h.slice(0,3)].map(z=>z+z).join('');return'#'+[0,2,4].map(i=>{const v=parseInt(h.slice(i,i+2),16),t=k>0?v+(255-v)*k:v*(1+k);return Math.round(t).toString(16).padStart(2,'0')}).join('')})();
/* f: 0, 1 = 서 있기(숨쉬기), 2~5 = 걷는 네 동작 */
man=(a,b,d,f,c,o={})=>{const w=f>1?f-2:-1,y=b+(w>=0?(w&1?-.5:0):f?.5:0),S='#f3c49d',S2='#dd9f78',C1=sh(c,.25),C2=sh(c,-.2),C3=sh(c,-.52),hr=o.hr||(o.beard==1?'#e6e0d4':'#2b1d1a'),h2=sh(hr,.28),h3=sh(hr,-.35),PT=o.hat=='cap'?'#23272f':'#e4d9c4',h=o.hat;
 P('rgba(16,24,44,.26)',a+2,b+13.5,12,2);P('rgba(16,24,44,.18)',a+4,b+15.5,8,.5);
 const leg=(X,u,dk)=>{P(sh(PT,dk?-.35:-.12),a+X,b+10,2.5,4-u);P(PT,a+X+(dk?1:.5),b+10,1,3.5-u);P('#2e211c',a+X-.5,b+13.5-u,3.5,1.5);P('#5a4236',a+X,b+13.5-u,2,.5)};
 if(d==1||d==3){const s=(d==1?1:-1)*([0,2,0,-2][w]||0);leg(6.5-s,w==3?1:0,1);leg(6.5+s,w==1?1:0)}else{leg(4.5,w==1?2:0);leg(9,w==3?2:0)}
 P(C3,a+3.5,y+1,9,9);P(C3,a+3,y+7,10,5);P(c,a+4,y+1.5,8,8.5);P(c,a+3.5,y+7.5,9,4);P(C1,a+4,y+1.5,8,.5);P(C1,a+4,y+2,1.5,5);P(C1,a+4,y+8,1,3);P(C2,a+10,y+2,2,9);P(C2,a+7,y+8.5,.5,3);P(C2,a+3.5,y+11,9,.5);
 if(d==2){P('#fff8ec',a+6,y+1,1,2);P('#fff8ec',a+7,y+2.5,1,1.5);P('#fff8ec',a+9,y+1,1,1.5);P('#fff8ec',a+8,y+2,1,1);P(o.tie||'#a8322b',a+8.5,y+4,1,1);P(o.tie||'#a8322b',a+9,y+5,.5,4.5)}
 P(o.belt||'#4a3020',a+3.5,y+6.5,9,1);P(sh(o.belt||'#4a3020',.3),a+4,y+6.5,3,.5);
 const sw=[0,1,0,-1][w]||0,arm=(X,v)=>{P(C3,a+X,y+2+v,3,6.5);P(c,a+X+.5,y+2.5+v,2,5.5);P(C1,a+X+.5,y+2.5+v,.5,4.5);P(S,a+X+.5,y+8+v,2,1.5);P(S2,a+X+.5,y+9+v,2,.5)};
 if(d==1||d==3)arm(6.5+sw*(d==1?1.5:-1.5),0);else{arm(1.5,sw);arm(11.5,-sw)}
 const t=y-9.5;P(h3,a+2.5,t+1,11,9);P(h3,a+3.5,t,9,11);P(S,a+3,t+2,10,7.5);P(S,a+4,t+9,8,1.5);P(S2,a+4.5,t+10,7,.5);
 P(hr,a+3.5,t+.5,9,3);P(hr,a+3,t+1.5,1.5,5);P(hr,a+11.5,t+1.5,1.5,5);P(h2,a+5,t+1,3.5,.5);P(h2,a+4.5,t+1.5,1.5,.5);
 const bl=((fr+a*3|0)%190)<6,eye=X=>{P('#241a1c',a+X,t+(bl?6.5:5.5),1.5,bl?.5:2);if(!bl)P('#fff',a+X,t+5.5,.5,.5)};
 if(d==0){P(hr,a+3,t+2,10,7);P(h2,a+5,t+2,2,3);P(h3,a+4,t+8.5,8,.5)}
 else if(d==2){P(hr,a+4.5,t+3.5,2,.5);P(hr,a+9,t+3.5,2.5,.5);eye(5);eye(9.5);P(sh(hr,-.1),a+5,t+4.5,1.5,.5);P(sh(hr,-.1),a+9.5,t+4.5,1.5,.5);P('#ee9a80',a+4,t+7.5,1.5,1);P('#ee9a80',a+10.5,t+7.5,1.5,1);P('#a8553f',a+7.5,t+8.5,1,.5)}
 else{const m=d==1;P(hr,a+(m?3:8),t+1,5,8);P(h2,a+(m?4:9),t+1.5,1.5,3);P(S2,a+(m?7:8.5),t+6,.5,1.5);eye(m?10:4.5);P('#ee9a80',a+(m?9.5:5),t+7.5,1.5,1);P(S,a+(m?13:2.5),t+6.5,.5,1)}
 if(o.beard&&d){const e=o.beard==1?'#eee6d6':o.beard,e2=sh(e,-.2);P(e,a+5,t+8,6,.5);P(e,a+5.5,t+9.5,5,2);P(e,a+6.5,t+11,3,1.5);P(e2,a+7.5,t+10,.5,2.5)}
 if(o.band){P('#c8322c',a+3,t+3,10,1);P('#ee6a52',a+4,t+3,4,.5);if(d!=2)P('#c8322c',a+(d==1?1.5:d==3?12.5:7),t+4,2,2)}
 if(!h){P(h3,a+6,t-2.5,4,3.5);P(hr,a+6.5,t-2,3,2.5);P(h2,a+7,t-2,1,.5)}
 if(h=='helm'){const e=o.hc||'#7f8d96';P(sh(e,-.5),a+2,t-1.5,12,6);P(e,a+2.5,t-1,11,4.5);P(sh(e,-.5),a+4,t-3,8,2);P(e,a+4.5,t-2.5,7,2);P(sh(e,.45),a+4.5,t-1.5,2,3.5);P(sh(e,-.25),a+11,t-1,2,4);P('#c9a24a',a+2.5,t+3,11,1);P('#f1d583',a+3.5,t+3,3,.5);P('#c9a24a',a+7.5,t-1,1,4);P(sh(e,-.3),a+2,t+4.5,1.5,4.5);P(sh(e,-.3),a+12.5,t+4.5,1.5,4.5);const k=Math.sin(fr/14+a)>0?.5:0;P(o.plume||'#d8402f',a+7,t-8,2,5.5);P(sh(o.plume||'#d8402f',.35),a+7,t-8,.5,4);P(o.plume||'#d8402f',a+8.5+k,t-7.5,1.5,3)}
 if(h=='king'){P('#141014',a+3,t-1,10,4.5);P('#2c2228',a+3.5,t-1,9,1);P('#141014',a+4.5,t-3.5,7,3);P('#3a2c34',a+5,t-3.5,3,.5);P('#141014',a+2.5,t-5.5,2.5,5);P('#141014',a+11,t-5.5,2.5,5);P('#3a2c34',a+3,t-5,.5,3);P('#e0b040',a+6,y+2.5,4,3.5);P('#fbe08a',a+6.5,y+3,1.5,1);P('#a87820',a+7,y+4.5,2,.5)}
 if(h=='off'){P('#141216',a+3,t-.5,10,4);P('#2e2a32',a+3.5,t-.5,5,.5);P('#141216',a+4.5,t-3,7,3);P('#2e2a32',a+5,t-3,3,.5);P('#141216',a-1,t+1.5,4.5,1.5);P('#141216',a+12.5,t+1.5,4.5,1.5);P('#2e2a32',a-1,t+1.5,3,.5);P('#efe3cf',a+6,y+2.5,4,3.5);P('#7a9ac0',a+6.5,y+3,3,2);P('#fff',a+7,y+3.5,1.5,.5)}
 if(h=='fur'){P('#4a2e18',a+2,t-2,12,6);P('#8a5a34',a+2.5,t-1.5,11,3);P('#b98a58',a+2.5,t+1.5,11,2);P('#d9b080',a+3,t+1.5,8,.5);P('#6b4426',a+1.5,t+3,2,6);P('#6b4426',a+12.5,t+3,2,6);P('#b98a58',a+1.5,t+7,2,2);P('#b98a58',a+12.5,t+7,2,2)}
 if(h=='cap'){P('#12151c',a+3,t-.5,10,3.5);P('#262c3a',a+3.5,t-1.5,9,3.5);P('#3b4458',a+4,t-1.5,4,.5);P('#0b0d12',a+(d==3?0:d==1?9:3.5),t+3,d%2?7:9,1);if(d)P('#e0b040',a+(d==1?10.5:d==3?4:7.5),t+.5,1,1.5)}
 if(h=='gat'){P('rgba(18,18,24,.35)',a+1,t+4,14,1);P('#15161b',a-.5,t+2.5,17,1);P('#33363f',a,t+2.5,8,.5);P('#15161b',a+4.5,t-4,7,6.5);P('#33363f',a+5,t-4,1.5,6);P('#15161b',a+5,t-4.5,6,.5);if(d==2){P('#2a2c33',a+3.5,t+3.5,.5,6);P('#2a2c33',a+12,t+3.5,.5,6)}}};
/* ── 건물 ── */
house=(a,b,w,h,c='#3d4a52')=>{const thatch=['#a97b35','#7a5a35'].includes(c),q=b+h;
 P('rgba(16,24,44,.24)',a+1,q-2,w+1,4);P('#8c857a',a+1,q-4,w-2,4);P('#b0a99c',a+1,q-4,w-2,1);for(let i=2;i<w-4;i+=7)P('#6d675e',a+i,q-3,.5,3);
 if(thatch){P('#d9b988',a+4,b+10,w-8,h-14);P('#c09a66',a+4,b+10,w-8,2);P('#7a5232',a+4,b+10,1.5,h-14);P('#7a5232',a+w-5.5,b+10,1.5,h-14);P('#4a2e1c',a+w/2-5,q-15,10,11);P('#6b4426',a+w/2-4,q-14,8,10);P('#4a2e1c',a+w/2,q-14,.5,10);
  for(let i=0;i<9;i++){const s=[7,4,2,.5,-1,-2,-3,-3.5,-3][i];P(sh('#c99f52',(i%3-1)*.09-(i>6?.25:0)),a+s,b-4+i*2,w-s*2,2.5)}for(let i=0;i<w/3;i++)P(i%2?'#a97b35':'#e3c27c',a+i*3+1,b-1+(i*7%11),1,2.5);P('#8a6230',a+w*.2,b-5,w*.6,1.5);P('#7a5a35',a-3,b+13,w+6,1)}
 else{P('#efd9ac',a+4,b+11,w-8,h-15);P('#cdb182',a+4,b+11,w-8,2.5);for(let i=4;i<=w-6;i+=(w-10)/Math.max(1,Math.round((w-10)/13))){P('#6e1f1c',a+i,b+11,2.5,h-15);P('#b0423a',a+i,b+11,1,h-15)}
  P('#4a221a',a+w/2-7,q-15,14,11);[-6,.5].forEach(o=>{P('#e9d9b4',a+w/2+o,q-14,5.5,9);for(let k=1;k<5;k+=1.5)P('#7a4a2b',a+w/2+o+k,q-14,.5,9);P('#7a4a2b',a+w/2+o,q-11,5.5,.5);P('#7a4a2b',a+w/2+o,q-8,5.5,.5)});
  const R=sh(c,-.4),R2=sh(c,.2);P(R,a+1,b-4,w-2,9);for(let i=0;i<5;i++)P(i%2?c:sh(c,-.1),a+1-i*.9,b-3+i*2.6,w-2+i*1.8,3);for(let i=3;i<w-2;i+=3.5)P(R,a+i,b-2,.5,11.5);P(R2,a+2,b-4.5,w-4,1.5);P(sh(c,.45),a+4,b-4.5,w-8,.5);P(R,a,b-6,2.5,3);P(R,a+w-2.5,b-6,2.5,3);
  P(R,a-4.5,b+9,w+9,2);P(R2,a-4.5,b+8,3,1);P(R2,a+w+1.5,b+8,3,1);for(let i=-3;i<w+3;i+=3.5)P(sh(c,.3),a+i,b+9.5,1.5,1.5);P('#2f7a68',a-2,b+11,w+4,1);for(let i=0;i<w;i+=4)P('#e0884a',a+i,b+11,1,1)}
 lit(a+w/2,q-8,22)};
/* 밤에 빛나는 곳 */
let LTS=[];const lit=(a,b,r)=>LTS.push([a,b,r]);
/* ── 바닥 ── */
const tile0=tile;tile=(c,i,j,a,b,f)=>{const n=rnd(i,j,1),m=rnd(i,j,9);
 if(c=='w'){const t=calm?0:f,d=!'w'.includes(M[j+1]?.[i]??'w');P((i+j)%2?'#3f86ae':'#4189b1',a,b,16,16);P('#357aa3',a,b+8,16,.5);for(let k=0;k<3;k++){const s=((t*.11+n+k*29)%22)-3,l=3+(m+k)%4,z=k*5+2+Math.sin(t/30+i+k)*.5;P(k%2?'#6fb4d3':'#5aa3c6',Math.max(a,a+s),b+Math.round(z*2)/2,Math.max(0,Math.min(l,16-s)),.5)}
  if((t/12+n|0)%23<2){P('#e9f8ff',a+m%14,b+n%13,1,1);P('#fff',a+m%14+.5,b+n%13-.5,.5,2)}
  const e=Math.sin(t/26+i)*.8;if(M[j-1]&&!'wbo'.includes(M[j-1][i])){P('#2d6b91',a,b,16,3);P('#e4f4f6',a,b+3+e,16,.5);P('#9fd3e2',a,b+4+e,16,.5)}if(M[j+1]&&!'wbo'.includes(M[j+1][i])){P('#9fd3e2',a,b+13+e,16,1);P('#e4f4f6',a,b+14.5+e*.5,16,1.5)}
  if(i&&!'wbo'.includes(M[j][i-1]))P('#c9e8ee',a,b,1+e*.5,16);if(M[j][i+1]&&!'wbo'.includes(M[j][i+1]))P('#c9e8ee',a+15-e*.5,b,1+e*.5,16);return}
 if(c=='p'){P('#dcc08a',a,b,16,16);for(let k=0;k<6;k++){const u=(n*(k+3)+m*7)%31/2,v=(m*(k+2)+n*5)%31/2;P(k%2?'#c9a970':'#ead3a3',a+u,b+v,k%3?1:2,.5)}if(n%5==0){P('#a98f6a',a+m%12,b+n%12,2,1.5);P('#cdb592',a+m%12,b+n%12,1.5,.5)}return}
 if(c=='k'){P('#c4beb1',a,b,16,16);const s=j%2?0:8;P('#d6d1c6',a,b,16,.5);P('#9d968a',a,b+15.5,16,.5);P('#9d968a',a+s+(s?-.5:0),b,.5,16);P(n%3?'#bdb7a9':'#cbc6ba',a+s+1,b+1,6.5,14);if(n%7==0)P('#a59e91',a+m%11,b+n%12+1,3,.5);return}
 if(c=='m'){P('#b3a592',a,b,16,16);for(let k=0;k<4;k++)P(k%2?'#a29480':'#c3b6a3',a+(n*(k+2))%29/2,b+(m*(k+3))%29/2,k%2?2:1,.5);if(m%6==0){P('#8d8070',a+n%12,b+m%11,2,1);P('#cabfae',a+n%12,b+m%11,1,.5)}return}
 if(c=='x'){P('#9b9486',a,b,16,16);[[0,0,7],[7.5,0,8.5],[0,5.5,4],[4.5,5.5,7],[12,5.5,4],[0,11,8],[8.5,11,7.5]].forEach(([p,q,w],k)=>{const l=(n+k*13)%5;P(['#a8a193','#b2ab9d','#9f9889','#aca598','#978f81'][l],a+p,b+q,w,5);P('#c6c0b3',a+p,b+q,w,.5);P('#756e62',a+p,b+q+4.5,w,.5)});if(n%4==0)P('#6f8a55',a+m%10,b+15,5,1);
  if(!M[j-1]||M[j-1][i]!='x')[1,9].forEach(u=>{P('#6d665a',a+u-.5,b-5.5,6,6);P('#b2ab9d',a+u,b-5,5,5);P('#d0cabd',a+u,b-5,5,1);P('#8a8376',a+u+4,b-4,1,4)});if(M[j+1]&&M[j+1][i]!='x')P('rgba(16,24,44,.22)',a,b+16,16,2.5);return}
 if(c=='b'){P('#6b4426',a,b,16,16);for(let k=0;k<4;k++){P(k%2?'#b07d45':'#bb884e',a,b+k*4,16,3.5);P('#d3a368',a,b+k*4,16,.5);P('#8f6233',a+(n*(k+1))%13,b+k*4+2,3,.5)}P('#5a3618',a,b,1,16);P('#5a3618',a+15,b,1,16);return}
 if('.ht'.includes(c)){const B=C().base(c),dk=sh(B,-.16),lt=sh(B,.16);P(B,a,b,16,16);
  for(let k=0;k<3;k++){const u=(n*(k+2)+k*11)%27/2,v=(m*(k+3)+k*7)%25/2;P(dk,a+u,b+v+1,.5,2);P(lt,a+u+1,b+v+.5,.5,2.5);P(dk,a+u+2,b+v+1.5,.5,1.5)}
  if(n>78){const s=calm?0:Math.sin(f/34+i)*.5,co=[['#fff3b0','#e8a04a'],['#f3c0d4','#d9709a'],['#dfe6ff','#8f9fe0']][m%3];P(dk,a+7,b+8,.5,3);P(co[0],a+6+s,b+6.5,2.5,1);P(co[0],a+6.75+s-.25,b+5.75+.25,1.5,2);P(co[1],a+7+s,b+6.5,.5,1)}
  if(c=='h'&&M[j+1]?.[i]!='h'){P(sh(B,-.35),a,b+13,16,3);P(sh(B,-.22),a,b+12,16,1)}return}
 tile0(c,i,j,a,b,f)};
/* ── 날씨와 시간 ── */
let nl=null;const env=()=>{const e=C().env;return typeof e=='function'?e.call(C()):e||'day'};
const sky=(ox,oy,f,px,py)=>{const e=env(),w=cw,h=ch,t=calm?0:f;
 if(e=='rain'){P('rgba(30,48,84,.24)',0,0,w,h);for(let i=0;i<46;i++){const a=((i*53-t*1.1-ox)%(w+20)+w+20)%(w+20),b=((i*37+t*5.2)%(h+20))-10;P('rgba(206,226,246,.55)',a,b,.5,5);P('rgba(206,226,246,.35)',a-.5,b+5,.5,3)}for(let i=0;i<14;i++){const k=(t/3+i*5|0)%14;if(k<4){const a=((i*61-ox)%w+w)%w,b=((i*43-oy)%h+h)%h;P('rgba(226,240,255,.6)',a-k,b,.5+k*2,.5)}}}
 if(e=='snow'){P('rgba(226,236,255,.16)',0,0,w,h);for(let i=0;i<54;i++){const z=i%3,a=((i*47+Math.sin(t/40+i)*8+t*.12-ox*(.7+z*.15))%(w+10)+w+10)%(w+10)-5,b=((i*31+t*(.35+z*.22)-oy*(.7+z*.15))%(h+10)+h+10)%(h+10)-5;P('#fff',a,b,z?1:1.5,z?1:1.5)}}
 if(e=='dusk'){P('rgba(255,140,70,.17)',0,0,w,h);P('rgba(60,30,90,.12)',0,0,w,h)}
 if(e=='night'){if(!nl||nl.width!=w||nl.height!=h){nl=document.createElement('canvas');nl.width=w;nl.height=h}const c=nl.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.fillStyle='rgba(14,20,60,.5)';c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-out';
  const hole=(a,b,r,k)=>{const q=c.createRadialGradient(a,b,r*.15,a,b,r);q.addColorStop(0,`rgba(0,0,0,${k})`);q.addColorStop(.6,`rgba(0,0,0,${k*.55})`);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(a-r,b-r,r*2,r*2)};hole(px+8,py+4,62,.85);LTS.forEach(([a,b,r])=>hole(a,b,r*1.6+Math.sin(f/11+a)*.8,.95));x.drawImage(nl,0,0);
  LTS.forEach(([a,b,r])=>{const q=x.createRadialGradient(a,b,1,a,b,r);q.addColorStop(0,'rgba(255,196,96,.42)');q.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=q;x.fillRect(a-r,b-r,r*2,r*2)})}
 if(e=='night')for(let i=0;i<6;i++){const a=((i*83+Math.sin(t/60+i)*14-ox)%w+w)%w,b=((i*59+Math.cos(t/50+i)*10-oy)%h+h)%h;if((t/20+i*3|0)%5<3){P('rgba(214,255,140,.3)',a-1,b-1,3,3);P('#e6ffa0',a,b,1,1)}}};
/* 물가에 선 사람은 물에 비친다 */
const mirror=(a,b,g_)=>{x.save();x.beginPath();x.rect(a-4,b+16,24,16);x.clip();x.globalAlpha=.3;x.translate(0,(b+16)*2);x.scale(1,-1);x.translate(Math.sin(fr/16)*.5,0);g_();x.restore()};
/* ── 길가의 시대별 풍경 ── */
const DECO={
 dol(o,a,b,f){hutD(a+(o.sm?-6:0),b+4,o.sm)},
 post(o,a,b){for(let i=0;i<(o.sm?5:8);i++){P('#5a3a22',a+i*5.5,b+4-(i%2),4.5,o.h*T-4);P('#9a6a3c',a+i*5.5+.5,b+4-(i%2),1.5,o.h*T-5);P('#c08a52',a+i*5.5+1,b+2-(i%2),2,2.5)}P('#3a2416',a-1,b+12,o.sm?30:46,1.5);if(!o.sm){P('#5a3a22',a+17,b-20,2,30);P('#5a3a22',a+29,b-20,2,30);P('#8a5b2c',a+13,b-10,22,3);P('#c08a52',a+13,b-10,22,.5);for(let i=0;i<6;i++)P(sh('#8a6230',i%2?.1:0),a+14+i*1.5,b-20-i*1.5,20-i*3,2);P(['#d8402f','#3f6fb0','#e0a53f'][o.n%3],a+31,b-34+((fr>>4)&1)*.5,10,7);P('#5a3a22',a+30,b-34,1,16)}},
 pag(o,a,b){const g=b+o.h*T;P('rgba(16,24,44,.24)',a+2,g-2,30,4);P('#8a8376',a+2,g-6,28,6);P('#c6c0b3',a+2,g-6,28,1);for(let i=0;i<5;i++){const s=i*2,z=g-13-i*8.5;P('#a8a193',a+8+s,z,16-s*2,7);P('#c6c0b3',a+8+s,z,3,7);P('#7a7366',a+21-s,z,3,7);P('#8a8376',a+4+s,z-2,24-s*2,2.5);P('#d0cabd',a+4+s,z-2,24-s*2,.5);P('#8a8376',a+3.5+s,z-2.5,1.5,1);P('#8a8376',a+27-s,z-2.5,1.5,1)}P('#c9a24a',a+15,g-60,2,8);P('#f1d583',a+15,g-58,2,1)},
 temple(o,a,b){o.sm?DECO.pag(o,a,b):house(a,b-6,o.w*T,o.h*T+4,'#46606a')},
 hanok(o,a,b){o.sm?DECO.jar(o,a,b):house(a,b-4,o.w*T,o.h*T+2,o.n%2?'#a97b35':'#3d4a52')},
 jar(o,a,b){[[0,3,8],[9,0,10],[20,4,7]].forEach(([p,q,s])=>{const z=b+o.h*T-s*1.3-q*.4;P('rgba(16,24,44,.24)',a+p,z+s*1.3-1,s+1,2);P('#4a2e22',a+p,z+1,s,s*1.2);P('#7a4c36',a+p+.5,z+1,s*.6,s*1.1);P('#b07a58',a+p+1.5,z+2,1,s*.6);P('#33201a',a+p+1,z,s-2,1.5)})},
 stall(o,a,b){if(o.sm)return DECO.jar(o,a,b);P('rgba(16,24,44,.24)',a+2,b+29,46,4);P('#5a3a22',a+3,b+2,2,28);P('#5a3a22',a+42,b+2,2,28);for(let i=0;i<8;i++){P(i%2?'#f1e4c8':['#b5443a','#3f6f9a','#4f8a58'][o.n%3],a-1+i*6.1,b-6,6.1,10);P('rgba(0,0,0,.15)',a-1+i*6.1,b+2,6.1,2)}P('#8a5b2c',a+4,b+17,40,3);P('#c08a52',a+4,b+17,40,1);P('#6b4426',a+5,b+20,38,8);['#d8402f','#e8b04a','#7fae4a','#d8402f','#c98a5a','#e8b04a'].forEach((c,i)=>{P(c,a+7+i*6,b+13.5,4,4);P('rgba(255,255,255,.5)',a+7.5+i*6,b+14,1,1)});lit(a+24,b+10,18)},
 lamp(o,a,b){P('rgba(16,24,44,.24)',a+5,b+o.h*T-1,9,2);P('#23272d',a+8,b-18,2,o.h*T+17);P('#4a525c',a+8,b-18,.5,o.h*T+17);P('#23272d',a+6.5,b+o.h*T-4,5,3);P('#23272d',a+4,b-27,10,1.5);P('#ffe9a8',a+5,b-25.5,8,7);P('#fff8dc',a+6,b-24.5,3,4);P('#23272d',a+4.5,b-18.5,9,1);lit(a+9,b-20,30)},
 brick(o,a,b){if(o.sm)return DECO.lamp(o,a,b);P('rgba(16,24,44,.24)',a+1,b+30,48,4);P('#6e3328',a,b-12,46,44);for(let j=0;j<11;j++)for(let i=0;i<8;i++)P((i*3+j*5)%7<2?'#a35645':'#94493a',a+i*6-(j%2?3:0)+(i||!(j%2)?0:3),b-12+j*4,i||!(j%2)?5.5:2.5,3.5);P('#d9cdb8',a-2,b-15,50,3);P('#efe6d4',a-2,b-15,50,1);P('#d9cdb8',a,b+28,46,2);P('#3a4038',a+4,b-24,38,9);P('#525a50',a+4,b-24,38,2);[5,33].forEach(u=>{P('#efe6d4',a+u-1,b-7,10,12);P('#5f7f8c',a+u,b-6,8,10);P('#9fc0ca',a+u,b-6,3.5,4.5);P('#efe6d4',a+u+3.5,b-6,1,10);P('#efe6d4',a+u,b-1.5,8,1)});P('#efe6d4',a+17,b+4,12,26);P('#4a2e1c',a+18,b+6,10,24);P('#e0b040',a+26,b+18,1,1.5);lit(a+9,b,16);lit(a+37,b,16)},
 bld(o,a,b,f){if(o.sm)return DECO.lamp(o,a,b);const c=['#7f8fa0','#a9826e','#6f8a7c'][o.n%3];P('rgba(16,24,44,.24)',a+1,b+30,48,4);P(sh(c,-.45),a-1,b-41,48,73);P(c,a,b-40,46,72);P(sh(c,.2),a,b-40,3,72);P(sh(c,-.2),a+41,b-40,5,72);P(sh(c,.35),a,b-40,46,1.5);for(let j=0;j<5;j++)for(let i=0;i<4;i++){const u=a+5+i*10,v=b-34+j*11.5,l=(i*5+j*3+o.n)%3;P(sh(c,-.4),u-.5,v-.5,7.5,8);P(l?'#a9cbd8':'#ffe39a',u,v,6.5,7);P(l?'#dcecf2':'#fff4cf',u,v,3,3);if(!l)lit(u+3,v+3,9)}P('#2c3138',a+17,b+22,12,10);P('#8fb4c0',a+18,b+23,4.5,9);P('#8fb4c0',a+23.5,b+23,4.5,9);P('#c8553a',a+13,b+18,20,3)}};
const hutD=(a,b,sm)=>{const w=sm?28:44;P('rgba(16,24,44,.24)',a+2,b+25,w,4);for(let i=0;i<16;i++){const v=(16-i)*(w/2-3)/16;P(sh('#c08d44',i%3*.08-.1),a+v+1,b-9+i*2.2,w-v*2,2.6)}for(let i=0;i<w/2;i++)P(i%2?'#8a6230':'#e0b96c',a+w/2-i*.8+i%7*2,b-2+i*1.1,.5,3);P('#6b4426',a+w/2-1,b-13,4,5);P('#2a1a10',a+w/2-4,b+12,10,14);P('#7a4a2b',a+w/2-6,b+10,14,2)};

/* 기록 저장: 비공개 저장소 hanguksa-log의 record.json 하나에 이용 시간과 진도를 모은다.
   열쇠(토큰)는 이 파일에 없다. 기기의 브라우저에만 저장된다. */
(()=>{
const REPO='dev-genius/hanguksa-log',API='https://api.github.com/repos/'+REPO,FILE=API+'/contents/record.json',I=GD.in,{g,s}=I;
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const enc=o=>{const b=new TextEncoder().encode(JSON.stringify(o,null,1));let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(t)};
const dec=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0))));
const obj=o=>o&&typeof o=='object'&&!Array.isArray(o);
const eq=(a,b)=>{a??=undefined;b??=undefined;if(a===b)return true;if(!a||!b||typeof a!='object'||typeof b!='object'||Array.isArray(a)!=Array.isArray(b))return false;const k=new Set([...Object.keys(a),...Object.keys(b)]);for(const i of k)if(!eq(a[i],b[i]))return false;return true};
/* 마지막으로 맞춘 값(b)을 기준으로 이 기기의 변화(l)와 저장소의 변화(r)를 합친다. 시간, 횟수, 엽전은 늘어난 만큼 더한다 */
const mrg=(b,l,r,p='')=>{if(eq(l,b))return r;if(eq(r,b))return l;
 if(/^\/prog\/(dolmen-save|eojeon-v1save)$/.test(p))return l??r;
 if(obj(l??r)&&(l==null||obj(l))&&(r==null||obj(r))){const o={};for(const k of new Set([...Object.keys(l||{}),...Object.keys(r||{})])){const v=mrg(obj(b)?b[k]:undefined,l?.[k],r?.[k],p+'/'+k);if(v!=null)o[k]=v}return o}
 if(typeof (l??r)=='number'){if(/^\/(log|prog\/dolmen-coin)\//.test(p))return Math.max(0,Math.round(((r||0)+(l||0)-(b||0))*10)/10);if(p.startsWith('/set'))return r??l;return Math.max(l??r,r??l)}
 if(Array.isArray(l)&&Array.isArray(r)){if(/^\/prog\/dolmen-(srs|spy|vault)\//.test(p))return l[1]>=r[1]?l:r;if([...l,...r].every(v=>typeof v!='object'))return[...new Set([...r,...l])]}
 return l??r};
class Bad extends Error{}
const call=async(tok,url,o={})=>{const r=await fetch(url,{cache:'no-store',...o,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+tok,'X-GitHub-Api-Version':'2022-11-28'}});
 if(r.status==401)throw new Bad('열쇠가 맞지 않거나 기한이 지났다.');if(r.status==403&&o.method)throw new Bad('열쇠에 쓰기 권한이 없다. Contents를 Read and write로 해야 한다.');return r};
const read=async tok=>{const r=await call(tok,FILE);if(r.status==404)return{doc:null};if(!r.ok)throw new Error('응답 '+r.status);const j=await r.json();return{doc:dec(j.content),sha:j.sha}};
const write=async(tok,doc,sha,keepalive)=>{doc.at=new Date().toLocaleString('sv-SE').slice(0,16);const r=await call(tok,FILE,{method:'PUT',keepalive,body:JSON.stringify({message:'기록 '+doc.at,content:enc(doc),...(sha?{sha}:{})})});if(r.status==409||r.status==422)return false;if(r.status==404)throw new Bad('열쇠에 쓰기 권한이 없다. Contents를 Read and write로 해야 한다.');if(!r.ok)throw new Error('응답 '+r.status);return true};
const test=async tok=>{if(!/^[\x21-\x7e]+$/.test(tok))throw new Bad('열쇠 모양이 맞지 않는다.');const r=await call(tok,API);if(!r.ok)throw new Bad('열쇠로 hanguksa-log 저장소를 볼 수 없다. 저장소를 골랐는지 확인하자.');if((await r.json()).private===false)throw new Bad('저장소가 공개되어 있다. 비공개로 바꾼 뒤 연결하자.')};
/* 아빠 화면: 저장소의 기록을 읽고 고친다 */
const edit=async(tok,f)=>{for(let i=0;i<5;i++){const{doc,sha}=await read(tok),d=doc||{};f(d);if(await write(tok,d,sha))return d}throw new Error('저장이 겹쳤다. 다시 해 보자.')};
/* 게임을 하는 기기 */
const mine=()=>{const p={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if((k.startsWith('dolmen-')&&!/^dolmen-(g|dad)-/.test(k)&&k!='dolmen-mute')||k=='eojeon-v1save'||k=='eojeon-v1seen')p[k]=get(k)}
 const o={log:I.log(),prog:p};if(g('set'))o.set=g('set');if(g('ask'))o.ask=g('ask');return JSON.parse(JSON.stringify(o))};
const id=()=>{let d=g('dev');if(!d){d=Math.random().toString(36).slice(2,8);s('dev',d)}return d};
let busy=null,last=0,bad='',played=false,first=true;
const once=async(tok,keep)=>{const{doc,sha}=await read(tok);let base=g('base')||{},L=mine();const R=doc||{},P=g('pend');if(!doc)base={};
 /* 저장은 됐는데 답을 못 받은 경우: 두 번 더하지 않는다 */
 if(P&&R.tx?.[id()]==P.id){base={...P.to,prog:P.from.prog};L.log=mrg(P.from.log,L.log,P.to.log,'/log')||{};s('log',L.log)}
 const M={};for(const k of ['log','prog','set','ask']){const v=mrg(base[k],L[k],R[k],'/'+k);if(v!=null)M[k]=v}
 if(!['log','prog','set','ask'].every(k=>eq(M[k],R[k]))){const n=Math.random().toString(36).slice(2,8);s('pend',{id:n,from:L,to:M});if(!await write(tok,{...R,...M,...(M.ask?{}:{ask:undefined}),tx:{...R.tx,[id()]:n}},sha,keep))return false}
 const N=mine();for(const k of ['log','set','ask'])s(k,mrg(L[k],N[k],M[k],'/'+k)??(k=='log'?{}:null));
 let again=false;if(first&&!played){const v=mrg(L.prog,N.prog,M.prog,'/prog')||{};for(const k in v)if(!eq(v[k],N.prog[k])){set(k,v[k]);again=true}s('base',M)}else s('base',{...M,prog:L.prog});
 s('pend',null);first=false;last=Date.now();bad='';if(again)location.reload();return true};
const sync=keep=>{const tok=g('tok');if(!tok||window.gdOff)return Promise.resolve();return busy||=(async()=>{try{for(let i=0;i<4;i++)if(await once(tok,keep))break}catch(e){bad=e instanceof Bad?e.message:'인터넷에 연결되지 않아 이 기기에 모아 두었다.';last=Date.now()}finally{busy=null;I.recheck()}})()};
const link=async tok=>{tok=tok.trim();await test(tok);await edit(tok,()=>{});s('tok',tok);s('base',null);s('pend',null);first=true;played=false;await sync();if(bad)throw new Bad(bad);location.reload()};
GD.net={get tok(){return g('tok')},state:()=>!g('tok')?'':bad||'기록이 저장되고 있다.',link,sync,read,edit,test,play:()=>played=true,mrg};
if(!window.gdOff){
 /* 아빠 화면의 QR로 들어온 경우 */
 const h=new URLSearchParams(location.hash.slice(1));if(h.get('k')){const k=h.get('k'),p=h.get('p')||'';history.replaceState(null,'',location.pathname);window.gdJoin=1;const go=()=>I.join(k,p);document.readyState=='loading'?addEventListener('DOMContentLoaded',go):go()}
 else sync();
 setInterval(()=>{if(document.hidden||!g('tok'))return;if(I.locked()||(Date.now()-last>180000&&Date.now()-I.act()<90000))sync()},12000);
 document.addEventListener('visibilitychange',()=>document.hidden?sync(true):Date.now()-last>30000&&sync());addEventListener('online',()=>sync())}
})();

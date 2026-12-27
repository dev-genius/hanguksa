/* 2장. 삼국 시대, 살수대첩: 적을 꾀어 끌어들인다 */
{
const SU={hat:'helm',hc:'#a5432a',plume:'#ffd34d'},GO={hat:'helm'},FL=[[6,16],[14,18],[7,21],[11,23],[11,28],[6,31],[13,34]];
const su=(i,x,y,go,d=2)=>({id:'su'+i,x,y,k:'man',c:'#8a2f2a',h_:SU,ghost:1,walk:1,go,d});
const general=()=>g.st==4?[10,36]:g.st>=5?[6,29]:[11,12];
let cross=null;
CH.push({id:1,era:'삼국 시대',name:'살수로 끌어들여라',W:22,H:42,solid:'twrx',sky:'#6f9f5a',env:()=>g.st<3?'day':'dusk',start:{px:10,py:14,d:0,n:0,e:null,seen:[]},
facts:{a_yr:'살수대첩은 612년, 고구려 영양왕 때의 일이다.',a_spy:'을지문덕은 거짓으로 항복하고 수나라 진영에 들어가 사정을 살폈다.',a_food:'수나라 병사들은 무거운 곡식을 몰래 묻어 버려 곧 식량이 모자랐다.',a_split:'우문술은 돌아가자고 했고, 우중문은 쫓아가자고 했다.',a_seven:'고구려군은 하루에 일곱 번 싸워 일곱 번 지는 척하며 적을 끌어들였다.',a_30:'수나라 군대는 평양성 30리 앞까지 들어왔다.',a_poem:'을지문덕은 우중문에게 이제 만족하고 그치라는 시를 보냈다.',a_half:'고구려군은 적이 살수를 절반쯤 건넜을 때 뒤쪽을 쳤다.',a_dam:'강물을 막았다가 터뜨렸다는 이야기는 『삼국사기』 을지문덕전에 없다.',a_2700:'30만 5천 명 가운데 살아서 요동성으로 돌아간 사람은 2,700명이었다.'},
hints:{a_yr:'고구려 병사',a_spy:'을지문덕의 첫 임무',a_food:'수나라 막사 옆 흙',a_split:'수나라 장수들',a_seven:'을지문덕의 작전',a_30:'일곱 번째 깃발',a_poem:'평양성 앞 편지',a_half:'살수의 공격',a_dam:'살수 가의 돌무더기',a_2700:'살수의 공격'},
intro:['612년, 고구려','수나라의 큰 군대가 압록강까지 왔다.','노란 화살표를 따라가 을지문덕 장군에게 말을 걸자.'],
map(R,M){R(0,0,22,1,'t');R(0,0,1,42,'t');R(21,0,1,42,'t');R(1,1,20,7,'s');R(0,9,22,2,'w');R(10,9,2,2,'b');R(10,8,2,1,'p');R(10,11,2,4,'p');
 R(0,24,22,3,'w');R(9,24,5,3,'o');R(0,38,22,2,'x');R(10,38,2,2,'p');R(10,35,2,3,'p');R(0,40,22,2,'k');
 [[2,12],[18,12],[19,14],[2,17],[11,17],[19,20],[2,22],[10,20],[18,28],[2,34],[19,32],[8,33],[18,36],[3,36],[17,18],[7,15]].forEach(([a,b])=>M[b][a]='t')},
base:c=>'#86ad58',blade:'#5f8a3f',
obs(){const [gx,gy]=general(),l=[{id:'gen',x:gx,y:gy,k:'man',c:'#4a5f8a',h_:{hat:'helm',hc:'#c9a24a',beard:'#2a1b17'}},{id:'sol',x:8,y:12,k:'man',c:'#4a7f6a',h_:GO},{id:'sol2',x:8,y:36,k:'man',c:'#4a7f6a',h_:GO},{id:'dam',x:16,y:28,k:'dam'}];
 if(g.st<3)l.push({id:'t1',x:3,y:2,w:2,h:2,k:'tent'},{id:'t2',x:16,y:2,w:2,h:2,k:'tent'},{id:'dirt',x:6,y:4,k:'dirt'},{id:'boss',x:9,y:3,k:'man',c:'#8a2f2a',h_:SU,d:1},{id:'boss',x:11,y:3,k:'man',c:'#b5662a',h_:SU,d:3},{id:'thin',x:14,y:5,k:'man',c:'#8a2f2a',h_:SU},{id:'pot',x:15,y:5,k:'potE'});
 if(g.st==3){FL.forEach(([a,b],i)=>i>=g.n&&l.push({id:'f'+i,x:a,y:b,k:'flag',walk:1}));if(g.e)for(let i=0;i<9;i++)l.push(su(i,g.e.x+(i%3-1)*1.05,g.e.y-(i/3|0)*1.1,g.e.go))}
 if(g.st==4)for(let i=0;i<9;i++)l.push(su(i,9.4+(i%3)*1.1,29+(i/3|0)*1.1,0));
 if(cross)for(let i=0;i<18;i++){const y=34-cross.p*20+(i/3|0)*1.15;if(y<35)l.push(su(i,10+(i%3)*1.15,y,!cross.hit,0))}
 return l},
goal:()=>['을지문덕 장군에게 가자','수나라 진영에서 약점을 찾자','장군에게 돌아가 작전을 정하자',`지는 척 달아나기 ${g.n}/7`,'평양성 앞 장군에게 가자',cross?'절반쯤 건널 때 공격!':'살수의 장군에게 가자','살수대첩 완료'][g.st],
target:o=>[['gen'],['dirt','boss','thin'],['gen'],['f'+g.n],['gen'],['gen'],[]][g.st].includes(o.id)&&!(g.st==1&&g.seen.includes(o.id)),
use(o){const id=o.id,me='을지문덕';
 if(id=='gen'){
  if(g.st==0)ask(me,'적의 수가 엄청나다. 먼저 무엇을 해야겠느냐?',[['항복하는 척하고 적진을 살핀다',()=>{say(me,'나도 같은 생각이다. 나와 함께 다리를 건너자.');fact('a_spy');then(()=>g.st=1)}],['당장 성문을 열고 싸운다',()=>say(me,'적은 수십만이다. 약점도 모르고 덤빌 수는 없다.')],['성안에 숨어 기다린다',()=>say(me,'기다리기만 하면 적이 무엇이 부족한지 알 수 없다.')]]);
  else if(g.st==1)say(me,'다리 건너 수나라 진영을 살펴보거라. 흙더미, 병사, 장수들을 보면 된다.');
  else if(g.st==2)ask(me,'적의 가장 큰 약점은 무엇이더냐?',[['먹을 것이 모자랍니다',()=>{say(me,'옳다. 그렇다면 오래, 멀리 걷게 할수록 우리가 유리하다.');
    ask(me,'그럼 어떻게 싸우겠느냐?',[['지는 척하며 멀리 끌어들인다',()=>{fact('a_seven');say(me,'깃발 일곱 개를 차례로 지나며 달아나거라.','적이 따라올 만큼만 앞서가야 한다. 깃발마다 한 번 싸우고 물러나는 것이다.');then(()=>{g.st=3;g.n=0;g.e={x:10,y:7,go:1}})}],['강가에서 끝까지 버틴다',()=>say(me,'적이 지치기 전에 우리가 먼저 무너진다. 다시 생각해 보자.')]])}],['활과 칼이 낡았습니다',()=>say(me,'그런 기색은 없었다. 흙더미에 묻힌 것이 무엇이었느냐?')],['병사의 수가 적습니다',()=>say(me,'수십만 대군이다. 병사들의 얼굴을 떠올려 보아라.')]]);
  else if(g.st==4)ask(me,'적이 코앞까지 왔다. 우중문에게 무엇을 보낼까?',[['공이 높으니 그만 돌아가라는 시',()=>{fact('a_poem');say(me,'항복하겠다는 말도 거짓으로 전하겠다. 적은 돌아갈 핑계가 필요하다.','살수에서 기다리자. 나는 먼저 가 있겠다.');then(()=>g.st=5)}],['겁쟁이라고 놀리는 편지',()=>say(me,'화가 나면 오히려 남아서 싸우려 들 것이다.')],['진짜 항복 문서',()=>say(me,'다 이겨 가는 싸움이다. 적은 지쳐 있다.')]]);
  else if(g.st==5&&!cross){say(me,'적이 물러난다! 강을 건너는 순간을 노려야 한다.','때가 되면 둥근 단추를 눌러 공격을 명하라.');then(()=>{cross={p:0}})}
  else if(g.st==6){say(me,'네 덕분에 고구려를 지켰다.');later(finish)}}
 else if(id=='dirt'){say('흙더미','막사 옆 흙을 파 보니 쌀과 조가 잔뜩 묻혀 있다!');fact('a_food');look(id)}
 else if(id=='boss'){say('우문술','식량이 다 떨어졌소. 돌아가야 하오.');say('우중문','십만 군사로 작은 적도 못 이기고 무슨 낯으로 황제를 뵙겠소!');fact('a_split');look(id)}
 else if(id=='thin'){say('수나라 병사','배가 고파서 한 걸음도 못 걷겠어…');look(id)}
 else if(id=='pot')say('빈 솥','바닥까지 깨끗이 비어 있다.');
 else if(id=='sol'){say('고구려 병사','영양왕께서 다스리신 지 스물세 해. 이렇게 큰 전쟁은 처음이야.');fact('a_yr')}
 else if(id=='sol2')say('성문 병사',g.st<4?'평양성은 우리가 지킨다!':'저 멀리 적의 깃발이 보여. 다들 지쳐 보이는데?');
 else if(id=='dam')ask('돌무더기','이 돌로 강물을 막았다가 한꺼번에 터뜨리면 어떨까?',[['그렇게 이겼을 것 같다',()=>{fact('a_dam');say('고구려 병사','우리는 강을 건너는 적의 뒤를 칠 거야. 때를 맞추는 게 중요해.')}],['돌을 내려놓는다']]);
 else if(id[0]=='f')say('깃발','적을 여기까지 끌어들이자.')},
tick(dt){
 if(g.st==3&&g.e){const e=g.e,dx=g.px-e.x,dy=g.py-e.y,d=Math.hypot(dx,dy);
  if(d<1.3){say('수나라 병사','잡았다! 어, 어디로 빠져나갔지?');then(()=>{const p=FL[Math.max(0,g.n-1)];g.px=g.n?p[0]:10;g.py=g.n?p[1]:14;g.e.y=Math.max(6,g.py-6);g.e.x=10;mv=null;path=[]});run();return}
  const far=d>=8;if(far!==!!e.far){e.far=far;$('goal').textContent=far?'너무 멀다! 적을 기다리자':C().goal()}e.go=1;{const v=(far?.05:.034)*dt;e.x+=dx/d*v;e.y+=dy/d*v}
  const f=FL[g.n];if(!mv&&g.px==f[0]&&g.py==f[1]){if(d>=8.5)return;g.n++;blip(600,.1);blip(300,.1,.1);e.y=Math.max(6,Math.min(e.y,g.py-3)-1.5);save();if(g.n==7){path=[];say('나','일곱 번 졌다. 적은 살수를 건너 평양성 앞까지 들어왔다.');fact('a_30');then(()=>{g.st=4;g.e=null});run()}}}
 if(cross&&!cross.hit){cross.p+=dt/420;if(cross.p>1.05){cross=null;say('을지문덕','다 건너가 버렸다! 뒤늦게 쫓기는 어렵다.','적이 다시 온다고 생각하고 한 번 더 해 보자.');run()}}},
act(){if(!cross||talk)return false;const p=cross.p;if(p<.42){cross=null;say('을지문덕','너무 빨랐다! 강을 건너기 전이라 적이 돌아서서 맞섰다.','절반쯤 물에 들어갔을 때를 노리자.');run()}
  else if(p>.78){cross=null;say('을지문덕','너무 늦었다. 거의 다 건너가 버렸다.','절반쯤 건넜을 때를 노리자.');run()}
  else{cross.hit=1;play({k:'hit',t:0,n:110});q=[];say('을지문덕','지금이다! 적이 두 쪽으로 갈라졌다!');fact('a_half');fact('a_2700');then(()=>{cross=null;g.st=6});later(finish)}return true},
label:()=>cross?'공격!':g.st==3?'달리기':null,lock:()=>!!cross,
focus(){if(cross)return[11*T,25*T]},
hide:()=>false,
draw(o,a,b,f){const k=o.k;if(k=='flag')flagD(a,b,f,o.id=='f'+g.n?'#ffd34d':'#7f8d96');else if(k=='dirt'){P('#6b4426',a+1,b+6,14,9);P('#8a5f38',a+3,b+4,10,6);P('#f0cf5c',a+5,b+7,3,2);P('#f0cf5c',a+9,b+9,3,2)}else if(k=='potE'){P('#3c464c',a+2,b+5,12,8);P('#20282c',a+3,b+5,10,3)}else if(k=='dam'){P('#8d8378',a,b+8,7,7);P('#a89e92',a+6,b+6,8,9);P('#6d645b',a+3,b+3,7,6);P('#c9c4b8',a+7,b+7,4,2)}},
anim(A,p,ox,oy,f){for(let i=0;i<14;i++){const s=i%2,a=(s?3+p*7:19-p*7)*T+(i*23%40)-ox,b=(23+i*.55)*T-oy;man(HF(a),HF(b),s?1:3,2+(f>>2&3),'#4a7f6a',GO);if((f>>2)%3==0)P('#fff',a+(s?14:0)|0,b+4|0,3,3)}},
end:'지는 척 끌어들이고, 강을 절반 건넌 순간을 노려 이겼다.',
exam:{p:['살수 대첩은 수나라, 안시성 싸움은 당나라와 싸웠다.','장수왕이 평양으로 옮기자 백제와 신라가 손을 잡았다.','고구려 부흥은 검모잠과 안승, 백제 부흥은 흑치상지와 도침, 복신이다.'],
ev:'살수 대첩,안시성 싸움,연개소문의 정변,평양 천도,한성 함락,나당 동맹,제가 회의,검모잠',
note:'살수대첩은 "그 앞뒤에 무슨 일이 있었나"로 자주 나온다. 69회 심화에서는 을지문덕의 시와 안시성 싸움 사이에 일어난 일을 물었고, 71·73·75회에도 살수대첩이 보기로 나왔다.',order:[['을지문덕이 살수에서 크게 이겼다','612년'],['연개소문이 정변을 일으켰다','642년'],['안시성 사람들이 당나라 군대를 막아냈다','645년'],['고구려가 멸망했다','668년']]},
src:[['삼국사기 권44 을지문덕','https://ko.wikisource.org/wiki/%EB%B2%88%EC%97%AD:%EC%82%BC%EA%B5%AD%EC%82%AC%EA%B8%B0/%EA%B6%8C44'],['한국민족문화대백과사전 살수대첩','https://encykorea.aks.ac.kr/Article/E0026415']],
icon(){P('#4f93b8',0,40,72,18);P('#86c3d9',8,46,12,2);P('#86c3d9',40,52,14,2);man(12,20,1,0,'#4a5f8a',{hat:'helm',hc:'#c9a24a',beard:'#2a1b17'});man(34,24,1,1,'#8a2f2a',SU);man(50,20,1,0,'#8a2f2a',SU)}});
const look=id=>{then(()=>{if(g.st==1){if(!g.seen.includes(id))g.seen.push(id);if(g.seen.length==3)g.st=2}})};
}

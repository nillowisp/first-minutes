'use strict';
// where everybody stands. each of these is a whole arrangement of all 1,797, and nobody's ever left out of one
const R0=stand;
const lineEm=(i,j,len,r)=>len*r/TW[i*3+j];
// ---- the disc: three answers, three points, one circle. q=1 is how far apart I put the three questions
function disc(q=1,S=stand(),write=0){for(let i=0;i<N;i++){const p=T[i][3].map((v,j)=>place(j,v,q)),[x,y,r]=through(...p),an=p.map(v=>Math.atan2(v[1]-y,v[0]-x)),o=i*SZ,fade=r>1.05?Math.pow(1.05/r,2.6):1,lift=1+(1-q)*1.1;S[o]=x;S[o+1]=y;S[o+2]=r;for(let j=0;j<3;j++){const len=mod(an[(j+1)%3]-an[j],TAU),e=EMP(i*3+j),em=e?.005:lineEm(i,j,len,r);if(write)line(S,i,j,an[j],len,em*.4,e?0:.0864*Math.pow(.0052/em,.72)*(q<1?fade*lift:1),0,e?0:1);else line(S,i,j,an[j],len,Math.min(em*.4,.0021),e?0:.0864*(.45+1.1*rnd(i*11+5))*Math.pow(.0052/Math.min(em,.0052),.72)*(q<1?fade*lift:1),0,0);}}return S;}// write: close up, you can read them. from far off everybody gets the same pen, or whoever said least looks loudest
// ---- the same circles, written out. everybody's in the same size of handwriting, each answer starts where it always did, and it goes on till it gets to the next one, and stops.
const INK={few:[.046,.33],disc:[.046,.031],hole:[.027,.025]},PRESS=(i,k)=>k?.40+3.4*Math.pow(rnd(i*11+5),6):.85+.3*rnd(i*11+5);// most people press lightly and a few press hard, or it all goes to felt
function written(em,ink,k=1){const S=disc();for(let i=0;i<N;i++){const o=i*SZ,r=S[o+2];for(let j=0;j<3;j++){const p=o+RS+j*LS;if(EMP(i*3+j))continue;const arc=S[p+1],len=em*TW[i*3+j]/r;S[p+1]=Math.max(len,.0001);S[p+2]=.0021;/* nobody sees this one till they set off for somewhere else. fat, and they go through a black ball on the way */S[p+3]=ink*PRESS(i,k);S[p+5]=1;S[p+6]=Math.min(1,arc/len);}}return S;}
// ---- only one of them's been written
const ONE=KEYS.indexOf('gpt-6.2-sol-034');
// the whole ring is what they said to the first question and nothing else, so you can read it. the song goes along the top, and the reason goes all the way round. before anybody's asked them, there's nobody there
function alone(asked){const S=disc(1,stand(),1),o=ONE*SZ,r=S[o+2],song=CF[CS[ONE*3]+T[ONE][2][0].indexOf('.')+1],len=TAU-.13;for(let i=0;i<N;i++)for(let j=0;j<3;j++)S[i*SZ+RS+j*LS+3]=0;
 line(S,ONE,0,-Math.PI/2-len*song/2,len,lineEm(ONE,0,len,r)*.4,asked?.34:0,0,1);return S;}
// ---- one from every model. forty-three of them, and you can see each one
const FEW=[];{const seen=new Set([T[ONE][0]]);FEW.push(ONE);for(let i=0;i<N;i++)if(!seen.has(T[i][0])&&!EMP(i*3+2)&&TW[i*3]>60){seen.add(T[i][0]);FEW.push(i);}
 for(const[at,lab]of[[1,0],[2,2]]){const k=FEW.findIndex((i,k)=>k>=at&&T[i][4]===lab&&M[i][0]>=0&&T[i][2][0].indexOf(SONGS[M[i][0]][0])>=0&&T[i][2][0].indexOf(SONGS[M[i][0]][0])<40);if(k<0)continue;FEW.splice(at,0,...FEW.splice(k,1));}}// the second one to answer's a Claude and the third's a Gemini, so you see all three colours arrive, and they both say the song straight away
const COMES=new Float32Array(N);{const L=[];for(let i=0;i<N;i++)if(!FEW.includes(i))L.push(i);L.sort((a,b)=>rnd(a*13+5)-rnd(b*13+5));L.forEach((i,k)=>COMES[i]=Math.log((k+44)/43)/Math.log(N/43));FEW.forEach((i,k)=>COMES[i]=-k);}
// the first one's the same ring you've just been reading. it only steps back, and it stays like that in the crowd, or its words would have to wind backwards to fit
const theFirst=(S,ink)=>{S.set(alone(1).subarray(ONE*SZ,(ONE+1)*SZ),ONE*SZ);if(ink)S[ONE*SZ+RS+3]=ink;return S;},everybody=()=>theFirst(written(...INK.disc),INK.disc[1]);
function few(){const S=written(...INK.disc),F=written(...INK.few,0);for(const i of FEW)S.set(F.subarray(i*SZ,(i+1)*SZ),i*SZ);return theFirst(S);}
// ---- three pens and no more. handwriting, when you can read it. a line, when it's one person. and a groove, when it's a record: this one, for all of them, any size
const PEN={fill:1,st:.84,vary:.17};
// ---- grooves. a list of people lie down inside each other, and everybody gets the same amount of record
function groove(S,L,cx,cy,R,o={}){const n=L.length,r0=R*HOLE;L.forEach((i,k)=>{const r=n===1?R*.86:Math.sqrt(R*R-(k+.5)/n*(R*R-r0*r0)),d=n===1?R*.3:(R*R-r0*r0)/(2*r*n),wd=d*PEN.fill,p=i*SZ,t=o.turn??(rnd(i)*TAU);S[p]=cx;S[p+1]=cy;S[p+2]=r;let tot=0;for(let j=0;j<3;j++)tot+=EMP(i*3+j)?0:TW[i*3+j];const open=EMP(i*3+2),full=open?TAU*.70:TAU;let a=t;
  for(let j=0;j<3;j++){const e=EMP(i*3+j),len=e?.0001:full*TW[i*3+j]/tot,k_=PEN.st*(1-PEN.vary+2*PEN.vary*rnd(i*7+3));line(S,i,j,a,len,wd,e?0:k_,o.hot?o.hot(i):0,0);a+=len;}});}
// ---- by song. every song's a record
const SONGOF=M.map(m=>m[0]),ERR=M.map(m=>m[3]),SIS=M.map(m=>m[4]),NEVER=M.map(m=>m[1]);
const bySong=SONGS.map(()=>[]),LOOSE=[];for(let i=0;i<N;i++)(SONGOF[i]<0?LOOSE:bySong[SONGOF[i]]).push(i);for(const L of bySong)L.sort((a,b)=>LABS[a]-LABS[b]||T[a][0].localeCompare(T[b][0])||a-b);
function records(){const S=stand();SONGS.forEach((s,k)=>groove(S,bySong[k],s[3],s[4],s[5]));LOOSE.forEach((i,k)=>{const a=k/LOOSE.length*TAU-.4;groove(S,[i],Math.cos(a)*1.075,Math.sin(a)*1.075,.016,{st:.5});});return S;}
// only the ones who picked something nobody else did
const ODDS=[];SONGS.forEach((s,k)=>{if(s[2]===1)ODDS.push([k,bySong[k][0]]);});{const at=t=>ODDS.findIndex(o=>SONGS[o[0]][0]===t),first=ODDS.splice(at('One'),1)[0],last=ODDS.splice(at('Daisy Bell'),1)[0];ODDS.unshift(first);ODDS.push(last);}
// ---- the crate. one record at the front, and you tip it forward and there's another one behind it. u is how far through you've flicked
const flick=u=>{const f=u*(ODDS.length-1),k=Math.min(ODDS.length-1,Math.floor(f));return k+ss(.30,.86,f-k);},FRONT=[-.07,.07,.83],SAME=.037;let CRATE=null;const ONCE=new Float32Array(N).fill(1);// everybody's written the same size, and whoever's got more to say than that goes round once and stops
function crate(u){if(!CRATE){CRATE=records();for(let i=0;i<N;i++)for(let j=0;j<3;j++)CRATE[i*SZ+RS+j*LS+3]*=0;}const S=CRATE,f=flick(u),[X,Y,R]=FRONT;ODDS.forEach(([,i],n)=>{const d=n-f,e=Math.max(0,-d),b=Math.min(9,Math.max(0,d)),o=i*SZ,r=d<0?R*(1+e*.5):R*(1-.012*b),lap=TAU-.05,em=Math.max((narrow?.078:SAME)*r/R,lap*r/TW[i*3]),len=em*TW[i*3]/r;ONCE[i]=Math.min(1,lap/len);S[o]=X+b*.026-e*.18;S[o+1]=Y-b*.030+e*.62;S[o+2]=r;
  line(S,i,0,-Math.PI+.025-e*.35+b*.05,len,em*.42,d<0?.95*(1-ss(0,.8,e)):d>9?0:.95*Math.exp(-b*.62),0,1);for(const j of[1,2])line(S,i,j,0,.0001,.0001,0,0,0);});return S;}
function singles(){const S=records();for(let i=0;i<N;i++){const one=SONGOF[i]>=0&&SONGS[SONGOF[i]][2]===1;for(let j=0;j<3;j++){const o=i*SZ+RS+j*LS;if(one){S[o+4]=1;S[o+3]*=1.25;}else S[o+3]*=.13;}}return S;}
function plainWork(){const S=work(0);for(let i=0;i<N;i++)for(let j=0;j<3;j++)S[i*SZ+RS+j*LS+4]=0;return S;}
// ---- all of them on one record, in alphabetical order of what they said when we asked how they knew it
const plain=t=>t.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z' ]/g,'').replace(/\s+/g,' ').trim();
const SAID=T.map((t,i)=>[plain(t[2][1]),i]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]).map(x=>x[1]),RANK=new Int32Array(N);SAID.forEach((i,k)=>RANK[i]=k);
const HR1=1,HR0=.34,HD=(HR1-HR0)/N,HEM=HD*.92,hr=k=>HR1-(k+.5)*HD,HA=-Math.PI/2;
function heard(near){const S=stand();SAID.forEach((i,k)=>{const r=hr(k),o=i*SZ,len=Math.min(HEM*TW[i*3+1]/r,5);S[o]=0;S[o+1]=0;S[o+2]=r;const rest=TAU-len-.004,w0=TW[i*3],w2=EMP(i*3+2)?0:TW[i*3+2],l2=rest*w2/(w0+w2||1),l0=EMP(i*3+2)?rest*.72:rest-l2,g=PEN.st*(1-PEN.vary+2*PEN.vary*rnd(i*7+3));
  line(S,i,1,HA,len,HD*PEN.fill,near?.36:2.3*g,0,1);line(S,i,2,HA+len+.002,Math.max(l2,.0001),HD*PEN.fill,near||!w2?0:g,0,0);line(S,i,0,HA+TAU-.002-l0,l0,HD*PEN.fill,near?0:g,0,0);});return S;}
// ---- the 24 who said sister. they're the rim of a record, and every "sister" is under the last one. in order of what comes just before it
const HS=.002,SAT=new Map(),SISORD=[];for(let i=0;i<N;i++)if(SIS[i]){const s=T[i][2][2],k=[...s.slice(0,s.search(/sister/i))].length,q=CS[i*3+2]+k;SAT.set(i,CF[q]);for(let c=0;c<6;c++)CG[q+c]=(CG[q+c]|1<<23)>>>0;SISORD.push([plain(s.slice(0,s.search(/sister/i))).split(' ').reverse().join(' '),i]);}
SISORD.sort((a,b)=>a[0]<b[0]?-1:1);SISORD.forEach((x,k)=>SISORD[k]=x[1]);const NSIS=SISORD.length,OTHERS=[...SAID].filter(i=>!SIS[i]);
function sisters(near){const S=stand();groove(S,OTHERS,0,0,1-NSIS*HS-.022,{st:.85});SISORD.forEach((i,k)=>{const r=1-(k+.5)*HS,o=i*SZ,len=HS*.90*TW[i*3+2]/r,a=HA-SAT.get(i)*len,rest=(TAU-len-.004)/2;S[o]=0;S[o+1]=0;S[o+2]=r;line(S,i,2,a,len,HS*PEN.fill,near?.40:PEN.st,near?0:1,1);for(const j of[0,1])line(S,i,j,a+len+.002+j*rest,rest,HS*PEN.fill,near?0:PEN.st,near?0:1,0);});return S;}
// ---- everybody on one record, same amount of record each, and whoever had a spreadsheet is the rim. so the rim's as wide as it ought to be
const SHEET=T.map((t,i)=>ERR[i]===1&&/spreadsheet/i.test(t[2][2])),NSHEET=SHEET.filter(Boolean).length;
function sheets(){const S=stand(),k=i=>SHEET[i]?(SIS[i]?0:1):2,L=[...SAID].sort((a,b)=>k(a)-k(b));groove(S,L,0,0,1,{hot:i=>SHEET[i]?1:0,st:1.1});return S;}
// ---- who told them. every word for a person, in what they said when we asked how they knew the song
const FOLK=/\b(people|humans?|listeners?|musicians?|someone|somebody|everyone|persons?|critics?|reviewers?|writers?|fans?|musicologists?|scholars?|strangers?|audiences?|composers?|performers?|authors?|historians?)\b/gi;let NFOLK=0;
for(let i=0;i<N;i++){const s=T[i][2][1];let any=0;for(const m of s.matchAll(FOLK)){any=1;const q=CS[i*3+1]+[...s.slice(0,m.index)].length;for(let c=0;c<m[0].length;c++)CG[q+c]=(CG[q+c]|1<<24)>>>0;}NFOLK+=any;}
const rankOf=s=>{const p=plain(s);for(let k=0;k<N;k++)if(plain(T[SAID[k]][2][1]).startsWith(p))return k;return 0;};
// ---- by model, oldest first. red is somebody who said they'd be at work
const MODELS=Object.keys(BORN).map(m=>({m,lab:m.startsWith('GPT')?1:m.startsWith('Gemini')?2:0,d:BORN[m],L:[]}));const MI=new Map(MODELS.map((m,k)=>[m.m,m]));for(let i=0;i<N;i++)MI.get(T[i][0]).L.push(i);
for(const m of MODELS){m.asked=m.L.filter(i=>ERR[i]>=0).length;m.err=m.L.filter(i=>ERR[i]===1).length;m.L.sort((a,b)=>ERR[b]-ERR[a]||a-b);}
let GRID={};
function grid(cols,tall=1.3){const c=2/cols,rows=[];let y=0;for(const lab of[0,1,2]){const Q=MODELS.filter(m=>m.lab===lab).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);Q.forEach((m,k)=>{m.cx=-1+c*(k%cols+.5);m.cy=y+Math.floor(k/cols)*c*tall;m.R=c*.40;});y+=Math.ceil(Q.length/cols)*c*tall+c*.30;}const h=y-c*.30-c*tall;for(const m of MODELS)m.cy-=h/2+c*(tall-1)*.5;GRID={cols,c,h:h+c*tall};return GRID;}
function work(only){const S=stand();for(const m of MODELS)groove(S,m.L,m.cx,m.cy,m.R,{hot:i=>only?SIS[i]:ERR[i]===1?1:0,st:1.25});if(only)for(let i=0;i<N;i++)if(!SIS[i])for(let j=0;j<3;j++)S[i*SZ+RS+j*LS+3]*=.16;else for(let j=0;j<3;j++){S[i*SZ+RS+j*LS+2]*=1.5;S[i*SZ+RS+j*LS+3]=2;}return S;}
// ---- the same records again, and whoever said it goes red, on the outside
const SAIDSO={here:i=>WHERE[i]&1,server:i=>WHERE[i]&2,dunno:i=>WHERE[i]&4};for(const m of MODELS)for(const w in SAIDSO)m[w]=m.L.filter(SAIDSO[w]).length;
function saidso(w){const S=stand(),f=SAIDSO[w];for(const m of MODELS)groove(S,[...m.L].sort((a,b)=>!!f(b)-!!f(a)||a-b),m.cx,m.cy,m.R,{hot:i=>f(i)?1:0,st:1.25});return S;}
// ---- getting from one to the other. they roll
function between(A,B,p,C,sp=.5){for(let i=0;i<N;i++){const o=i*SZ,h=rnd(i*3+1),t0=cl(p*(1+sp)-sp*h),t=t0*t0*t0*(t0*(t0*6-15)+10);if(t<=0){for(let k=0;k<SZ;k++)C[o+k]=A[o+k];continue;}if(t>=1){for(let k=0;k<SZ;k++)C[o+k]=B[o+k];continue;}
  const dx=B[o]-A[o],dy=B[o+1]-A[o+1],ds=Math.hypot(dx,dy),bow=Math.sin(Math.PI*t)*(rnd(i*5+2)-.5)*.22;C[o]=A[o]+dx*t-dy*bow;C[o+1]=A[o+1]+dy*t+dx*bow;const r=Math.exp(mix(Math.log(A[o+2]),Math.log(B[o+2]),t));C[o+2]=r;
  const a=A[o+RS],b=B[o+RS],roll=Math.sign(dx||1)*Math.min(1,Math.round(ds/(TAU*Math.sqrt(A[o+2]*B[o+2]))+.2)),base=a+t*(wrap(b-a)+roll*TAU);
  for(let j=0;j<3;j++){const q=o+RS+j*LS;C[q]=j?base+mix(mod(A[q]-a,TAU),mod(B[q]-b,TAU),t):base;C[q+1]=mix(A[q+1],B[q+1],t);C[q+6]=Math.min(1,mix(A[q+1]*A[q+6],B[q+1]*B[q+6],t)/(C[q+1]||1));C[q+2]=Math.exp(mix(Math.log(A[q+2]),Math.log(B[q+2]),t));C[q+3]=mix(A[q+3],B[q+3],t);C[q+4]=mix(A[q+4],B[q+4],t);C[q+5]=mix(A[q+5],B[q+5],t);}}return C;}

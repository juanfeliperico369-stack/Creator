// Lo que construyes tú con tus manos: puentes, murallas, santuarios, estatuas y faros.
// Una obra no significa nada por sí sola. Cada reino que la ve decide qué es, y esa idea cambia con las generaciones.
import{az,lim,palabra}from'./azar.js';
import{AN,AL,ix,cy,dist,agua,cuento,O}from'./mundo.js';
export const OBRAS={puente:O.PUENTE,muralla:O.MURALLA,santuario:O.SANTUARIO,estatua:O.ESTATUA,faro:O.FARO};
// 0 la adoran · 1 la temen · 2 la usan · 3 la estudian · 4 la quieren tumbar
export const TOPE_OBRAS=120,PLAZO=24,VISTA=11;
const LARGO=26,fx=(w,k,x,y,r=3)=>(w.fx=w.fx||[]).push({k,x,y,r});
export const obrasDe=w=>w.obr||(w.obr=[]);
const pone=(w,o,i,q)=>{o.c.push([i,w.ob[i]===O.RIO?O.RIO:0]);w.ob[i]=q;w.veg[i]=Math.min(w.veg[i],30);w.fue[i]=0};
const mojada=(w,i)=>agua(w,i)||w.ob[i]===O.RIO;
const seca=(w,i)=>!agua(w,i)&&w.ob[i]<24&&w.ob[i]!==O.LAVA&&w.ob[i]!==O.RIO&&w.tin[i]<90;
const nueva=(w,k,x,y)=>{const l=obrasDe(w);if(l.length>=TOPE_OBRAS)return null;const o={id:w.sig++,k,x,y,a:w.anio,n:'',c:[],ve:{}};l.push(o);return o};
// El puente busca solo las dos orillas más cercanas.
function tender(w,x,y){let m=null;for(const[a,b]of[[1,0],[0,1]]){const l=[];let bien=1;for(const s of[1,-1]){let t=s>0?0:1;for(;;t++){const Y=y+b*t*s;if(l.length>LARGO||Y<2||Y>AL-3){bien=0;break}const i=ix(x+a*t*s,Y);if(!mojada(w,i))break;if(w.ob[i]>=24){bien=0;break}l.push(i)}if(!bien)break}if(bien&&l.length&&(!m||l.length<m.l.length))m={l,v:b}}return m}
// Devuelve cuántas casillas construyó; 0 si no se pudo. «nueva» dice si empezó una obra o siguió la de al lado.
export function poner(w,k,x,y,arrastra){const q=OBRAS[k];x=((x%AN)+AN)%AN;y=cy(y);
  if(k==='puente'){if(w.ob[ix(x,y)]>=O.PUENTE)return 0;let m=null;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const Y=cy(y+b);if(mojada(w,ix(x+a,Y))&&(m=tender(w,x+a,Y)))break}if(!m)return 0;const o=nueva(w,k,x,y);if(!o)return 0;for(const i of m.l)pone(w,o,i,m.v?O.PUENTEV:q);o.nueva=1;return m.l.length}
  if(k==='muralla'){const v=!arrastra&&w.vil.find(v=>dist(x,y,v.x,v.y)<=Math.max(2.5,(v.rad||2)*.8));
    if(v){const R=Math.max(5,Math.ceil(v.rad||2)+1),l=[];for(let b=-R-1;b<=R+1;b++)for(let a=-R-1;a<=R+1;a++){const d=Math.hypot(a,b);if(d<R-.5||d>=R+.5||!a||!b)continue;const Y=v.y+b;if(Y<2||Y>AL-3)continue;const i=ix(v.x+a,Y);if(seca(w,i))l.push(i)}
      if(!l.length)return 0;const o=nueva(w,k,v.x,v.y);if(!o)return 0;for(const i of l)pone(w,o,i,q);o.nueva=1;return l.length}
    const i=ix(x,y);if(!seca(w,i))return 0;let o=null;for(const p of obrasDe(w))if(p.k===k&&p.c.length<90&&p.c.some(([j])=>dist(x,y,j%AN,j>>8)<1.6)){o=p;break}
    if(!o){o=nueva(w,k,x,y);if(!o)return 0;o.nueva=1}pone(w,o,i,q);return 1}
  let p=null,d0=4;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const Y=y+b,d=Math.hypot(a,b);if(Y<2||Y>AL-3||d>=d0)continue;if(seca(w,ix(x+a,Y))){d0=d;p=[ix(x+a,Y)]}}
  if(!p)return 0;const o=nueva(w,k,p[0]%AN,p[0]>>8);if(!o)return 0;pone(w,o,p[0],q);o.nueva=1;return 1}
export const obraEn=(w,i)=>w.ob[i]>=O.PUENTE?(w.obr||[]).find(o=>o.c.some(c=>c[0]===i)):null;
const suya=(w,o,i)=>w.ob[i]===OBRAS[o.k]||o.k==='puente'&&w.ob[i]===O.PUENTEV;
export function quitar(w,o,ruina){for(const[i,q]of o.c)if(suya(w,o,i))w.ob[i]=q||(ruina&&!agua(w,i)?O.RUINA:0);w.obr=obrasDe(w).filter(p=>p!==o)}
// a qué distancia queda un pueblo de la obra
const lejos=(o,v)=>{if(o.c.length<4)return dist(o.x,o.y,v.x,v.y);let m=99;for(let k=0;k<o.c.length;k+=2){const i=o.c[k][0],d=dist(i%AN,i>>8,v.x,v.y);if(d<m)m=d}return m};
const GUSTO={puente:[0,.15,.5,.25,.05],muralla:[-.1,.3,.35,.1,.25],santuario:[.35,.2,0,.15,.05],estatua:[.2,.2,.1,.2,.2],faro:[.05,.15,.3,.4,.05]};
export function leer(w,r,v,k,anim=0){const e=r.eth,m=r.img,ep=(r.ep||0)/8,g=GUSTO[k],f=w.leyes.voz?1:0;
const T=m.temor+m.grat+m.duda+25; // cuenta qué tanto pesa cada idea frente a las otras, no su tamaño
  const p=[f*(e[0]*.75+v.fe/320+m.grat/T*.35)+(anim>0?1:0)*f,m.temor/T*1.6+(1-e[2])*.55+(anim<0?1.2:0),(1-e[0])*.45+e[2]*.3+(anim>0?.4:0),ep*.7+(1-e[1])*.45,e[1]*.45+m.duda/T*.5-e[2]*.2+(anim?-3:0)];
  let b=0;for(let i=0;i<5;i++){p[i]+=g[i]+az()*.45;if(p[i]>p[b])b=i}return b}
function opinar(w,o,r,v,anim){const antes=o.ve[r.id],s=leer(w,r,v,o.k,anim);o.ve[r.id]=[s,w.anio];
  if(s===0&&!o.n)o.n=palabra(r.len);if(s===0&&(!antes||antes[0]))w.m.adoradas=(w.m.adoradas||0)+1;
  if(!antes||antes[0]!==s)cuento(w,'o_'+o.k+s,{r:r.n,v:v.n},antes&&s!==4?1:2,o.c[0][0]);return s}
// Un acto del dios cerca de una obra hace que la miren otra vez: así se salva la que iban a tumbar.
export function conmover(w,signo,x,y,rad){if(!signo)return;for(const o of w.obr||[])if(dist(x,y,o.x,o.y)<=rad+3)for(const id in o.ve)if(o.ve[id][0]===4){const r=w.rei[id],v=r?.vivo&&w.vil.find(v=>v.r===r.id&&lejos(o,v)<VISTA+4);if(v)opinar(w,o,r,v,signo>0?1:-1)}}
// Cada seis años los pueblos viven con lo que construiste.
export function pulso(w){if(w.anio%6||!w.obr?.length)return;for(const v of w.vil)v.mur=v.far=0;
  for(const o of[...w.obr]){o.nueva=0;const n0=o.c.length;o.c=o.c.filter(([i])=>suya(w,o,i));
    if(!o.c.length||o.k==='puente'&&o.c.length<n0*.5){quitar(w,o);cuento(w,'o_perdida',{o:'@'+o.k},2,ix(o.x,o.y));continue}
    const ve=new Map();for(const v of w.vil){const d=lejos(o,v);if(d>VISTA)continue;const p=ve.get(v.r);if(!p||p[1]>d)ve.set(v.r,[v,d]);
      if(o.k==='muralla'&&o.c.length>9&&d<(v.rad||2)+3.5)v.mur=1;if(o.k==='faro')v.far=1}
    for(const id in o.ve)if(!w.rei[id]?.vivo)delete o.ve[id];
    const R=[];let cae=null;for(const[id,[v]]of ve){const r=w.rei[id];let q=o.ve[id];if(!q){if(az()<.5)continue;opinar(w,o,r,v);q=o.ve[id]}else if(q[0]!==4&&w.anio-q[1]>90&&az()<.12){opinar(w,o,r,v);q=o.ve[id]}
      const s=q[0];if(s===4){if(w.anio-q[1]>=PLAZO){cae=[r,v];break}continue}R.push([r,s]);
      if(s===0){v.fe=Math.min(100,v.fe+2.5);r.img.grat=Math.min(100,r.img.grat+.5)}else if(s===1){v.fe=Math.min(100,v.fe+1.5);r.img.temor=Math.min(100,r.img.temor+1);v.f=Math.max(0,v.f-1.5)}
      else if(s===2){v.p*=1.012;v.f=Math.min(100,v.f+2)}else r.tec=Math.min(100,r.tec+.14)}
    // tumbar lo que otro adora deja una herida
    if(cae){const[r,v]=cae;for(const id in o.ve)if(o.ve[id][0]===0&&+id!==r.id){const b=w.rei[id];r.rel[id]=b.rel[r.id]=lim((r.rel[id]||0)-45,-100,100);cuento(w,'o_herida',{r:r.n,s:b.n},3,ix(o.x,o.y))}r.img.duda=Math.min(100,r.img.duda+4);cuento(w,'o_tumba',{r:r.n,o:'@'+o.k},3,ix(o.x,o.y));quitar(w,o,1);fx(w,'polvo',o.x,o.y,4);w.m.tumbadas=(w.m.tumbadas||0)+1;continue}
    // compartir una obra acerca a los reinos; una muralla los enfría
    for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++){const[p,s]=R[a],[q,u]=R[b],z=o.k==='muralla'?-(p.rel[q.id]||0)*.06:s===u&&s!==1?4:s===2||u===2?2:-1;if(p.gue[q.id])continue;p.rel[q.id]=q.rel[p.id]=lim((p.rel[q.id]||0)+z,-100,100);
      if(s===0&&u===0&&!o.rom){o.rom=1;cuento(w,'o_romeria',{r:p.n,s:q.n},2,ix(o.x,o.y))}}
    if(!o.vie&&w.anio-o.a>400&&ve.size){o.vie=1;cuento(w,'o_olvido',{r:w.rei[[...ve.keys()][0]].n},2,ix(o.x,o.y))}}}
// Una partida ajena puede traer cualquier cosa: se deja solo lo que se entiende.
export function sanar(w){w.obr=(Array.isArray(w.obr)?w.obr:[]).filter(o=>o&&Object.hasOwn(OBRAS,o.k)&&Array.isArray(o.c)&&o.ve).slice(0,TOPE_OBRAS).map(o=>({id:+o.id||0,k:o.k,x:lim(+o.x||0,0,AN-1),y:lim(+o.y||0,0,AL-1),a:+o.a||0,n:String(o.n||'').slice(0,18),c:o.c.map(c=>[lim(c[0]|0,0,AN*AL-1),c[1]===O.RIO?O.RIO:0]),ve:Object.fromEntries(Object.entries(o.ve).filter(([k,v])=>w.rei[k]&&v[0]>=0&&v[0]<5).map(([k,v])=>[+k,[v[0]|0,+v[1]||0]])),rom:o.rom?1:0,vie:o.vie?1:0}))}

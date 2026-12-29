// La gente de verdad. Cada figura del mapa es alguien: nace, come del granero de su pueblo,
// aprende un oficio, camina hasta un sitio, saca algo de ahí y lo lleva cargado a casa.
// Nada de lo que hace es adorno: si no hay quien coseche, hay hambre; si no hay leña, no hay casa.
import{az,ent,uno,lim,palabra}from'./azar.js';
import{AN,AL,ix,cy,dx,dist,agua,enRadio,cuento,O,B,ALIM,NC}from'./mundo.js';
import{dibujoDe,ARBOLES,ROCAS}from'./suelo.js';
import{cercanos,rebano}from'./vida.js';
// oficios y tareas (los nombres están en los idiomas: g_o… y g_t…)
export const OF={NADA:0,CAMPO:1,LENA:2,PIEDRA:3,OBRA:4,CAZA:5,PESCA:6,MERCADO:7,GUARDIA:8,FE:9,PASTOR:10};
export const TA={NADA:0,COSECHA:1,TALA:2,PICA:3,LLEVA:4,OBRA:5,CAZA:6,PESCA:7,VUELVE:8,VENDE:9,REZA:10,APAGA:11,HUYE:12,MARCHA:13,PELEA:14,JUEGA:15,PASEA:16,CAMA:17,MINA:18,DOMA:19,ORDENA:20,BARCO:21};
export const CA={NADA:0,GRANO:1,LENA:2,PIEDRA:3,CARNE:4,PEZ:5,BULTO:6,METAL:7,LECHE:8};
export const MAYOR=14;
export const cupo=(w,v)=>Math.min(w.ligero?5:11,2+Math.log2(1+v.p)|0);
export const edadDe=(w,b)=>w.anio-b.nac;
export const granero=(w,v)=>Math.max(3,v.gn||3)*(v.ed.some(i=>w.ob[i]===O.MOLINO)?12:8);
const marino=(w,v)=>w.esp[v.esp].g[4]>.7;
const ALTO=[2,3,5,5];// cuánta gente hace falta para levantar cada clase de obra
const fx=(w,k,x,y,r=2)=>(w.fx=w.fx||[]).push({k,x,y,r});
// todas las personas tienen los mismos campos y en el mismo orden: así el motor las recorre rápido
const cuerpo=(id,v,x,y,nac,vida,o,c,n,s)=>({id,v,x,y,px:x,py:y,nac,vida,o,k:0,t:ent(8),c,n,s,m:0,q:0,p:null,mx:0,my:0,ya:0,gi:0,gt:0,at:0,gol:0,mi:0,eje:0,pj:0,e:0,nom:'',arm:0,x0:0});
export function persona1(w,v,edad){w.gid=(w.gid||0)+1;const b=cuerpo(w.gid,v.id,v.x+.5+az()-.5,v.y+.5+az()-.5,w.anio-edad,100,0,0,0,ent(9999));w.gen.push(b);return b}
export const nombrar=(w,b)=>{const v=w.vil.find(v=>v.id===b.v);if(!b.nom){const l=w.rei[v?.r??0].len;b.nom=palabra(l)+' '+palabra(l)}return b.nom};
export const deVilla=(w,id)=>w.gen.filter(b=>b.v===id);
function morir(w,b,h=.08){b.x0=1;const i=ix(Math.floor(b.x),cy(Math.floor(b.y)));if(!w.ob[i]&&!agua(w,i)&&az()<h)w.ob[i]=O.HUESOS}
// ── por dónde se puede pasar ──
function pasa(w,v,x,y){const j=ix(Math.floor(x),cy(Math.floor(y))),o=w.ob[j];if(y<1||y>AL-1||o===O.LAVA)return false;if(o===O.PUENTE||o===O.PUENTEV||o===O.PUERTO||(o===O.OBRA||o===O.OBRA2)&&v.site?.k===O.PUERTO&&v.site.i===j)return true;
  // una muralla deja entrar a los suyos y a nadie más
  if(o===O.MURALLA&&w.due[j]!==w.rei[v.r].c)return false;return agua(w,j)===marino(w,v)}
function ir(w,b,v,x,y,vel){const X=dx(b.x,x),Y=y-b.y,d=Math.sqrt(X*X+Y*Y);if(d<.32)return true;const p=Math.min(vel,d);if(!b.gi){const nx=b.x+X/d*p,ny=b.y+Y/d*p;if(pasa(w,v,nx,ny)){b.x=nx<0?nx+AN:nx>=AN?nx-AN:nx;b.y=ny;if(b.x!==nx)b.px+=b.x-nx;if(b.at)b.at--;return false}}const a=Math.atan2(Y,X);
  for(const g of b.gi?[b.gi,b.gi*1.8,0,-b.gi]:[0,.7,-.7,1.5,-1.5,2.3,-2.3]){const nx=b.x+Math.cos(a+g)*p,ny=b.y+Math.sin(a+g)*p;if(!pasa(w,v,nx,ny))continue;b.x=((nx%AN)+AN)%AN;b.y=ny;if(Math.abs(b.x-b.px)>AN/2)b.px+=b.x>b.px?AN:-AN;
    if(g&&!b.gi){b.gi=g;b.gt=9}else if(b.gi&&--b.gt<=0)b.gi=0;b.at=g?(b.at||0)+1:Math.max(0,(b.at||0)-1);return false}
  b.at=(b.at||0)+3;b.gi=0;return false}
// ── el mar: qué aguas se tocan, dónde cabe un muelle y por dónde se navega ──
function mares(w){let m=w._mar;if(m&&w.anio-m.a<12&&w.anio>=m.a)return m;m=w._mar={a:w.anio,c:new Uint16Array(NC),n:[0]};w._rut||(w._rut=new Map());if(w._rut.size>3000)w._rut.clear();const P=new Int32Array(NC);
  for(let s=AN;s<NC-AN;s++){if(m.c[s]||!agua(w,s))continue;const id=m.n.length;if(id>65000)break;let h=0,t=1;P[0]=s;m.c[s]=id;while(h<t){const i=P[h++],x=i&255,y=i>>8;for(const j of[ix(x+1,y),ix(x-1,y),y>1?i-AN:-1,y<AL-2?i+AN:-1])if(j>=0&&!m.c[j]&&agua(w,j)){m.c[j]=id;P[t++]=j}}m.n.push(t)}return m}
export function muelle(w,v){if(marino(w,v))return-1;const m=mares(w);let q=9,p=-1;enRadio(v.x,v.y,4,(i,d,x,y)=>{if(d>=q||y<3||y>AL-4||w.ob[i]||!agua(w,i)||m.n[m.c[i]]<160)return;if([ix(x+1,y),ix(x-1,y),ix(x,y+1),ix(x,y-1)].some(j=>!agua(w,j)&&w.ob[j]!==O.LAVA)){q=d;p=i}});return p}
const PV=new Int32Array(NC);
export function ruta(w,a,b){const m=mares(w);if(m.c[a]!==m.c[b]||!m.c[a])return null;const k=a*NC+b;let L=w._rut.get(k);if(L&&L.every(i=>agua(w,i))||L===null&&az()<.97)return L;L=null;
  // busca primero hacia el destino, por capas de distancia estimada
  PV.fill(-1);PV[a]=a;const bx=b&255,by=b>>8,es=(x,y)=>Math.max(Math.abs(dx(x,bx)),Math.abs(y-by)),h0=es(a&255,a>>8),Q=[];let n=0;Q[h0]=[a,0];
  for(let f=h0;f<120&&f<Q.length&&PV[b]<0;f++){const q=Q[f];if(!q)continue;for(let k=0;k<q.length&&PV[b]<0&&n<9000;k+=2){const i=q[k],g=q[k+1]+1,x=i&255,y=i>>8;n++;for(let e=-1;e<2;e++)for(let p=-1;p<2;p++){if(y+e<2||y+e>AL-3)continue;const j=ix(x+p,y+e);if(PV[j]>=0||!agua(w,j)||p&&e&&(!agua(w,ix(x+p,y))||!agua(w,ix(x,y+e))))continue;PV[j]=i;const z=Math.max(f,g+es(j&255,j>>8));(Q[z]||(Q[z]=[])).push(j,g)}}}
  if(PV[b]>=0){const C=[b];while(C[0]!==a)C.unshift(PV[C[0]]);
    // se quitan las vueltas: de un punto al más lejano que se alcance en línea recta por agua
    const recto=(i,j)=>{const x=(i&255)+.5,y=(i>>8)+.5,X=dx(i&255,j&255),Y=(j>>8)-(i>>8),n=Math.ceil(Math.max(Math.abs(X),Math.abs(Y))*2.5);for(let t=1;t<n;t++)for(const e of[-.3,.3])if(!agua(w,ix(Math.floor(x+X*t/n+e),Math.floor(y+Y*t/n+e))))return 0;return 1};
    L=[a];let i=0;while(i<C.length-1){let j=Math.min(C.length-1,i+26);while(j>i+1&&!recto(C[i],C[j]))j--;L.push(C[j]);i=j}}
  w._rut.set(k,L);return L}
// qué le sobra a uno que le falte al otro
const BIEN={al:CA.BULTO,ma:CA.LENA,pi:CA.PIEDRA,me:CA.METAL};
function trueque(v,o,no){let m=1.9,k='';for(const q in BIEN){if(BIEN[q]===no)continue;const n=v.gn||3,s=q==='al'?(v.al||0)-n*1.6:(v[q]||0)-3,f=q==='al'?(o.gn||3)*4-(o.al||0):(5-(o[q]||0))*(q==='me'?1.5:1),z=Math.min(s,f,9);if(z>m){m=z;k=q}}return k&&[k,Math.min(9,m)]}
export function deja(w,v,b){const n=b.n;switch(b.c){case CA.GRANO:case CA.CARNE:case CA.PEZ:case CA.BULTO:case CA.LECHE:v.al=Math.min(granero(w,v),(v.al||0)+n);break;case CA.LENA:v.ma=Math.min(14,(v.ma||0)+n);break;case CA.PIEDRA:v.pi=Math.min(14,(v.pi||0)+n);break;case CA.METAL:v.me=Math.min(14,(v.me||0)+n)}b.c=0;b.n=0}
// dos reinos que comercian se tratan mejor y se enseñan cosas
function trato(w,v,o,k){o.f=Math.min(100,o.f+2.5);v.f=Math.min(100,v.f+1.5);w.m.tratos=(w.m.tratos||0)+1;const r=w.rei[v.r],q=w.rei[o.r];if(q===r)return;r.rel[q.id]=q.rel[r.id]=lim((r.rel[q.id]||0)+1.5,-100,100);if(q.tec>r.tec)r.tec+=.03*k;else q.tec+=.03*k}
// ── buscar un sitio real donde trabajar ──
function buscar(w,v,R,n,f){let m=0,p=-1;for(let k=0;k<n;k++){const a=az()*6.283,d=.8+Math.sqrt(az())*R,x=Math.floor(v.x+.5+Math.cos(a)*d),y=Math.floor(v.y+.5+Math.sin(a)*d);if(y<2||y>AL-3)continue;const i=ix(x,y),q=f(i,x,y,d);if(q>m){m=q;p=i}}return p}
const costa=(w,i,x,y)=>!agua(w,i)&&(agua(w,ix(x+1,y))||agua(w,ix(x-1,y))||agua(w,ix(x,y+1))||agua(w,ix(x,y-1)));
const comida=(w,i)=>w.ob[i]===O.CAMINO?0:w.ob[i]===O.CULTIVO?1.35*lim(w.hu[i]/110,.4,1.1):w.ob[i]>=24||w.tin[i]||w.fue[i]?0:ALIM[w.bio[i]]*w.veg[i]/130;
// tierra que todavía no da, pero que se puede sembrar
const labrable=(w,i)=>w.ob[i]||w.tin[i]||w.fue[i]||w.veg[i]>90?0:ALIM[w.bio[i]]*.22;
function manda(b,k,i,t){b.k=k;b.m=i;b.t=t;b.at=0;b.gi=0}
const enCasa=(w,b,v,r)=>{const a=az()*6.283;b.mx=v.x+.5+Math.cos(a)*r;b.my=v.y+.5+Math.sin(a)*r};
function decidir(w,b,v){const e=edadDe(w,b),ma=marino(w,v);b.q=0;
  if(b.c){b.k=TA.VUELVE;b.at=0;return}
  if(e<MAYOR){b.k=TA.JUEGA;b.t=6+ent(9);enCasa(w,b,v,.6+az()*1.6);return}
  if(v.pes&&az()<.55||b.vida<40){b.k=TA.CAMA;b.t=14;enCasa(w,b,v,.5);return}
  let i=-1;const R=(v.rad||3)+1;
  switch(b.o){
    case OF.OBRA:{const s=v.site;if(s){if(s.f>0&&(v.ma>=1||v.pi>=1)){b.k=TA.LLEVA;b.q=0;b.at=0;return}if(s.f<=0||s.a<s.p){manda(b,TA.OBRA,s.i,6);return}}}
    // sin obra o sin material, a buscar material
    // eslint-disable-next-line no-fallthrough
    case OF.LENA:if(!ma){i=buscar(w,v,R+4,22,(i,x,y,d)=>ARBOLES.has(dibujoDe(w,i,x,y))&&w.ob[i]<24?14-d:0);if(i>=0){manda(b,TA.TALA,i,7);return}}
    // eslint-disable-next-line no-fallthrough
    case OF.PIEDRA:if(w.rei[v.r].ep>=2&&v.vt>=0&&w.met?.[v.vt]&&(v.me||0)<10&&(v.pi>=1||az()<.5)){manda(b,TA.MINA,v.vt,10);return}
      i=buscar(w,v,R+4,18,(i,x,y,d)=>ROCAS.has(dibujoDe(w,i,x,y))?14-d:0);if(i<0)i=buscar(w,v,R,6,(i,x,y,d)=>agua(w,i)===ma&&w.ob[i]<24?1+az():0);if(i>=0){manda(b,TA.PICA,i,9);return}break;
    case OF.PESCA:if(!ma){i=buscar(w,v,R+2,18,(i,x,y,d)=>costa(w,i,x,y)&&!w.tin[i]?12-d:0);if(i>=0){manda(b,TA.PESCA,i,9);return}}b.o=OF.CAMPO;break;
    case OF.CAZA:{let m=11,p=null;for(const c of cercanos(w,b.x,b.y,1)){if(c.x0||c.d||w.esp[c.s].pob<16||c.g[2]>.8)continue;const d=dist(b.x,b.y,c.x+.5,c.y+.5);if(d<m&&agua(w,ix(c.x,c.y))===ma){m=d;p=c}}if(p){b.k=TA.CAZA;b.p=p;b.t=70;b.at=0;return}b.o=OF.CAMPO;break}
    case OF.PASTOR:{const C=cercanos(w,v.x,v.y,1),cerca=(f,M)=>{let m=M,p=null;for(const c of C){if(c.x0||!f(c)||agua(w,ix(c.x,c.y))!==ma)continue;const d=dist(b.x,b.y,c.x+.5,c.y+.5);if(d<m){m=d;p=c}}return p};let p=null;
      if(v.ham&&v.ani>1&&(p=cerca(c=>c.d===v.id,30))){b.k=TA.CAZA;b.p=p;b.t=60;b.at=0;return}
      if((v.ani||0)<rebano(w,v)&&(p=cerca(c=>!c.d&&c.g[2]<.5&&c.g[6]<.7&&w.esp[c.s].f<7&&w.esp[c.s].pob>7,13))){b.k=TA.DOMA;b.p=p;b.t=80;b.at=0;return}
      if(p=cerca(c=>c.d===v.id&&c.l<=w.tick,30)){b.k=TA.ORDENA;b.p=p;b.t=70;b.at=0;return}
      if(!v.ani)b.o=OF.CAMPO;break}
    case OF.MERCADO:{const n=v.gn||3;
      if(v.pto>=0&&az()<.6){const m=mares(w).c;let z=0,p=null,T=null;for(let k=0;k<12;k++){const o=uno(w.vil);if(o===v||!(o.pto>=0)||m[o.pto]!==m[v.pto]||w.rei[v.r].gue[o.r])continue;const d=dist(v.x,v.y,o.x,o.y);if(d>80||d<6)continue;const t=trueque(v,o);if(t&&t[1]*3-d*.08>z){z=t[1]*3-d*.08;p=o;T=t}}
        if(p){v[T[0]]-=T[1];b.c=BIEN[T[0]];b.n=T[1];b.k=TA.BARCO;b.q=p.id;b.at=0;b.ya=0;return}}
if(v.al>n*2.6){let m=0,p=null;for(let k=0;k<8;k++){const o=uno(w.vil);if(o===v||w.rei[v.r].gue[o.r]||marino(w,o)!==ma)continue;const d=dist(v.x,v.y,o.x,o.y);if(d>24)continue;const q=(1-(o.al||0)/((o.gn||3)*8))*10-d*.2+(o.r===v.r?0:1);if(q>m){m=q;p=o}}if(p){b.c=CA.BULTO;b.n=Math.min(9,v.al-n*1.6);v.al-=b.n;b.k=TA.VENDE;b.q=p.id;b.at=0;return}}break}
    case OF.GUARDIA:b.k=TA.PASEA;b.t=5;{const a=az()*6.283,q=v.rad||3;b.mx=v.x+.5+Math.cos(a)*q;b.my=v.y+.5+Math.sin(a)*q}return;
    case OF.FE:{const t=v.ed.find(i=>w.ob[i]===O.TEMPLO||w.ob[i]===O.ALTAR);if(t!=null){manda(b,TA.REZA,t,16);return}b.o=OF.CAMPO}
  }
  if(az()<.12){b.k=TA.PASEA;b.t=6;enCasa(w,b,v,1+az()*2);return}
  i=buscar(w,v,R,10,(i,x,y,d)=>agua(w,i)===ma?(comida(w,i)+labrable(w,i))*(1.3-d/(R*2.2)):0);if(i>=0)manda(b,TA.COSECHA,i,7);else{b.k=TA.PASEA;b.t=8;enCasa(w,b,v,2)}}
const centro=i=>[(i&255)+.5,(i>>8)+.5];
// ── cada latido, todos dan un paso ──
export function vivirGente(w){
  const V=new Map();for(const v of w.vil)V.set(v.id,v);w._V=V;const E=new Map();for(const e of w.eje)E.set(e.id,e);let muertos=0;
  for(const b of w.gen){if(b.x0){muertos++;continue}b.px=b.x;b.py=b.y;
    let v=V.get(b.v);
    if(!v){// se quedó sin pueblo: camina al más cercano que quiera recibirle
      let m=34,p=null;for(const o of w.vil){const d=dist(b.x,b.y,o.x,o.y);if(d<m&&o.esp===b.e){m=d;p=o}}if(!p){b.x0=1;muertos++;continue}v=p;b.v=p.id;b.eje=0;b.k=0;}
    b.e=v.esp;const r=w.rei[v.r],i=ix(Math.floor(b.x),cy(Math.floor(b.y))),vel=(.15+r.ep*.011)*(edadDe(w,b)<MAYOR?.8:1)*(b.c?.8:1)*(b.vida<40?.6:1)*(w.ob[i]===O.CAMINO?1.3:1);
    // de tanto pasar por el mismo sitio se hace un camino
    if(!w.ob[i]&&b.k===TA.VUELVE&&az()<.022&&!agua(w,i)){w.ob[i]=O.CAMINO;w.veg[i]=Math.min(w.veg[i],40)}
    // el mundo también le pasa a la gente
    if(w.fue[i]||w.ob[i]===O.LAVA)b.vida-=9;if(w.tin[i])b.vida-=5;if(!b.eje&&agua(w,i)!==marino(w,v)&&w.ob[i]!==O.PUENTE&&w.ob[i]!==O.PUENTEV&&w.ob[i]!==O.PUERTO&&w.ob[i]!==O.OBRA&&w.ob[i]!==O.OBRA2&&!(b.k===TA.BARCO&&b.ya)){b.vida-=3;const a=az()*6.283;b.x+=Math.cos(a)*.1+dx(b.x,v.x+.5)*.02;b.y=lim(b.y+Math.sin(a)*.1+(v.y+.5-b.y)*.02,1,AL-1)}
    if(b.vida<=0){morir(w,b);v.p=Math.max(1.6,v.p*(1-.5/(v.gn||3)));muertos++;continue}
    if(b.vida<100&&(w.tick+b.id)%6===0&&!v.ham)b.vida=Math.min(100,b.vida+1.5);
    if(b.eje){const q=E.get(b.eje);if(!q){b.eje=0;b.k=TA.VUELVE;b.at=0}else{if(!q.lid){b.k=TA.MARCHA;const f=b.id%7;b.x+=dx(b.x,q.x+.5+(f%3-1)*.55)*.2;b.y+=(q.y+.5+((f/3|0)-1)*.5-b.y)*.2;b.x=((b.x%AN)+AN)%AN;if(Math.abs(b.x-b.px)>AN/2)b.px+=b.x>b.px?AN:-AN}continue}}
    if(b.gol)b.gol--;
    if((w.tick+b.id)%4===0&&b.k!==TA.APAGA&&b.k!==TA.PELEA&&!(b.k===TA.BARCO&&b.ya)){
      // fuego cerca: quien puede lo apaga, quien no sale corriendo
      const a=Math.floor(b.x)+ent(7)-3,c=cy(Math.floor(b.y)+ent(7)-3),j=ix(a,c);
      if(w.fue[j]){if(edadDe(w,b)>=MAYOR&&b.vida>45&&dist(a,c,v.x,v.y)<(v.rad||3)+3){manda(b,TA.APAGA,j,3)}else{b.k=TA.HUYE;b.t=10;b.mx=b.x-dx(b.x,a)*2;b.my=lim(b.y-(c-b.y)*2,2,AL-2)}}
      else for(const c of cercanos(w,b.x,b.y,0)){if(c.x0||c.g[2]<=.62||c.e>95||c.g[0]<.35||dist(b.x,b.y,c.x+.5,c.y+.5)>1.5)continue;
        // una fiera con hambre: se defiende mejor quien está armado
        if(az()<(b.o===OF.CAZA||b.o===OF.GUARDIA?.5:.14)+r.ep*.06){c.x0=1;fx(w,'golpe',c.x,c.y,1);v.al+=2}else{b.vida-=14+c.g[0]*26;b.gol=4;fx(w,'golpe',b.x-.5,b.y-.5,1);if(b.vida<=0)c.e=Math.min(180,c.e+60);else if(b.k!==TA.CAZA){b.k=TA.HUYE;b.t=8;b.mx=v.x+.5;b.my=v.y+.5}}break}}
    paso(w,b,v,r,vel)}
  if(muertos)w.gen=w.gen.filter(b=>!b.x0)}
function paso(w,b,v,r,vel){
  if((b.at||0)>46){// no hay camino: lo deja y vuelve a pensar
    b.at=0;b.gi=0;if(b.k===TA.MINA)v.vt=-1;if(b.k===TA.VENDE||b.k===TA.BARCO){b.k=TA.VUELVE;return}if(b.k===TA.VUELVE){b.c=0;b.n=0}b.k=0;b.t=8}
  switch(b.k){
    case TA.NADA:if(b.t-->0)return;decidir(w,b,v);return;
    case TA.COSECHA:case TA.TALA:case TA.PICA:case TA.PESCA:{const[x,y]=centro(b.m);if(!b.ya){if(!ir(w,b,v,x,y+.2,vel))return;b.ya=1}if(b.t-->0)return;b.ya=0;const i=b.m;
      if(b.k===TA.COSECHA){const q=comida(w,i);if(w.ob[i]!==O.CULTIVO&&(w.veg[i]<60&&labrable(w,i)||r.ep>0&&!w.ob[i]&&(v.cu||0)<v.gn*.8&&ALIM[w.bio[i]]>.3)){w.veg[i]=150;b.c=CA.GRANO;b.n=3.5;if(r.ep>0&&!w.ob[i]&&(v.cu||0)<v.gn*.8){w.ob[i]=O.CULTIVO;v.cu=(v.cu||0)+1}}else if(q>.12){b.c=CA.GRANO;b.n=11*lim(q,.35,1.35)*(v.me>=1?1.12:1);if(w.ob[i]!==O.CULTIVO)w.veg[i]=Math.max(10,w.veg[i]-42)}}
      else if(b.k===TA.PESCA){b.c=CA.PEZ;b.n=8+az()*4}
      else if(b.k===TA.TALA){if(ARBOLES.has(dibujoDe(w,i,i&255,i>>8))){w.veg[i]=12;if(!w.ob[i])w.ob[i]=O.TOCON;b.c=CA.LENA;b.n=2}}
      else{b.c=CA.PIEDRA;b.n=ROCAS.has(dibujoDe(w,i,i&255,i>>8))?2:1}
      b.k=b.c?TA.VUELVE:0;b.at=0;return}
    case TA.MINA:{const[x,y]=centro(b.m);if(!(w.met?.[b.m]>0)||w.ob[b.m]!==O.VETA){b.ya=0;b.k=0;b.t=2;return}if(!b.ya){if(!ir(w,b,v,x,y+.45,vel))return;b.ya=1}if(b.t-->0)return;b.ya=0;const n=Math.min(w.met[b.m],r.ep>4?3:2);w.met[b.m]-=n;b.c=CA.METAL;b.n=n;b.k=TA.VUELVE;b.at=0;w.m.metal=(w.m.metal||0)+n;
      if(w.met[b.m]<=0){delete w.met[b.m];w.ob[b.m]=O.CRATER;v.vt=-1;cuento(w,'vetafin',{v:v.n,r:r.n},1,b.m)}return}
    case TA.DOMA:{const c=b.p;if(!c||c.x0||c.d||b.t--<=0){b.p=null;b.k=0;b.t=3;return}if(!ir(w,b,v,c.x+.5,c.y+.5,vel*1.6)&&dist(b.x,b.y,c.x+.5,c.y+.5)>1)return;b.gol=2;
      if(az()<.2*(1.1-c.g[8])){c.d=v.id;c.l=w.tick+40;v.ani=(v.ani||0)+1;b.p=null;b.k=TA.VUELVE;b.at=0;w.m.domados=(w.m.domados||0)+1;if(!r.dom){r.dom=1;cuento(w,'doma',{r:r.n,e:'#'+c.s},2,ix(c.x,c.y))}}return}
    case TA.ORDENA:{const c=b.p;if(!c||c.x0||c.d!==v.id||b.t--<=0){b.p=null;b.k=0;b.t=3;b.ya=0;return}if(!b.ya){if(!ir(w,b,v,c.x+.5,c.y+.5,vel*1.3)&&dist(b.x,b.y,c.x+.5,c.y+.5)>.9)return;b.ya=1;b.t=5;return}if(b.t>0)return;b.ya=0;c.l=w.tick+55;c.e=Math.min(150,c.e+30);b.p=null;b.c=CA.LECHE;b.n=4+c.g[0]*6;b.k=TA.VUELVE;b.at=0;return}
    case TA.BARCO:navega(w,b,v,r,vel);return;
    case TA.VUELVE:if(!ir(w,b,v,v.x+.5,v.y+.6,vel))return;
      deja(w,v,b);b.k=0;b.t=2+ent(3);return;
    case TA.LLEVA:{const s=v.site;if(!s){b.k=b.c?TA.VUELVE:0;b.t=2;return}
      if(!b.q){if(!ir(w,b,v,v.x+.5,v.y+.6,vel))return;const de=s.k>=O.PIEDRA&&v.pi>=1?'pi':v.ma>=1?'ma':v.pi>=1?'pi':'';if(!de||s.f<=0){b.k=0;b.t=3;return}v[de]--;b.c=de==='pi'?CA.PIEDRA:CA.LENA;b.n=1;b.q=1;return}
      const[x,y]=centro(s.i);if(!ir(w,b,v,x,y+.3,vel))return;s.f--;s.p+=5;b.c=0;b.n=0;b.q=0;manda(b,TA.OBRA,s.i,5);b.ya=1;return}
    case TA.OBRA:{const s=v.site;if(!s||s.i!==b.m){b.ya=0;b.k=0;b.t=2;return}const[x,y]=centro(s.i);if(!b.ya){if(!ir(w,b,v,x+(b.id%3-1)*.4,y+.3,vel))return;b.ya=1}
      if(s.a<s.p&&(w.tick%2===0||v.me>=1)){s.a++;if(!s.r&&w.ob[s.i]===O.OBRA&&s.a>=s.t*2.5)w.ob[s.i]=O.OBRA2}if(b.t-->0)return;b.ya=0;b.k=0;b.t=0;return}
    case TA.CAZA:{const c=b.p;if(!c||c.x0||b.t--<=0){b.p=null;b.k=0;b.t=3;return}if(!ir(w,b,v,c.x+.5,c.y+.5,vel*1.7)&&dist(b.x,b.y,c.x+.5,c.y+.5)>1)return;b.gol=3;
      if(az()<.3+r.ep*.07-c.g[8]*.2){c.x0=1;fx(w,'golpe',c.x,c.y,1);b.p=null;b.c=CA.CARNE;b.n=7+c.g[0]*14;b.k=TA.VUELVE;b.at=0}return}
    case TA.VENDE:{const o=w.vil.find(o=>o.id===b.q);if(!o||w.rei[v.r].gue[o.r]){b.k=TA.VUELVE;return}if(!ir(w,b,v,o.x+.5,o.y+.6,vel))return;
      deja(w,o,b);trato(w,v,o,1);
      const de=(o.me||0)>(v.me||0)+2?'me':o.pi>v.pi+2?'pi':o.ma>v.ma+2?'ma':'';if(de){o[de]-=2;b.c=BIEN[de];b.n=2}b.k=TA.VUELVE;b.at=0;return}
    case TA.REZA:{const[x,y]=centro(b.m);if(!b.ya){if(!ir(w,b,v,x+(b.id%5-2)*.18,y+.6,vel))return;b.ya=1}if(b.t-->0)return;b.ya=0;v.fe=Math.min(100,v.fe+Math.max(0,2.3-v.fe/27));b.k=0;b.t=1;return}
    case TA.APAGA:{if(!w.fue[b.m]){b.k=b.c?TA.VUELVE:0;b.t=0;return}const[x,y]=centro(b.m);if(!ir(w,b,v,x,y,vel*1.6)&&dist(b.x,b.y,x,y)>1.25)return;if(b.t-->0)return;w.fue[b.m]=0;w.m.apagados=(w.m.apagados||0)+1;fx(w,'agua',b.m&255,b.m>>8,1);b.k=b.c?TA.VUELVE:0;b.t=0;return}
    case TA.HUYE:if(ir(w,b,v,b.mx,b.my,vel*1.7)||b.t--<=0){b.k=b.c?TA.VUELVE:0;b.t=3}return;
    case TA.PELEA:case TA.MARCHA:b.k=0;b.t=2;return;
    default:if(!b.ya){if(!ir(w,b,v,b.mx,b.my,vel*.7))return;b.ya=1}if(b.t-->0)return;b.ya=0;if(b.k===TA.CAMA)b.vida=Math.min(100,b.vida+12);b.k=0;b.t=ent(4)}}
// ── un viaje por mar: del muelle propio al otro, con carga de ida y de vuelta ──
function navega(w,b,v,r,vel){const o=w._V.get(b.q);
  if(!b.ya){if(!o||!(v.pto>=0)||!(o.pto>=0)||r.gue[o.r]){b.k=TA.VUELVE;return}const[x,y]=centro(v.pto);if(!ir(w,b,v,x,y,vel))return;b.p=ruta(w,v.pto,o.pto);if(!b.p||b.p.length<2){b.k=TA.VUELVE;b.p=null;return}b.ya=1;b.m=1;return}
  if(!Array.isArray(b.p)){b.ya=0;b.k=TA.VUELVE;return}
  // el mar también cobra; un faro cerca de cualquiera de los dos puertos lo evita
  if(w.leyes.azar&&!v.far&&!o?.far&&az()<.00016*w.leyes.azar){b.x0=1;fx(w,'agua',b.x-.5,b.y-.5,2);w.m.naufragios=(w.m.naufragios||0)+1;if(az()<.5)cuento(w,'naufragio',{v:v.n},1,ix(Math.floor(b.x),Math.floor(b.y)));return}
  const L=b.p,[X,Y]=centro(L[b.m]),ex=dx(b.x,X),ey=Y-b.y,d=Math.sqrt(ex*ex+ey*ey),q=Math.min(d,.3+r.ep*.035);if(d>.01){b.x+=ex/d*q;b.y+=ey/d*q;if(b.x<0){b.x+=AN;b.px+=AN}else if(b.x>=AN){b.x-=AN;b.px-=AN}}if(d>q+.01)return;
  if(++b.m<L.length)return;
  if(b.ya===2){b.ya=0;b.p=null;b.k=TA.VUELVE;b.at=0;return}
  if(o&&!r.gue[o.r]){const tr=b.c;deja(w,o,b);trato(w,v,o,3);w.m.viajes=(w.m.viajes||0)+1;const s=w.rei[o.r];if(s!==r&&!(r.mar||(r.mar={}))[s.id]){r.mar[s.id]=1;(s.mar||(s.mar={}))[r.id]=1;cuento(w,'ruta',{r:r.n,s:s.n},1,o.pto)}
    // en un barco viaja todo, también la peste
    if((v.pes||o.pes)&&az()<.2){const c=v.pes?o:v;if(!c.pes){c.pes=6+ent(8);cuento(w,'pestemar',{v:c.n},2,ix(c.x,c.y))}}
    const t=trueque(o,v,tr);if(t){o[t[0]]-=t[1];b.c=BIEN[t[0]];b.n=t[1]}}
  b.p=[...L].reverse();b.m=1;b.ya=2}
// ── una vez al año: comer, nacer, envejecer y escoger oficio ──
export function censoGente(w){
  const ani=new Map();for(const c of w.cri)if(c.d&&!c.x0)ani.set(c.d,(ani.get(c.d)||0)+1);
  const por=new Map();for(const v of w.vil)por.set(v.id,[]);for(const b of w.gen)if(!b.x0)por.get(b.v)?.push(b);
  for(const v of w.vil){const r=w.rei[v.r],G=por.get(v.id),N=cupo(w,v);v.al??=14;v.ma??=3;v.pi??=1;v.ani=ani.get(v.id)||0;const p0=v.ed.find(i=>w.ob[i]===O.PUERTO);v.pto=p0!=null&&agua(w,p0)?p0:-1;
    // las herramientas se gastan; la veta más cercana se vuelve a buscar
    v.me=Math.max(0,(v.me||0)*.992-.01);if((w.anio+v.id)%5===0||v.vt==null){v.vt=-1;let m=(v.rad||3)+8;if(r.ep>=2)for(const k in w.met||{}){const d=dist(v.x,v.y,k&255,k>>8);if(d<m&&(!w.due[k]||w.due[k]===r.c)){m=d;v.vt=+k}}}
    for(const b of G){const e=edadDe(w,b);if(w.leyes.muerte&&e>54+b.s%26&&!b.pj&&!b.eje){morir(w,b)}}
    let vs=G.filter(b=>!b.x0);
    // de una vez cuando el pueblo es nuevo; después, un nacimiento por año
    if(!vs.length||v.gn==null)while(vs.length<N)vs.push(persona1(w,v,vs.length<N-1?16+ent(26):4));
    else if(vs.length<N)vs.push(persona1(w,v,0));else if(vs.length>N+1){const b=vs.filter(b=>!b.pj&&!b.eje).sort((a,b)=>a.vida-b.vida||a.nac-b.nac)[0];if(b){if(v.ham||v.pes)morir(w,b);else b.x0=1;vs=vs.filter(q=>q!==b)}}
    if((w.anio+v.id)%5===0){let cu=0;enRadio(v.x,v.y,(v.rad||3)+1,i=>{if(w.ob[i]===O.CULTIVO)cu++});v.cu=cu}const n=v.gn=vs.length;
    if(w.leyes.hambre){v.al-=n*lim(v.p/Math.max(2,v.K||9),.3,2.2)*.82;if(v.al<=0){v.al=0;v.ham=Math.min(9,(v.ham||0)+1)}else v.ham=0}else{v.ham=0;v.al=Math.max(v.al,n)}
    oficios(w,v,r,vs)}
  w.gen=w.gen.filter(b=>!b.x0)}
function oficios(w,v,r,vs){const A=vs.filter(b=>edadDe(w,b)>=MAYOR&&!b.eje),n=A.length;if(!n)return;const c=new Array(11).fill(0);for(const b of A)c[b.o]++;const ll=v.al/(vs.length*8),s=v.site,gu=Object.keys(r.gue).length,ma=marino(w,v);
  // cuánta falta hace cada oficio
  const Q=[0,ll<.2?.8:ll<.5?.5:ll<.8?.34:.2,v.ma<4&&!ma?.2:.05,(v.pi<(r.ep>2?4:2)?.14:.03)+(v.vt>=0&&(v.me||0)<8?.12:0),s?.24:.04,ma?0:.12,ma?0:.13,r.ep>0&&(ll>.45||v.pto>=0)?v.pto>=0?.2:.12:0,gu?.2:.04,v.fe>6&&v.ed.some(i=>w.ob[i]===O.TEMPLO||w.ob[i]===O.ALTAR)?.13:0,r.ep>0&&!ma?v.ani?.13:.09:0];
  for(const b of A){if(b.o&&az()>.22)continue;c[b.o]--;let m=-9,p=1;for(let k=1;k<11;k++){const f=Q[k]-c[k]/n+az()*.05;if(Q[k]&&f>m){m=f;p=k}}b.o=p;c[p]++}}
// ── obras: primero el lote, después el material, al final los martillazos ──
export function proyecto(w,v,i,k,rep){if(i<0||v.site)return false;const t=ALTO[rep?0:k>=O.CASTILLO?3:k>=O.PIEDRA?1:0];v.site={i,k,f:t,p:0,a:0,t,r:rep?1:0};if(!rep){w.ob[i]=O.OBRA;w.veg[i]=Math.min(w.veg[i],30);v.ed.push(i)}return true}
export function terminada(w,v){const s=v.site;if(!s)return 0;const o=w.ob[s.i];if(s.r?o<24||!v.ed.includes(s.i):o!==O.OBRA&&o!==O.OBRA2){v.site=null;return 0}if(s.f<=0&&s.a>=s.p){w.ob[s.i]=s.k;v.site=null;fx(w,'polvo',s.i&255,s.i>>8,1);w.m.levantadas=(w.m.levantadas||0)+1;return s.k}return 0}
// ── la guerra la pelean ellos ──
export function reclutar(w,o,e){const A=w.gen.filter(b=>b.v===o.id&&!b.eje&&!b.pj&&!b.x0&&!(b.k===TA.BARCO&&b.ya)&&edadDe(w,b)>=MAYOR);if(A.length<3)return 0;const n=Math.min(7,Math.max(2,Math.ceil(A.length*.55)));A.sort((a,b)=>(b.o===OF.GUARDIA)-(a.o===OF.GUARDIA)||b.vida-a.vida);for(const b of A.slice(0,n)){b.eje=e.id;b.k=TA.MARCHA;b.p=null;b.ya=0;if(b.c)deja(w,o,b)}armar(o,A.slice(0,n));return n}
// quien tiene metal pelea con metal
function armar(v,l){for(const b of l)if(!b.arm&&v.me>=1){v.me--;b.arm=1}}
// Devuelve 1 si toman el pueblo, -1 si los rechazan y 0 mientras siga la pelea.
export function combate(w,e,v,PA,PD){const S=w.gen.filter(b=>b.eje===e.id&&!b.x0),D=w.gen.filter(b=>b.v===v.id&&!b.eje&&!b.x0&&!(b.k===TA.BARCO&&b.ya)&&edadDe(w,b)>=MAYOR);
  if(!e.lid){armar(v,D);e.lid=1;e.nS=S.length||1;e.nD=D.length||1;e.R=lim(Math.sqrt(PA/Math.max(.1,PD)),.35,2.8)*lim((D.length||1)/(S.length||1),.3,3);e.tb=0;fx(w,'choque',v.x,v.y)}
  if(!S.length)return-1;if(!D.length)return 1;if(++e.tb>90)return S.length*e.nD>D.length*e.nS?1:-1;
  const lado=(X,Y,g)=>{for(const b of X){if(b.x0)continue;b.k=TA.PELEA;b.ya=0;b.gi=0;let m=1e9,q=null;for(const o of Y){if(o.x0)continue;const d=dist(b.x,b.y,o.x,o.y);if(d<m){m=d;q=o}}if(!q)return;if(m>.75){const p=Math.min(.26,m-.5);b.x+=dx(b.x,q.x)/m*p;b.y+=(q.y-b.y)/m*p;b.x=((b.x%AN)+AN)%AN;if(Math.abs(b.x-b.px)>AN/2)b.px+=b.x>b.px?AN:-AN}
      else if((w.tick+b.id)%3===0){b.gol=2;b.mi=dx(b.x,q.x)<0?1:0;q.vida-=17*g*(.6+az()*.8)*(b.arm?1.35:1)*(q.arm?.8:1);if(az()<.25)fx(w,'golpe',q.x-.5,q.y-.5,1);if(q.vida<=0){if(q.arm&&!b.arm)b.arm=1;morir(w,q,.35);if(q.eje)e.f*=1-1/(e.nS+1);else v.p=Math.max(2,v.p*(1-.34/e.nD))}}}};
  lado(S,D,e.R);lado(D,S,1/e.R);return 0}
// Un golpe desde el cielo le cae a quien esté debajo.
export function golpear(w,x,y,r,d){if(w.gen)for(const b of w.gen){const q=dist(x+.5,y+.5,b.x,b.y);if(q<=r)b.vida-=d*(1-q/(r+1)*.6)}}
export const aliviar=(w,x,y,r)=>{for(const b of w.gen)if(dist(x+.5,y+.5,b.x,b.y)<=r)b.vida=100};
// ── guardar y abrir ──
export const plegar=w=>(w.gen||[]).filter(b=>!b.x0).map(b=>[b.id,b.v,Math.round(b.x*50),Math.round(b.y*50),b.nac,Math.round(b.vida),b.o,b.c,Math.round(b.n*10),b.s,b.eje||0,b.pj||0,b.nom||0,b.arm||0]);
export function desplegar(w){const l=Array.isArray(w.gen)?w.gen:[];w.gen=[];let m=0;const f=(v,a,b)=>lim(Math.round(+v)||0,a,b);for(const a of l.slice(0,2500)){if(!Array.isArray(a))continue;const b=cuerpo(f(a[0],1,1e9),+a[1]||0,f(a[2],0,AN*50-1)/50,f(a[3],50,(AL-1)*50)/50,+a[4]||0,f(a[5],1,100),f(a[6],0,10),f(a[7],0,8),f(a[8],0,300)/10,f(a[9],0,9999));if(a[10])b.eje=+a[10]||0;if(a[11])b.pj=1;if(typeof a[12]==='string')b.nom=a[12].slice(0,24);if(a[13])b.arm=1;m=Math.max(m,b.id);w.gen.push(b)}w.gid=Math.max(m,+w.gid||0);
  w._V=new Map(w.vil.map(v=>[v.id,v]));
  // quien estaba en altamar al guardar amanece en su puerto; las vetas, solo donde de verdad hay una
  for(const b of w.gen){const v=w._V.get(b.v);if(v&&!b.eje&&!marino(w,v)&&agua(w,ix(Math.floor(b.x),cy(Math.floor(b.y))))){b.x=b.px=v.x+.5;b.y=b.py=v.y+.5}}
  const M=w.met&&typeof w.met==='object'?w.met:{};w.met={};for(const k in M)if(+k>=0&&+k<NC&&w.ob[k]===O.VETA)w.met[+k]=f(M[k],1,99);for(let i=0;i<NC;i++)if(w.ob[i]===O.VETA&&!w.met[i])w.ob[i]=0;w.vtS=f(w.vtS,0,999);
  for(const v of w.vil)for(const k of['al','ma','pi','me'])if(v[k]!=null)v[k]=lim(+v[k]||0,0,200);for(const v of w.vil)if(v.site&&!(Number.isInteger(v.site.i)&&v.site.i>=0&&v.site.i<AN*AL&&v.site.k>=5&&(v.site.k<47||v.site.k===O.CORRAL)))v.site=null}

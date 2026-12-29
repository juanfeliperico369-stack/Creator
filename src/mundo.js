// El mundo: un mapa que da la vuelta, sus capas y cómo se riega, crece, arde y se cura solo.
import{dado,ruido3,az,ent,lim,huella}from'./azar.js';
export const AN=256,AL=128,NC=AN*AL;
export const ix=(x,y)=>y*AN+((x%AN)+AN)%AN;
export const cy=y=>y<0?0:y>AL-1?AL-1:y;
export const dx=(a,b)=>{let d=b-a;if(d>AN/2)d-=AN;if(d<-AN/2)d+=AN;return d};
export const dist=(a,b,c,d)=>{const X=dx(a,c),Y=d-b;return Math.sqrt(X*X+Y*Y)};

export const B={ABISMO:0,MAR:1,ORILLA:2,PLAYA:3,PRADERA:4,BOSQUE:5,SELVA:6,SABANA:7,DESIERTO:8,TAIGA:9,TUNDRA:10,HIELO:11,MONTE:12,CUMBRE:13,PANTANO:14,LAVA:15,CENIZA:16,CRISTAL:17,YERMO:18};
// cuánta vida aguanta cada bioma, y cuánto alimenta a un pueblo
export const CAPV=[40,90,130,40,170,230,255,130,30,190,70,0,70,10,210,0,60,120,0];
export const ALIM=[.15,.4,.7,.3,1,.8,.65,.6,.12,.5,.2,.02,.2,.03,.55,0,.15,.4,0];
// lo que se construye o queda encima de una casilla (también es su dibujo en el atlas)
export const O={RIO:1,LAVA:2,CRATER:3,RUINA:4,CULTIVO:5,HUESOS:6,CRISTAL:7,CAMINO:8,
  CHOZA:24,CHOZA2:25,CASA:26,PIEDRA:27,TORRE:28,ALTAR:29,TEMPLO:30,CASTILLO:31,MOLINO:32,FABRICA:33,EDIFICIO:34,RASCACIELO:35,ANTENA:36,COHETE:37,CUPULA:38,MAGA:39,PORTAL:40,BIBLIO:41,MONUMENTO:42,PUERTO:43,REACTOR:44,JARDIN:45,MONOLITO:46,
  PUENTE:55,MURALLA:56,SANTUARIO:57,ESTATUA:58,FARO:59,PUENTEV:60,OBRA:61,OBRA2:62,TOCON:63,VETA:64,CORRAL:65};
// lo que levantó alguien (y por eso se puede tumbar)
export const hecho=o=>o>=24&&o!==O.TOCON&&o!==O.VETA;

export const TIPOS={
  templado:{mar:112,tem:15,hum:0,tono:0,atm:[.45,.75,1],l:{}},
  oceano:{mar:158,tem:18,hum:30,tono:-12,atm:[.3,.85,.95],l:{}},
  selva:{mar:104,tem:24,hum:60,tono:24,atm:[.6,.95,.5],l:{evo:2}},
  desierto:{mar:62,tem:27,hum:-62,tono:-8,atm:[1,.75,.45],l:{}},
  hielo:{mar:100,tem:-12,hum:0,tono:20,atm:[.8,.93,1],l:{}},
  volcan:{mar:74,tem:32,hum:-35,tono:-26,atm:[1,.45,.3],lava:26,l:{azar:3}},
  toxico:{mar:100,tem:21,hum:30,tono:70,atm:[.75,1,.3],l:{evo:3}},
  violeta:{mar:108,tem:16,hum:10,tono:170,atm:[.85,.55,1],l:{magia:2}},
  cristal:{mar:90,tem:8,hum:-10,tono:130,atm:[.55,1,.95],cris:1,l:{magia:3,ciencia:0}},
  roca:{mar:0,tem:-18,hum:-120,tono:0,atm:[.7,.7,.75],muerto:1,l:{}},
  blanco:{mar:128,tem:14,hum:0,tono:0,atm:[.5,.7,1],vacio:1,l:{}}
};
export const LEYES0={magia:0,ciencia:2,evo:1,guerra:2,azar:1,muerte:1,hambre:1,voz:1,tinta:0,vecino:1};

let seq=1;export const fijarSeq=n=>{seq=Math.max(seq,n)};
export function crearMundo(tipo,nombre,sem=ent(1e9),extra={}){
  const T=TIPOS[tipo],w={id:seq++,n:nombre,tipo,sem,mar:extra.mar??T.mar,tem:extra.tem??T.tem,hum:extra.hum??T.hum,leyes:{...LEYES0,...T.l},
    anio:0,tick:0,esp:[],cri:[],vil:[],gen:[],met:{},rei:[],eje:[],not:[],cro:[],ple:[],act:[],nav:[],img:{temor:0,grat:0,duda:0},m:{act:{}},co:0,cal:0,sig:1,calla:0,guerra0:0,luto:0};w.m.verde=w.m.tierra=w.m.tinta=w.m.hielo=0;
  capas(w);const r=ruido3(sem),g=dado(sem+7),e=(extra.esc??1)*(tipo==='oceano'?2.3:1.7);
  for(let y=0;y<AL;y++){const la=(.5-(y+.5)/AL)*Math.PI,c=Math.cos(la),s=Math.sin(la);
    for(let x=0;x<AN;x++){const lo=x/AN*6.28318,X=Math.cos(lo)*c,Z=Math.sin(lo)*c,i=y*AN+x;
      const b=r(X*e+3,s*e,Z*e,6),cr=1-Math.abs(r(X*2.6-9,s*2.6+4,Z*2.6,4))*2.6;
      let a=112+b*165+(b>0?Math.max(0,cr)*60*Math.min(1,b*5):0);
      if(T.vacio)a=113+b*26;if(T.muerto)a=90+b*120;
      w.alt[i]=lim(a,2,254);w.hu[i]=lim(128+r(X*2+20,s*2,Z*2-20,4)*170,0,255);w.dt[i]=0;
    }}
  if(T.muerto)for(let k=0;k<70;k++)crater(w,Math.floor(g()*AN),Math.floor(g()*AL),1+g()*g()*8);
  if(!T.vacio&&!T.muerto)for(let k=0;k<26;k++)rio(w,g);
  if(T.lava)for(let k=0;k<T.lava;k++){const x=Math.floor(g()*AN),y=12+Math.floor(g()*(AL-24));volcan(w,x,y,2+g()*3)}
  if(T.cris)for(let k=0;k<420;k++){const i=Math.floor(g()*NC);if(w.alt[i]>w.mar)w.ob[i]=O.CRISTAL}
  rehacerBiomas(w);
  return w;
}
export function capas(w){for(const[k,T]of[['alt',Uint8Array],['hu',Uint8Array],['dt',Int8Array],['veg',Uint8Array],['bio',Uint8Array],['due',Uint8Array],['fue',Uint8Array],['tin',Uint8Array],['ob',Uint8Array]])w[k]=new T(NC)}
export const CAPAS=['alt','hu','dt','veg','fue','tin','ob'];

function rio(w,g){let x,y,i,k=0;do{x=Math.floor(g()*AN);y=8+Math.floor(g()*(AL-16));i=ix(x,y)}while(w.alt[i]<w.mar+34&&++k<80);if(k>=80)return;
  for(let n=0;n<90;n++){i=ix(x,y);if(w.alt[i]<=w.mar)return;w.ob[i]=O.RIO;
    for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const j=ix(x+a,cy(y+b));w.hu[j]=Math.min(255,w.hu[j]+16)}
    let m=1e9,p=null;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const Y=y+b;if(Y<1||Y>AL-2)continue;const j=ix(x+a,Y);if(w.ob[j]===O.RIO)continue;const v=w.alt[j]+g()*3;if(v<m){m=v;p=[x+a,Y]}}
    if(!p)return;const j=ix(p[0],p[1]);if(w.alt[j]>=w.alt[i])w.alt[j]=Math.max(w.mar,w.alt[i]-1);[x,y]=p}
}
export function crater(w,x,y,r){enRadio(x,y,r+1,(i,d)=>{const f=d/r;w.alt[i]=lim(w.alt[i]+(f<.75?-26*(1-f*f):14),2,254);w.veg[i]=0;if(f<.4)w.ob[i]=O.CRATER;else if(w.ob[i]!==O.RIO)w.ob[i]=0})}
// ── el metal: vetas contadas, que se acaban ──
export function veta(w,i,n=18+ent(34)){if(w.ob[i]&&w.ob[i]!==O.CRATER&&w.ob[i]!==O.HUESOS&&w.ob[i]!==O.RUINA||agua(w,i)||(i>>8)<4||(i>>8)>AL-5)return 0;w.ob[i]=O.VETA;(w.met||(w.met={}))[i]=n;return 1}
const VETAEN=[0,0,0,.02,.02,.03,.03,.06,.12,.05,.14,0,1,.7,0,0,.4,.3,.5];
export function vetas(w){w.met||(w.met={});let n=0;for(const k in w.met){if(w.ob[k]!==O.VETA)delete w.met[k];else if(agua(w,+k)){w.ob[k]=0;delete w.met[k]}else n++}
  // cuanta más tierra firme hay, más vetas salen a la luz; después, muy de vez en cuando aparece otra
  const q=Math.min(64,Math.round((w.m.tierra||0)*150));let f=Math.max(0,q-(w.vtS||0));if(!f&&n<q*.4&&az()<.05)f=1;for(let t=0;t<f*60&&f;t++){const i=ent(NC);if(az()<VETAEN[w.bio[i]]&&!w.due[i]&&veta(w,i)){f--;w.vtS=(w.vtS||0)+1}}}
export function volcan(w,x,y,r){enRadio(x,y,r+2,(i,d)=>{const f=1-d/(r+2);w.alt[i]=lim(Math.max(w.alt[i],w.mar+4)+f*70,2,250);if(d<r*.45){w.ob[i]=O.LAVA;w.veg[i]=0}});veta(w,ix(x+Math.ceil(r)+1,cy(Math.floor(y))),40)}
export function enRadio(x,y,r,f){const R=Math.ceil(r),m=(r+.3)*(r+.3);x=Math.floor(x);y=Math.floor(y);for(let b=-R;b<=R;b++){const Y=y+b;if(Y<0||Y>=AL)continue;for(let a=-R;a<=R;a++){const q=a*a+b*b;if(q<=m){const X=((x+a)%AN+AN)%AN;f(Y*AN+X,Math.sqrt(q),X,Y)}}}}

const COSL=new Float32Array(AL);for(let y=0;y<AL;y++)COSL[y]=Math.cos((.5-(y+.5)/AL)*Math.PI);
export const temp=(w,i)=>w.tem+w.cal+45*COSL[i>>8]-32-Math.max(0,w.alt[i]-w.mar)*.2+w.dt[i];
export const agua=(w,i)=>w.alt[i]<w.mar;
export function bioma(w,i){
  const o=w.ob[i],a=w.alt[i]-w.mar;if(o===O.LAVA)return B.LAVA;
  const T=temp(w,i);
  if(a<0){if(T<-11)return B.HIELO;return a<-34?B.ABISMO:a<-9?B.MAR:B.ORILLA}
  if(TIPOS[w.tipo].muerto&&w.hum<-90)return a>70?B.MONTE:B.YERMO;
  if(a>112)return T<4?B.CUMBRE:B.MONTE;if(a>90)return T<-8?B.CUMBRE:B.MONTE;
  if(T<-13)return B.HIELO;if(T<-4)return B.TUNDRA;
  if(o===O.CRISTAL||(TIPOS[w.tipo].cris&&w.hu[i]>165))return B.CRISTAL;
  if(a<3)return B.PLAYA;
  const h=w.hu[i]+w.hum;
  if(T>58)return B.CENIZA;
  if(T<6)return h<70?B.TUNDRA:B.TAIGA;
  if(h<62)return B.DESIERTO;if(h>196&&a<13)return B.PANTANO;
  if(T>20)return h<118?B.SABANA:h<158?B.PRADERA:B.SELVA;
  return h<134?B.PRADERA:B.BOSQUE;
}
// Una pasada por un pedazo del mapa en cada latido: el trabajo por cuadro siempre es el mismo.
export const LAT=48;

export function celdas(w){
  const n=Math.ceil(NC/LAT),k=w.tick%LAT,L=w.leyes;let vivas=w._v||0;if(!k){w.m.verde=w._v/Math.max(1,w._t);w.m.tierra=w._t/NC;w.m.tinta=w._k/NC;w.m.hielo=w._h/NC;w._v=w._t=w._k=w._h=0}
  for(let c=0;c<n;c++){const i=(c*LAT+k*29%LAT);if(i>=NC)break;
    const y=i>>8,x=i&255,b=w.bio[i]=bioma(w,i);let v=w.veg[i];
    if(b>B.ORILLA&&b!==B.HIELO||(b===B.HIELO&&w.alt[i]>=w.mar)){w._t++;if(v>50)w._v++}if(b===B.HIELO)w._h++;
    const j=ix(x+ent(3)-1,cy(y+ent(3)-1)),cap=CAPV[b];
    if(w.tin[i]){w._k++;v=Math.max(0,v-50);
      if(az()<.16&&w.tin[j]<200&&!w.luz?.[j])w.tin[j]=Math.max(w.tin[j],w.tin[i]-ent(24));
      w.tin[i]=Math.max(0,w.tin[i]-ent(9));w.veg[i]=v;continue}
    if(w.fue[i]){v=Math.max(0,v-70);w.fue[i]=v>12?w.fue[i]-1:0;
      // arden las cosechas, y las casas de madera se prenden entre sí
      {const o=w.ob[i],p=w.ob[j];if(o===O.CULTIVO||o===O.TOCON||o===O.OBRA)w.ob[i]=0;else if(o>=O.CHOZA&&o<=O.CASA&&az()<.45)w.ob[i]=O.RUINA;if(p>=O.CHOZA&&p<=O.CASA&&!w.fue[j]&&az()<.35){w.fue[j]=3;w.veg[j]=Math.max(w.veg[j],150)}else if(p===O.CULTIVO&&az()<.5){w.fue[j]=2;w.veg[j]=Math.max(w.veg[j],90)}}if(w.veg[j]>90&&az()<.62&&w.hu[j]+w.hum<190&&!agua(w,j))w.fue[j]=3;w.veg[i]=v;continue}
    if(v>0){v=v<cap?Math.min(cap,v+9+ent(13)):Math.max(cap,v-10);
      if(v<8&&cap<8)v=0;
      if(b===B.LAVA)v=0;}
    else if(cap&&w.veg[j]>45&&(agua(w,i)===agua(w,j)||az()<.1))v=22;
    if(v>70&&!w.veg[j]&&CAPV[w.bio[j]]&&!w.tin[j]&&agua(w,i)===agua(w,j))w.veg[j]=24;
    w.veg[i]=v;
    const o=w.ob[i];
    if(o===O.LAVA){if(az()<.05){w.ob[i]=0;w.alt[i]=Math.min(250,w.alt[i]+3)}else if(w.veg[j]>40&&!agua(w,j))w.fue[j]=3}
    else if((o===O.RUINA&&az()<.004||o===O.HUESOS&&az()<.03))w.ob[i]=0;
    else if(o===O.CRATER&&az()<.012||o===O.TOCON&&az()<.03||o===O.CAMINO&&az()<.05||o===O.CULTIVO&&!w.due[i]&&az()<.1)w.ob[i]=0;
    else if(o===O.RIO&&w.alt[i]<w.mar)w.ob[i]=0;
    if(w.dt[i]&&az()<.012)w.dt[i]+=w.dt[i]>0?-1:1;
    if(L.azar&&b===B.BOSQUE&&az()<.00001*L.azar)w.fue[i]=3;
  }
}
export function rehacerBiomas(w){let v=0,t=0,k=0,h=0;for(let i=0;i<NC;i++){const b=w.bio[i]=bioma(w,i);if(b>2&&(b!==B.HIELO||w.alt[i]>=w.mar)){t++;if(w.veg[i]>50)v++}if(w.tin[i])k++;if(b===B.HIELO)h++}w.m.verde=v/Math.max(1,t);w.m.tierra=t/NC;w.m.tinta=k/NC;w.m.hielo=h/NC;w._v=w._t=w._k=w._h=0}
export const cuento=(w,k,v={},g=1,t=-1)=>{w.cro.push({a:w.anio,k,v,g,t});if(w.cro.length>460){const p=w.cro.findIndex(c=>c.g<2);w.cro.splice(p<0?0:p,1)}};

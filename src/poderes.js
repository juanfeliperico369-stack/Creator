// Los poderes: qué cuesta cada uno y qué le hace al mundo.
import{az,ent,lim}from'./azar.js';
import{AN,AL,ix,cy,dist,enRadio,agua,O,B,cuento,crater,volcan,rehacerBiomas,hecho,veta}from'./mundo.js';
import{siembra,SEMILLAS,especieDe}from'./vida.js';
import{golpear,aliviar,granero}from'./gente.js';
import{recordar}from'./vecino.js';
import{poner,conmover,obrasDe}from'./obras.js';
import{despertar,sentir,atender,persona,declarar,paces,vivos,estallar,rebelar,arruinar}from'./pueblos.js';
// cat · costo de Aliento · radio base · arrastra (se pinta con el dedo)
export const PODERES={
  subir:['tierra',.3,6,1],bajar:['tierra',.3,5,1],montana:['tierra',4,4,0],mar:['tierra',9,0,0],marbaja:['tierra',9,0,0],terremoto:['tierra',12,6,0],volcan:['tierra',14,3,0],
  lluvia:['clima',.5,6,1],sol:['clima',.5,6,1],calor:['clima',.6,6,1],frio:['clima',.6,6,1],rayo:['clima',5,1,0],
  bosque:['vida',.5,5,1],siembra:['vida',6,3,0],fertil:['vida',5,5,0],curar:['vida',6,5,0],chispa:['vida',10,4,0],peste:['vida',10,3,0],extinguir:['vida',12,3,0],
  senal:['gente',6,9,0],mana:['gente',8,5,0],inspirar:['gente',12,4,0],profeta:['gente',12,4,0],valor:['gente',10,4,0],paz:['gente',14,0,0],discordia:['gente',14,4,0],luz:['gente',9,6,1],
  puente:['obra',5,0,0],muralla:['obra',.4,0,1],santuario:['obra',14,0,0],estatua:['obra',9,0,0],faro:['obra',10,0,0],
  fuego:['fin',4,2,1],diluvio:['fin',22,0,0],meteoro:['fin',24,5,0],borron:['fin',18,3,0],grieta:['fin',60,0,0]
};
export const CATS=['tierra','clima','vida','gente','obra','fin'];
const fx=(w,k,x,y,r=3)=>(w.fx=w.fx||[]).push({k,x,y,r});
const villasEn=(w,x,y,r)=>w.vil.filter(v=>dist(x,y,v.x,v.y)<=r).sort((a,b)=>dist(x,y,a.x,a.y)-dist(x,y,b.x,b.y));
const quitarAgua=(w,i)=>{if(w.ob[i]>=24&&w.ob[i]!==O.PUENTE&&w.ob[i]!==O.PUENTEV)w.ob[i]=0};
// Devuelve false si no hubo a quién hacerle nada: entonces no se cobra.
export function obrar(w,k,x,y,ex=0,sem='lanudo',arrastra=false){
  x=((Math.round(x)%AN)+AN)%AN;y=cy(Math.round(y));const P=PODERES[k],r=P[2]?Math.max(1,P[2]+ex):0,i0=ix(x,y);let s=0,rad=9,n0=1;
  switch(k){
    case'subir':case'bajar':{const q=k==='subir'?1:-1;enRadio(x,y,r,(i,d)=>{const a0=w.alt[i]>=w.mar;w.alt[i]=lim(w.alt[i]+q*(6*(1-d/(r+1))+az()*2.4),2,250);if(a0!==w.alt[i]>=w.mar){w.veg[i]=0;quitarAgua(w,i);if(w.ob[i]===O.RIO)w.ob[i]=0}});hundidas(w);fx(w,k,x,y,r);break}
    case'montana':enRadio(x,y,r+1,(i,d)=>{const f=1-d/(r+2);w.alt[i]=lim(Math.max(w.alt[i],w.mar+4)+f*f*110+az()*8,2,250)});fx(w,'polvo',x,y,r);break;
    case'mar':case'marbaja':w.mar=lim(w.mar+(k==='mar'?6:-6),10,210);rehacerBiomas(w);hundidas(w);fx(w,'marea',x,y,12);break;
    case'terremoto':enRadio(x,y,r,(i,d)=>{w.alt[i]=lim(w.alt[i]+(az()-.5)*34,2,250);if(hecho(w.ob[i])&&az()<.4)w.ob[i]=O.RUINA});for(const v of villasEn(w,x,y,r))v.p*=.7;golpear(w,x,y,r,45);hundidas(w);s=-1;fx(w,'temblor',x,y,r);cuento(w,'terremoto',{},1,i0);break;
    case'volcan':volcan(w,x,y,r);for(const v of villasEn(w,x,y,r))arruinar(w,v,'borrada');golpear(w,x,y,r+1,160);s=-1;fx(w,'bum',x,y,r);break;
    case'lluvia':enRadio(x,y,r,i=>{w.hu[i]=Math.min(255,w.hu[i]+9);w.fue[i]=0;if(w.veg[i])w.veg[i]=Math.min(255,w.veg[i]+6)});s=1;fx(w,k,x,y,r);break;
    case'sol':enRadio(x,y,r,i=>{w.hu[i]=Math.max(0,w.hu[i]-9)});fx(w,k,x,y,r);break;
    case'calor':enRadio(x,y,r,i=>{w.dt[i]=Math.min(60,w.dt[i]+3)});fx(w,k,x,y,r);break;
    case'frio':enRadio(x,y,r,i=>{w.dt[i]=Math.max(-60,w.dt[i]-3);w.fue[i]=0});fx(w,k,x,y,r);break;
    case'rayo':{enRadio(x,y,1,i=>{if(w.veg[i]>60)w.fue[i]=3;if(hecho(w.ob[i])&&az()<.3)w.ob[i]=O.RUINA});for(const c of w.cri)if(dist(x,y,c.x,c.y)<1.6)c.x0=1;for(const v of villasEn(w,x,y,1.5))v.p*=.9;golpear(w,x,y,1.2,170);s=-1;fx(w,k,x,y,1);break}
    case'bosque':{let n=0;enRadio(x,y,r,i=>{if(w.bio[i]!==B.LAVA&&!w.tin[i]){w.veg[i]=Math.min(255,w.veg[i]+70);if(!agua(w,i)&&w.hu[i]+w.hum<70)w.hu[i]=Math.min(255,w.hu[i]+5);n++}});s=1;rad=5;fx(w,'verde',x,y,r);break}
    case'siembra':{const S=SEMILLAS[sem];if(S.p){const e=especieDe(w,sem);const v=despertar(w,e,x,y);if(!v)return false;fx(w,'chispa',v.x,v.y,3);break}if(!siembra(w,sem,x,y,7))return false;fx(w,'polvo',x,y,2);break}
    case'fertil':enRadio(x,y,r,i=>{w.hu[i]=lim(w.hu[i]+(w.hu[i]+w.hum<130?26:0),0,255);if(w.bio[i]!==B.LAVA)w.veg[i]=Math.min(255,w.veg[i]+90)});for(const c of w.cri)if(dist(x,y,c.x,c.y)<r)c.e=Math.max(c.e,150);s=1;fx(w,'verde',x,y,r);break;
    case'curar':{for(const v of villasEn(w,x,y,r)){v.pes=0;v.f=Math.min(100,v.f+8)}aliviar(w,x,y,r);for(const c of w.cri)if(dist(x,y,c.x,c.y)<r){c.e=Math.max(c.e,110);c.a=Math.max(0,c.a-15)}s=1;fx(w,'gracias',x,y,r);break}
    case'chispa':{let n=0;for(const c of w.cri)if(dist(x,y,c.x,c.y)<r+1){c.g[6]=Math.min(1,c.g[6]+.28);n++;const e=w.esp[c.s];if(e.pob<30)e.g[6]=Math.min(1,e.g[6]+.03)}for(const v of villasEn(w,x,y,r)){w.rei[v.r].tec=Math.min(100,w.rei[v.r].tec+.6);n++}if(!n)return false;fx(w,k,x,y,r);break}
    case'peste':{let n=0;for(const v of villasEn(w,x,y,r)){v.pes=16;n++}for(const c of w.cri)if(dist(x,y,c.x,c.y)<r&&az()<.7){c.x0=1;n++}if(!n)return false;s=-1;fx(w,k,x,y,r);break}
    case'extinguir':{let c0=null,m=r+1;for(const c of w.cri){const d=dist(x,y,c.x,c.y);if(d<m&&!c.x0){m=d;c0=c}}if(!c0)return false;for(const c of w.cri)if(c.s===c0.s)c.x0=1;fx(w,'choque',x,y,r);break}
    case'senal':if(!sentir(w,k,2,x,y,rad+ex))return false;fx(w,k,x,y,r);break;
    case'mana':{const l=villasEn(w,x,y,r+1);if(!l.length)return false;for(const v of l){v.K*=1.15;v.p*=1.1;v.ham=0;v.al=granero(w,v);v.f=Math.min(100,v.f+8)}enRadio(x,y,r,i=>{w.veg[i]=Math.min(255,w.veg[i]+50)});s=1;fx(w,'verde',x,y,r);break}
    case'inspirar':{const v=villasEn(w,x,y,r+2)[0];if(!v)return false;w.rei[v.r].tec=Math.min(100,w.rei[v.r].tec+2.5);s=2;rad=3;fx(w,'chispa',v.x,v.y,3);break}
    case'profeta':{const v=villasEn(w,x,y,r+2)[0];if(!v)return false;const q=w.rei[v.r],n=persona(w,q,'profeta');v.fe=100;for(const o of w.vil)if(o.r===q.id)o.fe=Math.min(100,o.fe+22);cuento(w,'n_profeta',{n:n.n,v:v.n,r:q.n},2,ix(v.x,v.y));w.calla=0;fx(w,'senal',v.x,v.y,4);break}
    case'valor':{const v=villasEn(w,x,y,r+2)[0];if(!v)return false;w.rei[v.r].val=1;s=2;rad=3;fx(w,'chispa',v.x,v.y,3);break}
    case'paz':{const R=vivos(w);if(R.length<2)return false;for(const a of R)for(const b in a.gue)if(w.rei[b])paces(w,a,w.rei[b]);w.pazx=40;for(const a of R)for(const b of R)if(a!==b)a.rel[b.id]=Math.max(0,(a.rel[b.id]||0)+20);s=1;rad=60;fx(w,'gracias',x,y,6);break}
    case'discordia':{const v=villasEn(w,x,y,r+2)[0];if(!v)return false;const a=w.rei[v.r],o=vivos(w).filter(b=>b!==a&&!a.gue[b.id]);if(o.length){const b=o.reduce((p,q)=>(a.rel[p.id]||0)<(a.rel[q.id]||0)?p:q);declarar(w,a,b)}else{const l=w.vil.filter(q=>q.r===a.id);if(l.length<2)return false;rebelar(w,a,v.id===a.cap?l.find(q=>q!==v):v,l)}s=-1;fx(w,'choque',v.x,v.y,3);break}
    case'luz':{let n=0;w.luz=w.luz||{};enRadio(x,y,r,i=>{if(w.tin[i]){w.tin[i]=0;n++}});s=2;fx(w,k,x,y,r);if(n)w.m.borrado=(w.m.borrado||0)+n;break}
    case'puente':case'muralla':case'santuario':case'estatua':case'faro':{const n=poner(w,k,x,y,arrastra);if(!n)return false;const o=obrasDe(w).at(-1);if(o?.nueva){o.nueva=0;s=2;rad=8;fx(w,'polvo',x,y,k==='muralla'||k==='puente'?4:2)}if(k==='muralla')n0=Math.min(n,20);if(!s)return n0;break}
    case'fuego':enRadio(x,y,r,i=>{if(!agua(w,i)&&(w.veg[i]>25))w.fue[i]=3});s=-1;rad=4;fx(w,'fuego',x,y,r);break;
    case'diluvio':w.mar=lim(w.mar+16,10,210);w._dil=60;rehacerBiomas(w);hundidas(w);s=-1;rad=99;fx(w,'marea',x,y,30);cuento(w,'diluvio',{},3);break;
    case'meteoro':fx(w,k,x,y,r);w.caen=(w.caen||[]).concat({x,y,r,t:7});s=0;break;
    case'borron':tinta(w,x,y,r);fx(w,k,x,y,r);break;
    case'grieta':w.roto=1;fx(w,'temblor',x,y,40);break;
  }
  if(s||k==='senal'||k==='profeta')recordar(w,x,y,Math.max(rad,9),s<0?.6:P[1]<1?.12:1);if(s)sentir(w,k,s,x,y,rad);if(P[0]!=='obra')conmover(w,s||(k==='senal'?1:0),x,y,Math.min(rad,12));atender(w,k,x,y);w.m.act[k]=(w.m.act[k]||0)+1;w.act.push(k);if(w.act.length>40)w.act.shift();return n0;
}
export function tinta(w,x,y,r){enRadio(x,y,r,(i,d)=>{w.tin[i]=Math.max(w.tin[i],255-d*18);if(hecho(w.ob[i]))w.ob[i]=O.RUINA})}
export function hundidas(w){for(const v of[...w.vil]){const ma=w.esp[v.esp].g[4]>.7;if(agua(w,ix(v.x,v.y))!==ma)arruinar(w,v,'hundida')}}
export function caidas(w){if(w.caen?.length){w.caen=w.caen.filter(m=>{if(--m.t>0)return 1;estallar(w,m.x,m.y,m.r);for(let k=0;k<3;k++)veta(w,ix(m.x+ent(5)-2,Math.max(2,Math.min(AL-3,m.y+ent(5)-2))),30);sentir(w,'meteoro',-1,m.x,m.y,24);cuento(w,'meteoro',{},3,ix(m.x,m.y));return 0})}
  if(w._dil&&!--w._dil){w.mar=lim(w.mar-13,10,210);rehacerBiomas(w)}}

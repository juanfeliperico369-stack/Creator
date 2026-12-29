// Los pueblos: aldeas, reinos, guerras, fe, inventos y personas con nombre.
import{az,ent,uno,lim,lengua,palabra}from'./azar.js';
import{AN,AL,NC,ix,cy,dx,dist,agua,temp,cuento,enRadio,O,B,ALIM,crater,volcan,hecho}from'./mundo.js';
import{muelle,proyecto,terminada,reclutar,combate,golpear}from'./gente.js';
import{SEMILLAS,tOpt,especieDe}from'./vida.js';
export const EPOCAS=[0,9,20,32,45,57,70,83,95];
export const epoca=t=>{let e=0;while(e<8&&t>=EPOCAS[e+1])e++;return e};
const CARGA=[7,12,18,26,42,80,150,260,420];
export const TOPEV=90,TOPER=24;
export const vivos=w=>w.rei.filter(r=>r.vivo);
export const reino=(w,id)=>w.rei[id];
const ranura=w=>{const u=new Set(vivos(w).map(r=>r.c));for(let c=1;c<60;c++)if(!u.has(c))return c;return 1};
const pobR=(w,r)=>{let p=0;for(const v of w.vil)if(v.r===r.id)p+=v.p;return p};

export function apto(w,x,y,esp){const i=ix(x,y);if(y<4||y>AL-5||w.tin[i]||w.ob[i]===O.LAVA)return 0;const mar=agua(w,i),ma=esp.g[4]>.7;
  if(mar!==ma||(ma&&w.bio[i]===B.ABISMO))return 0;if(w.bio[i]===B.MONTE&&esp.f!==8||w.bio[i]===B.CUMBRE)return 0;
  for(const v of w.vil)if(dist(x,y,v.x,v.y)<5.5)return 0;
  const T=Math.abs(temp(w,i)-tOpt(esp.g));let a=0;enRadio(x,y,2,j=>{a+=ALIM[w.bio[j]]*(.35+w.veg[j]/200)+(w.ob[j]===O.RIO?.5:0)});return Math.max(0,a-Math.max(0,T-14)*.35);
}
export function nuevoReino(w,esp,madre){
  const len=madre?madre.len:lengua(),r={id:w.rei.length,n:palabra(len,2),esp:esp.id,c:ranura(w),tec:madre?madre.tec*.96:0,len,
    eth:madre?madre.eth.map(v=>lim(v+(az()-.5)*.5,0,1)):[az(),az(),az(),az()],rel:{},gue:{},nac:w.anio,vivo:1,cap:-1,via:madre?madre.via:'',img:madre?{...madre.img}:{temor:0,grat:0,duda:0},man:madre?[...madre.man]:[],ep:0,lid:null};
  r.ep=epoca(r.tec);w.rei.push(r);return r;
}
export function fundar(w,x,y,r,p=6){
  const v={id:w.sig++,n:palabra(r.len),x:((x%AN)+AN)%AN,y,r:r.id,p,f:62,fe:r.fe0||20,ed:[],nac:w.anio,K:0,esp:r.esp,ham:0,pes:0,rad:2.2,sec:0,al:undefined,ani:0,me:0,vt:-1,pto:-1,ma:undefined,pi:undefined,gn:undefined,site:null,otra:0,sig:0,mur:0,far:0};
  w.vil.push(v);construir(w,v,O.CHOZA);if(r.cap<0){r.cap=v.id;r.lid=persona(w,r,'lider')}terreno(w);capac(w,v,r);return v;
}
export function despertar(w,esp,x,y){
  let m=0,p=null;for(let t=0;t<90;t++){const a=Math.round(x+ent(17)-8),b=cy(Math.round(y+ent(13)-6)),s=apto(w,a,b,esp);if(s>m){m=s;p=[a,b]}}
  if(!p)return null;const r=nuevoReino(w,esp),v=fundar(w,p[0],p[1],r,9);esp.des=1;
  cuento(w,'despierta',{e:'#'+esp.id,v:v.n},3,ix(v.x,v.y));w.m.despiertas=(w.m.despiertas||0)+1;return v;
}
const ROLES=['profeta','inventor','artista','heroe','hereje','viajera','sabia'];
export function persona(w,r,rol){const n={id:w.not.length,n:palabra(r.len)+(az()<.5?' '+palabra(r.len):''),rol,r:r.id,nac:w.anio-18-ent(20),fin:0,q:ent(6),h:[]};w.not.push(n);
  if(w.not.length>240){const p=w.not.findIndex(o=>o.fin&&o.rol!=='fundador');if(p>=0&&p<w.not.length-1)w.not.splice(p,1)}return n}

const VUELTA=[];for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++)VUELTA.push([a,b,Math.hypot(a,b)+((a*7+b*13)&3)*.12]);VUELTA.sort((a,b)=>a[2]-b[2]);
// entre casa y casa queda por dónde caminar
const calle=(v,a,b)=>((a+v.id%3+30)%3===0)||((b+(v.id>>1)%4+40)%4===0&&a);
export function lote(w,v,k){
  if(k===O.PUERTO)return muelle(w,v);const ma=w.esp[v.esp].g[4]>.7;
  for(const[a,b]of VUELTA){const y=v.y+b;if(y<1||y>=AL-1||(a||b)&&calle(v,a,b))continue;const i=ix(v.x+a,y);if(w.ob[i]>=24&&w.ob[i]!==O.TOCON||w.ob[i]===O.RIO||w.ob[i]===O.LAVA||agua(w,i)!==ma)continue;return i}
  return -1;
}
// de una vez: solo cuando llega gente con todo encima (fundar, aterrizar)
export function construir(w,v,k){const i=lote(w,v,k);if(i>=0){w.ob[i]=k;w.veg[i]=Math.min(w.veg[i],40);v.ed.push(i)}return i}
const CASAS={c:[O.CHOZA,O.CHOZA2,O.CASA,O.PIEDRA,O.PIEDRA,O.FABRICA,O.EDIFICIO,O.RASCACIELO,O.CUPULA],m:[O.CHOZA,O.CHOZA2,O.CASA,O.PIEDRA,O.TORRE,O.MAGA,O.MAGA,O.JARDIN,O.PORTAL]};
const casaDe=(r,e)=>{const l=CASAS[r.via==='m'?'m':'c'];const q=Math.max(0,e-(az()<.4?1:0)-(az()<.15?1:0));return q>=5&&az()<.3?O.EDIFICIO:l[q]};
const ESPECIAL=[[O.ALTAR,0],[O.CORRAL,1],[O.PUERTO,1],[O.TEMPLO,2],[O.CASTILLO,3],[O.MOLINO,3],[O.BIBLIO,4],[O.MONUMENTO,4],[O.REACTOR,6],[O.ANTENA,7],[O.COHETE,8]];
const cuantos=v=>Math.min(26,1+Math.floor(Math.log2(1+v.p/5)*2.6));
function obras(w,v,r){
  v.ed=v.ed.filter(i=>w.ob[i]>=24&&w.ob[i]<O.TOCON||w.ob[i]===O.CORRAL);const k0=terminada(w,v);if(k0===O.TEMPLO)w.m.templos=(w.m.templos||0)+1;if(k0===O.MONUMENTO)cuento(w,'monumento',{v:v.n,r:r.n},1,ix(v.x,v.y));if(v.site)return;const e=r.ep,q=cuantos(v),hay=k=>v.ed.some(i=>w.ob[i]===k);
  if(v.ed.length<q){let k=casaDe(r,e);
    if(v.ed.length>2&&az()<.45){const l=ESPECIAL.filter(([o,m])=>m<=e&&!hay(o)&&!(o===O.ALTAR&&e>1)&&!(o===O.TEMPLO&&v.fe<9)&&!(r.via==='m'&&(o===O.REACTOR||o===O.ANTENA||o===O.COHETE))&&!(o===O.CASTILLO&&v.id!==r.cap)&&!(o===O.CORRAL&&!v.ani)&&!(o===O.PUERTO&&muelle(w,v)<0));if(l.length)k=uno(l)[0]}
    proyecto(w,v,lote(w,v,k),k)
  }else if(v.ed.length>q+3){const i=v.ed.pop();w.ob[i]=agua(w,i)?0:O.RUINA}
  else if(az()<.4){const i=uno(v.ed);const o=w.ob[i];if(o>=24&&o<=O.PIEDRA||(o===O.TORRE||o===O.FABRICA)&&e>6){const c=casaDe(r,e);if(c!==o)proyecto(w,v,i,c,1)}else if(o===O.ALTAR&&e>1)proyecto(w,v,i,O.TEMPLO,1)}
}
export function terreno(w){w.due.fill(0);const f=new Float32Array(NC).fill(99);
  for(const v of w.vil){const r=2.2+Math.min(6.5,Math.log2(1+v.p)*.75),c=w.rei[v.r].c;v.rad=r;enRadio(v.x,v.y,r,(i,d)=>{if(d<f[i]&&!(agua(w,i)&&d>r*.6)){f[i]=d;w.due[i]=c}})}}
function capac(w,v,r){let a=0;const ma=w.esp[v.esp].g[4]>.7;enRadio(v.x,v.y,(v.rad||3),i=>{a+=(ma&&agua(w,i)?1:ALIM[w.bio[i]])*(.25+w.veg[i]/170)*(w.tin[i]?0:1)+(w.ob[i]===O.RIO?.4:0)});
  const T=Math.abs(temp(w,ix(v.x,v.y))-tOpt(w.esp[v.esp].g));v.sec=a;v.K=Math.max(r.ep>7?120:2,a*CARGA[r.ep]*.32*lim(1.25-Math.max(0,T-12-r.ep*2.5)*.05,.12,1.25))}

export function anio(w,U){
  const L=w.leyes;if(!w.vil.length){w.m.pob=0;w.m.villas=0;w.m.reinos=0;eventos(w);chispaNatural(w);return}
  const R=vivos(w),por=new Map(R.map(r=>[r.id,[]]));for(const v of w.vil)por.get(v.r)?.push(v);
  w.calla++;
  let pob=0,fe=0,fel=0,maxE=0;
  for(const r of R){const vs=por.get(r.id);if(!vs.length){caer(w,r);continue}
    let p=0;for(const v of vs)p+=v.p;r.p=p;r.nv=vs.length;const enG=Object.keys(r.gue).length;
    // la vía: ciencia, magia o las dos según las leyes
    if(!r.via&&r.ep>=3){r.via=L.magia>L.ciencia||(L.magia===L.ciencia&&L.magia&&az()<r.eth[0])?'m':'c'}
    else if(r.via==='c'&&L.magia>L.ciencia&&az()<.012*(L.magia-L.ciencia)){r.via='m';if(r.ep>=4)cuento(w,'epoca5m',{r:r.n},2,ix(vs[0].x,vs[0].y))}
    const ley=[0,.55,1,1.7][Math.max(r.via==='m'?L.magia:L.ciencia,r.ep<3?1:0)]||0,lid=r.lid;
    let s=0;for(const o of R)if(o!==r&&o.tec>r.tec+8&&(r.rel[o.id]||0)>-20)s=.05;
    r.tec=Math.min(100,r.tec+(.038*(.55+.24*Math.log10(p+10))*ley*(lid&&lid.q===1?1.3:1)*(r.img.duda>20?1.15:1)+s*(ley>0?1:0)));
    const e=epoca(r.tec);if(e>r.ep){r.ep=e;cuento(w,'epoca'+e+(e>4&&r.via==='m'?'m':''),{r:r.n},e>(w.m.epocaMax||0)?3:1,ix(vs[0].x,vs[0].y));w.m.epocaMax=Math.max(w.m.epocaMax||0,e);if(e===4)huevo(w,r,vs[0])}
    if(e>maxE)maxE=e;
    if(r.via!=='m'&&r.ep>=5)w.co+=(r.ep>7?-.03:.055*Math.min(1,p/60000)*(1.4-r.eth[3]));
    const lejos=w.anio%7===r.id%7;
    for(const v of vs){
      if((w.anio+v.id)%8===0)capac(w,v,r);
      const i=ix(v.x,v.y);if(L.hambre)v.p+=v.ham?0:v.p*.045*(1-v.p/Math.max(1,v.K))*(v.f/60);else v.p+=v.p*.03*(1-v.p/(v.K*1.6));
      if(v.ham>1)v.p*=.965;
      if(!L.muerte)v.p+=.02;
      if(v.pes){v.p*=.955;v.pes--;if(!v.pes)cuento(w,'pestefin',{v:v.n},1,i)}
      const T=62+(v.ham?-26:6)-enG*7-(v.pes?18:0)+(v.fe-30)*.12+(lid&&lid.q===2?8:0)-Math.min(14,Math.max(0,vs.length-9)*.6)+r.eth[2]*6;v.f=lim(v.f+(T-v.f)*.08,0,100);
      v.fe=lim(v.fe+(Math.max(3,24-r.ep*2.6+r.eth[0]*10)-v.fe)*.004*Math.max(1,L.voz)+(w.calla>150?-.05:0),0,100);
      if(w.tin[i])v.p*=.9;
      if(v.p<1.6){arruinar(w,v,'abandono');continue}
      if(az()<.55)obras(w,v,r);
      pob+=v.p;fe+=v.fe*v.p;fel+=v.f*v.p;
      if(v.p>v.K*.62&&v.p>14&&w.vil.length<TOPEV&&az()<.04&&(!w.ligero||w.vil.length<40))colonia(w,v,r);
    }
    if(lejos){lideres(w,r,vs);if(vs.length>4&&az()<.1&&R.length<TOPER){const v=vs.reduce((a,b)=>a.f<b.f?a:b);if(v.id!==r.cap&&v.f<56+vs.length*.6)rebelar(w,r,v,vs)}}
    if(r.ep===8&&az()<.03&&U)w.sal=(w.sal||[]).concat(r.id);
  }
  w.m.pob=pob;w.m.villas=w.vil.length;w.m.reinos=vivos(w).length;w.m.fe=pob?fe/pob:0;w.m.fel=pob?fel/pob:0;w.m.epoca=maxE;
  w.co=lim(w.co-.01-w.m.verde*.03,0,9);w.cal+=(w.co-w.cal)*.02;
  if(w.cal>2.5&&!w.av1){w.av1=1;cuento(w,'calor',{},3)}
  diplomacia(w);creencias(w);plegarias(w);eventos(w);chispaNatural(w);
  if(w.anio%4===0)terreno(w);
  w.enPaz=R.some(r=>Object.keys(r.gue).length)?0:(w.enPaz||0)+1;w.m.paz=w.enPaz;
}
function huevo(w,r,v){if(az()<.5)cuento(w,uno(['huevo1','huevo2','huevo3','huevo4','huevo5']),{r:r.n,v:v.n},1,ix(v.x,v.y))}
function caer(w,r){r.vivo=0;for(const o of w.rei){delete o.gue[r.id];delete o.rel[r.id]}cuento(w,'cae',{r:r.n,a:w.anio-r.nac},3);w.m.caidos=(w.m.caidos||0)+1}
export function arruinar(w,v,k){for(const i of v.ed)w.ob[i]=az()<.6&&!agua(w,i)?O.RUINA:0;w.vil=w.vil.filter(o=>o!==v);const r=w.rei[v.r];(w.tum=w.tum||[]).push([Math.round(v.x),Math.round(v.y),v.n,r.n,v.nac,w.anio,k||'abandono',r.ep,r.via]);if(w.tum.length>120)w.tum.shift();if(k)cuento(w,k,{v:v.n,r:r.n},2,ix(v.x,v.y));w.ple=w.ple.filter(p=>p.v!==v.id);
  const q=w.vil.filter(o=>o.r===r.id);if(!q.length){if(r.vivo)caer(w,r)}else if(r.cap===v.id)r.cap=q.reduce((a,b)=>a.p>b.p?a:b).id}
function colonia(w,v,r){
  const esp=w.esp[r.esp],lar=v.far?az()<.75:r.ep>=2&&az()<.45;let m=lar?2:3.2,p=null;
  for(let t=0;t<14;t++){const a=az()*6.283,d=lar?14+az()*30:6+az()*8,x=Math.round(v.x+Math.cos(a)*d),y=Math.round(v.y+Math.sin(a)*d);if(y<4||y>AL-5)continue;const i=ix(x,y);if(w.due[i]&&w.due[i]!==r.c)continue;const s=apto(w,x,y,esp);if(s>m){m=s;p=[x,y]}}
  if(!p)return;if(lar){v.al=Math.max(0,(v.al||0)-4);w.nav.push({x:v.x,y:v.y,ax:v.x,ay:v.y,bx:p[0],by:p[1],r:r.id,t:0,d:dist(v.x,v.y,p[0],p[1])/1.6});v.p*=.8;return}
  // los colonos salen a pie, con sus bultos, y fundan cuando llegan
  const n=v.p*.25;v.p-=n;v.al=Math.max(0,(v.al||0)-3);w.nav.push({x:v.x,y:v.y,ax:v.x,ay:v.y,bx:p[0],by:p[1],r:r.id,t:0,d:dist(v.x,v.y,p[0],p[1]),pie:1,p:Math.max(4,n),fe:v.fe,o:v.id});
}
function lideres(w,r,vs){const l=r.lid;if(l&&!l.fin&&w.anio-l.nac<58+ent(34))return;if(l&&!l.fin){l.fin=w.anio;cuento(w,'muerelider',{n:l.n,r:r.n,a:l.fin-l.nac},1)}
  r.lid=persona(w,r,'lider');if(az()<.35)r.eth=r.eth.map(v=>lim(v+(az()-.5)*.35,0,1));
  if(az()<.5){const rol=uno(ROLES),n=persona(w,r,rol),v=uno(vs);cuento(w,'n_'+rol,{n:n.n,v:v.n,r:r.n},w.rei.length>7&&az()<.75?1:2,ix(v.x,v.y));n.h.push('n_'+rol);n.v=v.n;
    if(rol==='inventor')r.tec=Math.min(100,r.tec+1.2);if(rol==='profeta')v.fe=Math.min(100,v.fe+25);if(rol==='hereje'){v.fe=Math.max(0,v.fe-20);r.img.duda+=4}if(rol==='artista')v.f+=10;if(rol==='sabia')r.tec=Math.min(100,r.tec+.8)}}
export function rebelar(w,r,v,vs){const n=nuevoReino(w,w.esp[r.esp],r);r.rel[n.id]=n.rel[r.id]=-45;v.r=n.id;v.f=66;n.cap=v.id;n.lid=persona(w,n,'heroe');
  for(const o of vs)if(o!==v&&o.id!==r.cap&&dist(o.x,o.y,v.x,v.y)<13&&az()<.6){o.r=n.id;o.f=64}
  terreno(w);cuento(w,'rebelion',{v:v.n,r:r.n,n:n.n,l:n.lid.n},3,ix(v.x,v.y));w.m.rebeliones=(w.m.rebeliones||0)+1;return n}

function diplomacia(w){
  // a quién le salió metal en su tierra y a quién no
  const mt=new Set();for(const k in w.met||{})mt.add(w.due[k]);const falta=(a,b)=>a.ep>=2&&!mt.has(a.c)&&mt.has(b.c);
  const R=vivos(w);if(R.length>1)for(let t=0;t<Math.min(8,R.length);t++){const a=uno(R),b=uno(R);if(a===b)continue;
    const A=w.vil.filter(v=>v.r===a.id),C=w.vil.filter(v=>v.r===b.id);if(!A.length||!C.length)continue;
    let d=1e9;for(const x of A)for(const y of C){const q=dist(x.x,x.y,y.x,y.y);if(q<d)d=q}
    if(d>(12+a.ep*9))continue;let e=0;for(let i=0;i<4;i++)e+=Math.abs(a.eth[i]-b.eth[i]);
    let z=(1.35-e)*3.2-(d<9?2.2:0)+(a.esp===b.esp?1:-1.2)+(az()-.5)*7-(w.leyes.guerra-1)*(a.eth[1]+b.eth[1])*1.5;const cod=falta(a,b)||falta(b,a);if(cod)z-=.9;if(w.pazx>0)z+=3;
    if(!w.leyes.guerra)z=Math.max(1,z);
    const q=lim((a.rel[b.id]||0)+z,-100,100);a.rel[b.id]=b.rel[a.id]=q;
    if(q<-62&&!a.gue[b.id]&&w.leyes.guerra&&az()<.12*w.leyes.guerra)cod?declarar(w,...(falta(a,b)?[a,b]:[b,a]),'guerram'):declarar(w,a,b);
    else if(q>78&&!(a.ali||{})[b.id]&&az()<.15){(a.ali=a.ali||{})[b.id]=1;(b.ali=b.ali||{})[a.id]=1;cuento(w,'alianza',{r:a.n,s:b.n},2);w.m.alianzas=(w.m.alianzas||0)+1}
    else if(q>94&&az()<.05&&(A.length<4||C.length<4)){const[x,y,Y]=A.length<C.length?[b,a,A]:[a,b,C];for(const v of Y)v.r=x.id;y.vivo=0;for(const o of w.rei){delete o.gue[y.id];delete o.rel[y.id]}terreno(w);cuento(w,'union',{r:x.n,s:y.n},3)}
  }
  if(w.pazx>0)w.pazx--;
  for(const a of R)for(const k in a.gue){const b=w.rei[k];if(!b||!b.vivo){delete a.gue[k];continue}if(a.id>b.id)continue;const g=a.gue[k];g.t++;
    if(!w.leyes.guerra||g.t>14+ent(50)||w.pazx>0){paces(w,a,b);continue}
    if(w.eje.length<26)for(const[p,q]of[[a,b],[b,a]])if(az()<.32){const A=w.vil.filter(v=>v.r===p.id&&v.p>7),C=w.vil.filter(v=>v.r===q.id);if(!A.length||!C.length)continue;let m=1e9,o=null,s=null;for(let t=0;t<12;t++){const x=uno(A),y=uno(C),d=dist(x.x,x.y,y.x,y.y);if(d<m){m=d;o=x;s=y}}
      const f=o.p*.22,id=(w.eid=(w.eid||0)+1);if(!reclutar(w,o,{id}))continue;o.p-=f;w.eje.push({id,x:o.x,y:o.y,px:o.x,py:o.y,r:p.id,q:q.id,v:s.id,o:o.id,f})}
    if(a.ep>=6&&b.ep>=6&&(a.via!=='m'||b.via!=='m')&&g.t>8&&w.leyes.guerra>1&&az()<.018)nuclear(w,a,b);
  }
}
export function declarar(w,a,b,k='guerra'){a.gue[b.id]={t:0};b.gue[a.id]={t:0};a.rel[b.id]=b.rel[a.id]=-80;cuento(w,k,{r:a.n,s:b.n},3);w.m.guerras=(w.m.guerras||0)+1;w.guerra0=w.anio}
export function paces(w,a,b){delete a.gue[b.id];delete b.gue[a.id];a.rel[b.id]=b.rel[a.id]=-8;cuento(w,'paz',{r:a.n,s:b.n},2);w.m.paces=(w.m.paces||0)+1;w.eje=w.eje.filter(e=>{if((e.r===a.id&&e.q===b.id)||(e.r===b.id&&e.q===a.id)){const v=w.vil.find(v=>v.id===e.o);if(v)v.p+=e.f;return 0}return 1})}
function nuclear(w,a,b){const vs=w.vil.filter(v=>v.r===b.id);const v=vs.reduce((x,y)=>x.p>y.p?x:y);estallar(w,v.x,v.y,4);cuento(w,'bomba',{r:a.n,v:v.n},3,ix(v.x,v.y));w.cal-=1.5;w.m.bombas=(w.m.bombas||0)+1}
export function estallar(w,x,y,r){golpear(w,x,y,r+2.5,150);crater(w,x,y,r*.7);enRadio(x,y,r+2,(i,d)=>{if(d>r*.5&&w.veg[i]>30)w.fue[i]=4;if(hecho(w.ob[i]))w.ob[i]=agua(w,i)?0:O.RUINA});
  for(const v of[...w.vil]){const d=dist(x,y,v.x,v.y);if(d<r)arruinar(w,v,'borrada');else if(d<r+3)v.p*=.5}
  for(const c of w.cri)if(dist(x,y,c.x,c.y)<r+1)c.x0=1;(w.fx=w.fx||[]).push({k:'bum',x,y,r})}

export function mover(w){ // ejércitos y barcos, en cada latido
  if(w.tick%2)return;for(const e of w.eje)e.id??=(w.eid=(w.eid||0)+1);
  for(const e of w.eje){const v=w.vil.find(o=>o.id===e.v);e.px=e.x;e.py=e.y;if(!v||w.rei[v.r].id!==e.q){e.fin=1;const o=w.vil.find(o=>o.id===e.o);if(o)o.p+=e.f;continue}
    const d=dist(e.x,e.y,v.x,v.y),s=.16+w.rei[e.r].ep*.05;if(d>1.2){e.x+=dx(e.x,v.x)/d*s;e.y+=(v.y-e.y)/d*s;if(e.x<0){e.x+=AN;e.px+=AN}if(e.x>=AN){e.x-=AN;e.px-=AN}continue}
    const a=w.rei[e.r],b=w.rei[e.q],A=e.f*(1+a.tec*.035)*(.7+az()*.6)*(a.val?1.6:1),D=(v.p*.34+3)*(1+b.tec*.035)*(.7+az()*.6)*(v.ed.some(i=>w.ob[i]===O.CASTILLO)?1.4:1)*(v.mur?1.5:1)*(b.val?1.6:1);
    const z=combate(w,e,v,A,D);if(!z)continue;e.fin=1;for(const s of w.gen)if(s.eje===e.id){s.eje=0;if(z>0)s.v=v.id}
    if(z>0){if(az()<.8){const era=v.id===b.cap;v.r=a.id;v.f=38;v.p+=e.f*.4;cuento(w,'toma',{r:a.n,v:v.n,s:b.n},2,ix(v.x,v.y));terreno(w);const q=w.vil.filter(o=>o.r===b.id);if(!q.length)caer(w,b);else if(era){b.cap=q.reduce((x,y)=>x.p>y.p?x:y).id}}else arruinar(w,v,'arrasa')}
    else{if(az()<.4)cuento(w,'resiste',{v:v.n,r:a.n},1,ix(v.x,v.y))}}
  w.eje=w.eje.filter(e=>!e.fin);
  for(const n of w.nav){n.t+=n.pie?.3:.22;const q=Math.min(1,n.t/n.d);n.x=n.ax+dx(n.ax,n.bx)*q;n.y=n.ay+(n.by-n.ay)*q;if(q>=1){n.fin=1;const r=w.rei[n.r];if(n.pie){if(r.vivo&&w.vil.length<TOPEV&&apto(w,n.bx,n.by,w.esp[r.esp])>0){const h=fundar(w,n.bx,n.by,r,n.p);h.fe=n.fe;if(az()<.3)cuento(w,'funda',{v:h.n,r:r.n},1,ix(h.x,h.y))}else{const v=w.vil.find(v=>v.id===n.o);if(v)v.p+=n.p}continue}if(r.vivo&&w.vil.length<TOPEV&&apto(w,n.bx,n.by,w.esp[r.esp])>0){const v=fundar(w,n.bx,n.by,r,6);v.fe=30;const i=ix(v.x,v.y);if(az()<.3&&vivos(w).length<TOPER){const h=nuevoReino(w,w.esp[r.esp],r);v.r=h.id;h.cap=v.id;h.lid=persona(w,h,'lider');terreno(w);cuento(w,'nacereino',{v:v.n,r:r.n,n:h.n},2,i)}else cuento(w,'ultramar',{v:v.n,r:r.n},1,i)}}}
  w.nav=w.nav.filter(n=>!n.fin);
}
// Lo que haces se vuelve su religión: cada acto pesa en la imagen que tienen de ti.
export const MANDATOS={rayo:'m_rayo',lluvia:'m_lluvia',mana:'m_mana',curar:'m_curar',peste:'m_peste',paz:'m_paz',discordia:'m_discordia',meteoro:'m_meteoro',bosque:'m_bosque',senal:'m_senal',terremoto:'m_terremoto',luz:'m_luz',volcan:'m_volcan',calor:'m_calor',frio:'m_frio',chispa:'m_chispa',inspirar:'m_inspirar',silencio:'m_silencio',puente:'m_puente',muralla:'m_muralla',santuario:'m_santuario',estatua:'m_estatua',faro:'m_faro'};
export function sentir(w,k,signo,x,y,rad=9){
  if(!w.leyes.voz)return;let q=0;
  for(const v of w.vil){const d=dist(x,y,v.x,v.y);if(d>rad)continue;q++;const f=(1-d/(rad+1))*w.leyes.voz,r=w.rei[v.r];
    if(signo>0){v.fe=Math.min(100,v.fe+5*f);r.img.grat=Math.min(100,r.img.grat+.8*f);v.f=Math.min(100,v.f+2*f)}
    else if(signo<0){v.fe=Math.min(100,v.fe+3.5*f);r.img.temor=Math.min(100,r.img.temor+1.3*f);v.f=Math.max(0,v.f-4*f)}
    else v.fe=Math.min(100,v.fe+6*f);r.img.duda=Math.max(0,r.img.duda-.6*f);r.ult=k}
  if(q)w.calla=0;return q}
// Una religión se parte: la mitad se queda con unas palabras tuyas y la otra mitad con las demás.
function cisma(w,r){const vs=w.vil.filter(v=>v.r===r.id);if(vs.length<6||r.man.length<3||vivos(w).length>=TOPER||r.cis&&w.anio-r.cis<300)return;const c=vs.find(v=>v.id===r.cap)||vs[0],v=vs.reduce((a,b)=>dist(a.x,a.y,c.x,c.y)>dist(b.x,b.y,c.x,c.y)?a:b);if(v===c)return;
  const n=nuevoReino(w,w.esp[r.esp],r),h=r.man.length>>1;n.man=r.man.slice(h);r.man=r.man.slice(0,h);r.cis=n.cis=w.anio;n.img={temor:r.img.grat,grat:r.img.temor,duda:r.img.duda};n.eth[0]=lim(1-r.eth[0]+.2,0,1);v.r=n.id;n.cap=v.id;n.lid=persona(w,n,'profeta');for(const o of vs)if(o!==v&&o!==c&&dist(o.x,o.y,v.x,v.y)<dist(o.x,o.y,c.x,c.y)){o.r=n.id;o.fe=Math.min(100,o.fe+15)}v.fe=Math.min(100,v.fe+20);r.rel[n.id]=n.rel[r.id]=-30;terreno(w);
  cuento(w,'cisma',{r:r.n,n:n.n,m:'@'+MANDATOS[r.man[0]],o:'@'+MANDATOS[n.man[0]]},3,ix(v.x,v.y));w.m.cismas=(w.m.cismas||0)+1}
function creencias(w){
  for(const r of vivos(w)){if(r.man.length>2&&az()<.0022*w.leyes.voz)cisma(w,r);if(w.calla>120)r.img.duda=Math.min(100,r.img.duda+.12);r.img.temor*=.999;r.img.grat*=.9992;
    const k=w.calla>170?'silencio':r.ult;if(k&&MANDATOS[k]&&!r.man.includes(k)&&r.ep>0&&az()<(r.man.length<5?.05:.012)){if(r.man.length>4)r.man.shift();r.man.push(k);const n=persona(w,r,'profeta');n.h.push(MANDATOS[k]);cuento(w,'mandato',{n:n.n,r:r.n,m:'@'+MANDATOS[k]},3);w.m.mandatos=(w.m.mandatos||0)+1}}}
function plegarias(w){
  w.ple=w.ple.filter(p=>{const v=w.vil.find(v=>v.id===p.v);if(!v)return 0;if(w.anio-p.a>70){v.fe=Math.max(0,v.fe-9);if(w.vec)v.otra=Math.min(100,(v.otra||0)+20);w.rei[v.r].img.duda=Math.min(100,w.rei[v.r].img.duda+3);w.m.calladas=(w.m.calladas||0)+1;return 0}return 1});
  if(w.ple.length>=4||az()>.09||!w.leyes.voz)return;const v=uno(w.vil),r=w.rei[v.r];if(v.fe<8||w.ple.some(p=>p.v===v.id))return;
  let k=v.pes?'curar':v.ham?(az()<.5?'mana':'lluvia'):Object.keys(r.gue).length?'paz':(v.sec||9)<5?'lluvia':az()<.35?'senal':'';if(k)w.ple.push({v:v.id,k,a:w.anio})}
export const ATIENDE={lluvia:'lluvia',mana:'mana',fertil:'mana',curar:'curar',paz:'paz',senal:'senal',luz:'senal',bosque:'lluvia'};
export function atender(w,k,x,y){const q=ATIENDE[k];if(!q)return 0;let n=0;w.ple=w.ple.filter(p=>{const v=w.vil.find(v=>v.id===p.v);if(!v)return 0;if(p.k!==q||dist(x,y,v.x,v.y)>7)return 1;n++;if(v.otra)v.otra=Math.max(0,v.otra-22);v.fe=Math.min(100,v.fe+22);v.f=Math.min(100,v.f+12);w.rei[v.r].img.grat+=5;cuento(w,'atendida',{v:v.n},2,ix(v.x,v.y));(w.fx=w.fx||[]).push({k:'gracias',x:v.x,y:v.y});return 0});w.m.plegarias=(w.m.plegarias||0)+n;return n}
function chispaNatural(w){if(!w.leyes.evo)return;for(const s of w.esp)if(!s.des&&s.pob>7&&s.g[6]>.8&&w.vil.length<TOPEV-4&&vivos(w).length<TOPER&&az()<.12){const c=w.cri.filter(c=>c.s===s.id&&!c.x0);if(!c.length)continue;const o=uno(c);if(despertar(w,s,o.x,o.y))for(const q of c.slice(0,5))q.x0=1}}
function eventos(w){const L=w.leyes;if(!L.azar||az()>.011*L.azar)return;const k=ent(6),x=ent(AN),y=10+ent(AL-20),v=w.vil.length?uno(w.vil):null;
  if(k===0&&v){v.pes=8+ent(10);cuento(w,'peste',{v:v.n},2,ix(v.x,v.y))}
  else if(k===1){for(let t=0;t<30;t++){const i=ix(ent(AN),8+ent(AL-16));if(w.alt[i]>w.mar+62){volcan(w,i&255,i>>8,2.2);cuento(w,'erupcion',{},2,i);break}}}
  else if(k===2&&L.azar>1){estallar(w,x,y,1.6+az()*1.6);cuento(w,'cometa',{},2,ix(x,y))}
  else if(k===3&&v){v.f=100;v.p*=1.12;cuento(w,'edadoro',{v:v.n},2,ix(v.x,v.y))}
  else if(k===4&&v)enRadio(v.x,v.y,8,i=>{w.hu[i]=Math.max(0,w.hu[i]-38)}),cuento(w,'sequia',{v:v.n},1,ix(v.x,v.y));
  else if(k===5&&v)enRadio(v.x,v.y,8,i=>{w.hu[i]=Math.min(255,w.hu[i]+26)}),cuento(w,'lluvias',{v:v.n},1,ix(v.x,v.y))}

// La otra voz: un dios vecino que se asoma a tu mundo y hace milagros a su manera.
// No es un enemigo. Los pueblos escogen a quién oír, y tú decides cómo tratarle.
import{az,ent,uno,lim,palabra,lengua}from'./azar.js';
import{ix,dist,cuento,enRadio,agua}from'./mundo.js';
export const REPOSO=18,RETO=40;
const fx=(w,k,x,y,r=3)=>(w.fx=w.fx||[]).push({k,x,y,r});
const di=(w,k,v={},g=2,o)=>cuento(w,'x_'+k,{n:w.vec.n,...v},g,o?ix(o.x,o.y):-1);
export const suyos=w=>w.vil.filter(v=>v.sig).length;
export function llegar(w,g=ent(4)){w.vec={n:palabra(lengua(),2),g,a:w.anio,rel:0,trato:0,ini:0,hab:w.anio,obro:w.anio,li:0};
  // empieza por el pueblo que menos cree en ti
  const v=w.vil.reduce((a,b)=>a.fe<b.fe?a:b);v.otra=70;v.sig=1;fx(w,'otra',v.x,v.y,6);di(w,'llega',{v:v.n},3,v);return w.vec}
// Cuanta más gente le reza, menos novedad es: nunca se queda sola con el mundo.
const nov=w=>Math.max(0,1-suyos(w)/w.vil.length*1.9);
const oir=(w,v,n)=>{v.otra=lim((v.otra||0)+n,0,100)};
// Cada temperamento ayuda a su modo: cuidar, juzgar, jugar o enseñar.
function obra(w,cu=1){const V=w.vec;if(!w.vil.length)return;const pun=[v=>(v.ham?40:0)+(v.pes?40:0)+100-v.f,v=>100-v.f+(Object.keys(w.rei[v.r].gue).length?40:0),v=>v.f+az()*40,v=>w.rei[v.r].ep*8+az()*50][V.g];
  let m=null,p0=-1;for(let k=0;k<9;k++){const v=uno(w.vil),p=pun(v)+(v.sig?-25:0)+(w.vec.trato===2&&!v.sig?20:0);if(p>p0){p0=p;m=v}}const v=m,r=w.rei[v.r],nv=nov(w);
  if(V.g===0){v.p*=1.05;v.ham=0;v.pes=0;v.f=Math.min(100,v.f+8);enRadio(v.x,v.y,4,i=>{w.hu[i]=Math.min(255,w.hu[i]+14)})}
  else if(V.g===1){r.val=1;v.f=Math.max(0,v.f-5);enRadio(v.x+3,v.y,1,i=>{if(w.veg[i]>60&&!agua(w,i))w.fue[i]=2})}
  else if(V.g===2){v.f=Math.min(100,v.f+16);enRadio(v.x,v.y,5,i=>{if(!agua(w,i)&&!w.tin[i])w.veg[i]=Math.min(255,w.veg[i]+60)})}
  else r.tec=Math.min(100,r.tec+.9);
  for(const o of w.vil){const d=dist(v.x,v.y,o.x,o.y);if(d<9)oir(w,o,(44-d*3)*(1.2-o.fe/170)*(V.trato===1?.5:1)*nv)}
  fx(w,'otra',v.x,v.y,4);if(cu)di(w,'a'+V.g,{v:v.n},1,v)}
function contar(w){const V=w.vec,nv=nov(w);for(const v of w.vil){if(!v.otra)continue;v.otra=Math.max(0,v.otra-(v.sig?.16:.3));
    if(!v.sig&&v.otra>46){v.sig=1;di(w,'sigue',{v:v.n},1,v)}else if(v.sig&&v.otra<22){v.sig=0;di(w,'vuelve',{v:v.n},1,v)}
    // la palabra corre entre vecinos
    if(v.sig&&az()<.03){const o=uno(w.vil);if(dist(o.x,o.y,v.x,v.y)<16)oir(w,o,24*(1.1-o.fe/130)*nv)}
    if(v.sig){if(V.trato===1){v.f=Math.min(100,v.f+.6);v.fe=Math.min(100,v.fe+.2)}else v.fe=Math.max(6,v.fe*.988)}}
  // dos reinos con dioses distintos se miran mal, salvo que los dioses se lleven bien
  if(w.anio%6===0){const c=new Map();for(const v of w.vil){const q=c.get(v.r)||[0,0];q[0]++;if(v.sig)q[1]++;c.set(v.r,q)}const R=[...c];for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++){const p=w.rei[R[a][0]],q=w.rei[R[b][0]],s=R[a][1][1]*2>R[a][1][0],t=R[b][1][1]*2>R[b][1][0];if(s===t||p.gue[q.id])continue;const z=V.trato===1?2:V.rel>30?.5:-2;p.rel[q.id]=q.rel[p.id]=lim((p.rel[q.id]||0)+z,-100,100)}}}
export function vecindad(w,U){const L=w.leyes.vecino,V=w.vec;if(!L)return;
  if(!V){if(w.vil.length>13&&w.anio>250&&w.anio-(w.vecX||-999)>400&&(U.modo!=='historia'||U.niv>=55)&&az()<.006*L)llegar(w);return}
  if(!w.vil.length){w.vec=null;w.vecX=w.anio;return}
  if(w.anio-V.obro>=[0,16,10,6][L]*(V.trato===1?1.5:V.trato===2?.7:1)&&az()<.35){V.obro=w.anio;for(let k=0;k<1+w.vil.length/22;k++)obra(w,!k)}
  contar(w);
  if(V.trato===2&&w.anio-V.hab>=RETO){const n=suyos(w),gana=n<=V.ini*.8||n*5<=w.vil.length;V.trato=0;V.hab=w.anio;V.li=4;V.rel=lim(V.rel+(gana?18:6),-100,100);if(gana){U.des+=10;w.m.retos=(w.m.retos||0)+1;for(const v of w.vil)oir(w,v,-14)}else for(const v of w.vil)v.fe=Math.max(0,v.fe-7);di(w,gana?'gana':'pierde',{},3)}}
// Lo que el jugador puede hacer. «puede» explica por qué no, para mostrarlo en el botón.
export const puede=(w,k)=>{const V=w.vec,e=V.hab+REPOSO-w.anio;if(V.trato===2)return false;if(k==='adios')return V.trato===1&&w.anio-V.hab>=60||suyos(w)===0;if(V.trato===1)return false;if(k==='pacto')return V.rel>=45;return e<=0||V.li===0&&V.hab===V.a};
export function tratar(w,k){const V=w.vec;if(!V||!puede(w,k))return false;V.hab=w.anio;
  if(k==='saludo'){V.rel=lim(V.rel+[20,12,17,16][V.g],-100,100);V.li=1}
  else if(k==='pacto'){V.trato=1;V.li=2;w.m.pactos=(w.m.pactos||0)+1;for(const v of w.vil)v.f=Math.min(100,v.f+8);di(w,'pacto',{},3)}
  else if(k==='reto'){V.trato=2;V.ini=suyos(w);V.li=3;V.rel=lim(V.rel-[14,2,4,8][V.g],-100,100);di(w,'reto',{},3)}
  else if(k==='adios'){di(w,'adios',{},3);const c={n:V.n,g:V.g};for(const v of w.vil)v.otra=v.sig=0;w.vec=null;w.vecX=w.anio;return c}
  return true}
// Un milagro tuyo hace que te vuelvan a oír a ti.
export function recordar(w,x,y,rad,f=1){if(!w.vec)return;for(const v of w.vil)if(v.otra&&dist(x,y,v.x,v.y)<=rad)oir(w,v,-22*f)}
export function sanarVec(w){w.leyes.vecino??=1;const V=w.vec;if(!V||typeof V!=='object'){w.vec=null;return}const n=k=>Number.isFinite(+V[k])?+V[k]:0;w.vec={n:String(V.n||'').slice(0,18),g:n('g')&3,a:n('a'),rel:lim(n('rel'),-100,100),trato:n('trato')&3,ini:n('ini'),hab:n('hab'),obro:n('obro'),li:lim(n('li')|0,0,5)}}

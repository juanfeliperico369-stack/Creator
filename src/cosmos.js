// El universo: los mundos, el tiempo, el Aliento, los niveles y la partida guardada.
import{az,ent,uno,lim,palabra,lengua}from'./azar.js';
import{crearMundo,celdas,capas,CAPAS,NC,ix,agua,TIPOS,cuento,rehacerBiomas,fijarSeq,AN,AL,O,dist}from'./mundo.js';
import{vivir,censo,especieDe,criatura}from'./vida.js';
import{anio,mover,nuevoReino,fundar,vivos,terreno,epoca,construir}from'./pueblos.js';
import{caidas,tinta,PODERES}from'./poderes.js';
import{NIVELES,CUENTA,HITOS,DE_FABRICA,TODO,nivelInfinito,precio}from'./historia.js';
export const MAXM=9;
export let U=null;
export const usar=u=>{U=u};
export function lugar(i){i+=1;const a=i*2.39996+.6,r=2.5*Math.sqrt(i);return[Math.cos(a)*r,Math.sin(a)*r]}
export function nuevo(modo,todo){
  const u={v:1,modo,mundos:[],foco:0,al:60,niv:1,xp:0,des:0,hit:{},tengo:Object.fromEntries((todo?TODO():DE_FABRICA).map(k=>[k,1])),c:{},base:{},meta:null,vista:{e:'tinta',m:'mano',u:'tinta',c:'noche',q:'silencio',i:0},fin:'',jug:0,cre:Date.now(),frac:0,ex:[]};
  usar(u);anadir(modo==='historia'?'blanco':'templado',palabra(lengua(),2));empezarNivel(u);return u;
}
export function anadir(tipo,nombre,extra){if(U.mundos.length>=MAXM)return null;const w=crearMundo(tipo,nombre||palabra(lengua(),2),undefined,extra),us=new Set(U.mundos.map(m=>m.lug));let l=0;while(us.has(l))l++;w.lug=l;w.aro='nada';w.pos=lugar(l);if(/^medell[ií]n$/i.test(w.n)){w.tem=17;w.prim=1;rehacerBiomas(w)}U.mundos.push(w);suma('crear');return w}
export const suma=(k,n=1)=>{U.c[k]=(U.c[k]||0)+n};
export const tiene=k=>!!U.tengo[k];
export const aliMax=()=>60+Math.min(100,U.niv)*1.4;

// ── tiempo ──
function latido(w){w.tick++;celdas(w);vivir(w);if(w.vil.length||w.eje.length||w.nav.length)mover(w);if(w.caen||w._dil)caidas(w);
  if(w.tick%10===0){w.anio++;censo(w);anio(w,U);if(w.leyes.tinta&&az()<.004*w.leyes.tinta)tinta(w,ent(AN),10+ent(AL-20),2);if(w.sal){for(const r of w.sal)zarpar(w,r);w.sal=null}}}
export function avanzar(n){const f=U.mundos[U.foco];for(let k=0;k<n;k++){if(f)latido(f);U.frac++;const o=U.mundos[U.frac%Math.max(4,U.mundos.length)];if(o&&o!==f){o.ligero=1;latido(o)}}if(f)f.ligero=0;
  for(const w of U.mundos)if(w.roto&&++w.roto>40){U.mundos.splice(U.mundos.indexOf(w),1);U.foco=Math.min(U.foco,U.mundos.length-1);U.ex.push(w.lug);suma('rotos')}}
export function respirar(s){let g=.9;for(const w of U.mundos)g+=(w.m.fe||0)*.012+Math.min(.5,(w.m.especies||0)*.04);U.al=U.modo==='libre'?aliMax():Math.min(aliMax(),U.al+g*s);U.jug+=s}
function zarpar(w,id){
  const r=w.rei[id];if(!r?.vivo)return;const d=U.mundos.filter(m=>m!==w&&m.vil.length<30);if(!d.length)return;const m=uno(d),o=w.esp[r.esp];
  for(let t=0;t<200;t++){const x=ent(AN),y=14+ent(AL-28),i=ix(x,y),ma=o.g[4]>.7;if(agua(m,i)!==ma&&m.mar>0||m.due[i]||m.ob[i]===O.LAVA||m.tin[i])continue;if(m.vil.some(v=>dist(x,y,v.x,v.y)<7))continue;
    let e=m.esp.find(s=>s.or===w.id+':'+o.id);if(!e){e={...o,id:m.esp.length,g:[...o.g],pad:0,or:w.id+':'+o.id,des:1,pob:0,fin:0};if(o.k)e.k=o.k;m.esp.push(e)}
    let q=vivos(m).find(k=>k.madre===w.id+':'+r.id);if(!q){if(vivos(m).length>18)return;q=nuevoReino(m,e,{...r});q.tec=Math.max(r.tec-3,83);q.ep=epoca(q.tec);q.madre=w.id+':'+r.id;q.lid=null}
    const v=fundar(m,x,y,q,60);v.fe=20;construir(m,v,O.CUPULA);construir(m,v,O.COHETE);
    cuento(w,'zarpa',{r:r.n,w:m.n},3);cuento(m,'llega',{r:q.n,v:v.n,w:w.n},3,ix(x,y));suma('colonias');(U.fx=U.fx||[]).push({de:w.id,a:m.id,t:0});return}
}
// ── metas ──
const mx=f=>U.mundos.reduce((a,w)=>Math.max(a,f(w)||0),0),sm=f=>U.mundos.reduce((a,w)=>a+(f(w)||0),0);
export const nombreRei=w=>vivos(w);
export function cuantoLlevo(k,x){
  switch(k){
    case'usar':return sm(w=>w.m.act[x])+(U.c['ido_'+x]||0);
    case'tierra':return mx(w=>w.m.tierra)*100;case'verde':return mx(w=>w.m.verde)*100;
    case'especies':return mx(w=>w.m.especies);case'bichos':return mx(w=>w.m.bichos);
    case'nuevas':case'plegarias':case'mandatos':case'despiertas':case'paces':case'alianzas':case'templos':return sm(w=>w.m[k]);
    case'villas':return mx(w=>w.m.villas);case'reinos':return mx(w=>w.m.reinos);case'pob':return sm(w=>w.m.pob);
    case'epoca':return mx(w=>w.m.epoca);case'fe':return mx(w=>w.m.villas>1?w.m.fe:0);case'fel':return mx(w=>w.m.villas>1?w.m.fel:0);
    case'paz':return mx(w=>w.m.reinos>1?w.m.paz:0);case'calla':return mx(w=>w.m.villas?w.calla:0);
    case'anios':return sm(w=>w.anio);case'mundos':return U.mundos.filter(w=>w.cri.length+w.vil.length>0).length;
    case'crear':case'colonias':case'leer':return U.c[k]||0;
    case'ley':return U.mundos.some(w=>w.leyes[x]===U.meta[1])?U.meta[1]:0;
    case'magos':return U.mundos.some(w=>vivos(w).some(r=>r.via==='m'&&r.ep>=5))?1:0;
    case'ambos':return U.mundos.some(w=>{const v=vivos(w);return v.some(r=>r.via==='m')&&v.some(r=>r.via==='c')})||(U.mundos.some(w=>vivos(w).some(r=>r.via==='m'))&&U.mundos.some(w=>vivos(w).some(r=>r.via==='c')))?1:0;
    case'calma':return U.mundos.some(w=>w.m.epoca>=6&&w.cal<=U.meta[1]&&w.m.villas>5)?U.meta[1]:0;
    case'tinta':return U.tin0&&U.mundos.every(w=>!(w.m.tinta>0))&&(U.jug-U.tin0>12)?U.meta[1]:0;
    case'final':return U.fin?1:0}
  return 0}
export function empezarNivel(u=U){const m=u.niv<=100?NIVELES[u.niv-1]:(u.inf&&u.inf.n===u.niv?u.inf.m:(u.inf={n:u.niv,m:nivelInfinito(u.niv,u.meta?.[0])}).m);u.meta=m;u.base=CUENTA.has(m[0])?cuantoLlevo(m[0],m[2]):0;u.tin0=0;
  if(m[0]==='tinta'){const l=u.mundos.filter(w=>w.m.tierra>0).sort((a,b)=>(b.m.pob||0)-(a.m.pob||0)).slice(0,m[1]);for(const w of l){let i=0,t=0;do i=ent(NC);while((agua(w,i)||(i>>8)<14||(i>>8)>AL-14)&&t++<300);tinta(w,i&255,i>>8,3+m[1]);w.m.tinta=.01;cuento(w,'borron',{},3,i)}u.tin0=u.jug||.01}
  u.listo=0}
export function progreso(){const m=U.meta;let v=cuantoLlevo(m[0],m[2]);if(CUENTA.has(m[0]))v-=U.base;return[lim(v,0,m[1]),m[1]]}
export function pasarNivel(){const p=NIVELES[U.niv-1]?.[3]||'';if(p&&p[0]!=='x')U.tengo[p]=1;U.des+=10;U.al=aliMax();U.niv++;empezarNivel();return p}
export function revisarHitos(){const n=[];HITOS.forEach((h,i)=>{if(!U.hit[i]&&cuantoLlevo(h[0],h[2])>=h[1]){U.hit[i]=1;U.des+=15;n.push(i)}});return n}
export function comprar(id){const p=precio(id);if(U.tengo[id]||U.des<p)return false;U.des-=p;U.tengo[id]=1;return true}
export function olvidar(w){for(const k in w.m.act)U.c['ido_'+k]=(U.c['ido_'+k]||0)+w.m.act[k];const i=U.mundos.indexOf(w);U.mundos.splice(i,1);U.foco=lim(U.foco,0,U.mundos.length-1)}

// ── guardar ──
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8190)s+=String.fromCharCode(...a.subarray(i,i+8190));return btoa(s)};
const de64=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const NO=new Set(['due','bio','fx','luz','_t','_v','_k','_h','sal','pos','ligero']);
export function empacar(u=U){return JSON.stringify({...u,fx:undefined,mundos:u.mundos.map(w=>{const o={};for(const k in w)if(!NO.has(k)&&!CAPAS.includes(k))o[k]=w[k];o.cri=w.cri.filter(c=>!c.x0).map(c=>[c.x,c.y,Math.round(c.e),Math.round(c.a),c.s,...c.g.map(v=>Math.round(v*999))]);o.L=CAPAS.map(k=>b64(new Uint8Array(w[k].buffer)));return o})})}
export function desempacar(t){const u=JSON.parse(t);if(!u||u.v!==1||!Array.isArray(u.mundos)||!u.tengo)throw Error('partida');
  u.mundos=u.mundos.slice(0,MAXM).map(o=>{const w=o,L=o.L;delete w.L;capas(w);CAPAS.forEach((k,i)=>{new Uint8Array(w[k].buffer).set(de64(L[i]).subarray(0,NC))});w.cri=o.cri.map(c=>({x:c[0],y:c[1],px:c[0],py:c[1],e:c[2],a:c[3],s:c[4],g:c.slice(5).map(v=>v/999),v:0}));w.pos=lugar(w.lug);fijarSeq(w.id+1);rehacerBiomas(w);terreno(w);
    for(const r of w.rei)if(r.lid)r.lid=w.not.find(n=>n.id===r.lid.id&&n.n===r.lid.n)||r.lid;return w});return u}

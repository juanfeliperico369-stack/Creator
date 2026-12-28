// Un jugador automático recorre los cien niveles y anota cuántos segundos de juego toma cada uno.
// Uso: node pruebas/niveles.mjs [semilla] [segundos máximos de reloj]
import{sembrarAzar,az,ent}from'../src/azar.js';import*as M from'../src/mundo.js';import{SEMILLAS}from'../src/vida.js';import{PODERES,obrar}from'../src/poderes.js';import{vivos}from'../src/pueblos.js';import*as C from'../src/cosmos.js';
const sem=+process.argv[2]||1,lim=(+process.argv[3]||55)*1000,T0=performance.now();sembrarAzar(sem);
const u=C.nuevo('historia',false),W=()=>u.mundos[u.foco],P=k=>C.tiene('p:'+k),semi=()=>Object.keys(SEMILLAS).filter(k=>C.tiene('s:'+k));
const hacer=(w,k,x,y,s)=>{if(!P(k)||u.al<PODERES[k][1])return false;const r=obrar(w,k,x,y,0,s);if(r)u.al-=PODERES[k][1];return r};
const tierra=w=>{for(let t=0;t<60;t++){const x=ent(256),y=26+ent(76);if(!M.agua(w,M.ix(x,y)))return[x,y]}return[128,58]};
const costa=w=>{for(let t=0;t<200;t++){const x=ent(256),y=24+ent(80);if(M.agua(w,M.ix(x,y))&&!M.agua(w,M.ix(x+4,y)))return[x,y]}return[128,58]};
const villa=w=>w.vil.length?w.vil[ent(w.vil.length)]:null,sembrar=w=>{const l=semi(),s=l[ent(l.length)],[x,y]=SEMILLAS[s].g[4]>.7?[ent(256),30+ent(70)]:tierra(w);return hacer(w,'siembra',x,y,s)};
const pensante=w=>{const l=semi().filter(s=>SEMILLAS[s].p&&!w.vil.some(v=>w.esp[v.esp].k===s));const s=l[ent(l.length)];return s&&hacer(w,'siembra',ent(256),30+ent(70),s)};
let esp=0;
function jugar(k,n,x){const w=W();let v;esp=1;
  // lo que haría cualquiera: contestar plegarias y mantener viva la vida
  if(w.ple.length&&az()<.5&&!['calla'].includes(k)){const p=w.ple[0];v=w.vil.find(q=>q.id===p.v);if(v&&hacer(w,p.k,v.x,v.y))return}
  switch(k){
    case'usar':{const[a,b]=tierra(w);v=villa(w);return hacer(w,x,...(v&&PODERES[x][0]==='gente'?[v.x,v.y]:[a,b]),semi()[0])||(!v&&pensante(w))}
    case'tierra':return hacer(w,'subir',...costa(w));
    case'verde':{const[a,b]=tierra(w);return hacer(w,'bosque',a,b)}
    case'bichos':case'especies':case'nuevas':return sembrar(w);
    case'despiertas':{const q=u.mundos[ent(u.mundos.length)];if(q!==w&&pensante(q))return}return pensante(w)||(P('chispa')&&w.cri.length&&hacer(w,'chispa',w.cri[0].x,w.cri[0].y));
    case'leer':C.suma('leer');return;
    case'ley':w.leyes[x]=n;return;
    case'epoca':v=villa(w);return v?hacer(w,'inspirar',v.x,v.y):pensante(w);
    case'magos':case'ambos':if(C.tiene('l:magia'))w.leyes.magia=3;return hacer(w,'inspirar',...(v=villa(w))?[v.x,v.y]:[0,60]);
    case'crear':{if(u.mundos.length<C.MAXM)C.anadir('templado');return}
    case'mundos':{const l=u.mundos.find(q=>!q.cri.length&&!q.vil.length);if(l){u.foco=u.mundos.indexOf(l);sembrar(l);u.foco=0;return}if(u.mundos.length<C.MAXM)C.anadir('templado');return}
    case'mandatos':case'fe':v=villa(w);return v&&hacer(w,['lluvia','bosque','senal','curar','rayo','profeta'][ent(6)],v.x,v.y);
    case'reinos':v=villa(w);return v?hacer(w,P('discordia')?'discordia':'siembra',v.x,v.y,'humano'):pensante(w);
    case'paces':return hacer(w,'paz',9,60);
    case'fel':v=villa(w);return v&&hacer(w,'mana',v.x,v.y);
    case'calma':{const[a,b]=tierra(w);return hacer(w,'bosque',a,b)}
    case'villas':case'pob':if(!w.vil.length)return pensante(w);v=villa(w);return hacer(w,az()<.5?'fertil':'mana',v.x,v.y);
    case'tinta':for(const q of u.mundos)for(let i=0;i<M.NC;i+=3)if(q.tin[i])return hacer(q,'luz',i&255,i>>8);
  }}
const S=[],nota=[];let s=0;
while(u.niv<=100){const[k,n,x]=u.meta;s=0;const a0=W().anio;
  for(;;){if(k==='final')break;const[a,b]=C.progreso();if(a>=b)break;if(performance.now()-T0>lim){nota.push(`sin tiempo de reloj en el nivel ${u.niv}`);break}if(s>=1200){nota.push(`TOPE nivel ${u.niv} ${k} ${n} ${x||''}: ${a.toFixed(1)}/${b} · mundo ${u.foco} ${W().tipo} bichos ${W().cri.length} vivas ${W().m.especies} total ${W().esp.length} evo ${W().leyes.evo} pobs ${W().esp.filter(e=>e.pob).map(e=>e.pob+(e.des?'d':'')).join()} verde ${W().m.verde.toFixed(2)} cal ${W().cal.toFixed(1)} mandatos ${W().rei.filter(r=>r.vivo).map(r=>r.man.length).join('')}`);break}
    jugar(k,n,x);const v=['usar','tierra','verde'].includes(k)?10:80;C.avanzar(v);C.respirar(1);s++}
  if(nota.at(-1)?.startsWith('sin'))break;S.push([u.niv,k,n,x||'',s,W().anio-a0,W().vil.length,Math.round(W().m.pob||0)]);if(k==='final')break;C.pasarNivel()}
console.log(`semilla ${sem}: ${S.length} niveles, ${Math.round(S.reduce((a,b)=>a+b[4],0)/60)} minutos a velocidad ×8 al esperar`);console.log(S.map(r=>r.join(' ')).filter(r=>process.argv[4]||+r.split(' ').at(-4)>=60||+r.split(' ').at(-4)===0).join('\n'));console.log(nota.join('\n'));

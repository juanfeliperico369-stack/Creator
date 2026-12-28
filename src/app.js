// La interfaz y el ciclo del juego.
import{lim,az,ent}from'./azar.js';
import{AN,AL,NC,ix,TIPOS,O,agua,temp,dist}from'./mundo.js';
import{SEMILLAS}from'./vida.js';
import{vivos,MANDATOS}from'./pueblos.js';
import{PODERES,CATS,obrar}from'./poderes.js';
import*as H from'./historia.js';
import*as C from'./cosmos.js';
import{Pintor}from'./pintor.js';
import{criaturaImg,genteImg,colRei}from'./dibujos.js';
import{ico,icoLienzo,nona,escena}from'./iconos.js';
import{S,son,despertarSonido,componer,ambiente,volumen,callar}from'./sonido.js';
import{t,crudo,num,idiomas,ponerIdioma,codigo,agregarIdioma}from'./textos.js';
import en from'./idiomas/en.js';import fr from'./idiomas/fr.js';import pt from'./idiomas/pt.js';import it from'./idiomas/it.js';import ru from'./idiomas/ru.js';import ja from'./idiomas/ja.js';import zh from'./idiomas/zh.js';import hi from'./idiomas/hi.js';
for(const[k,v]of Object.entries({en,fr,pt,it,ru,ja,zh,hi}))agregarIdioma(k,v);
const CFG=__CFG__,VER=__VER__,PUE=window.Puente||null;
const TODO=CFG.canal!=='gratis',$=s=>document.querySelector(s),ui=$('#ui'),c2=$('#c2');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AJ={idioma:'',texto:1,contraste:0,quieto:matchMedia('(prefers-reduced-motion:reduce)').matches?1:0,musica:.5,efectos:.7,vibrar:1,calidad:1,nombres:1,zurdo:0,lento:0,lector:0};
try{Object.assign(AJ,JSON.parse(localStorage.getItem('gote.ajustes')||'{}'))}catch{}
const guardarAj=()=>{try{localStorage.setItem('gote.ajustes',JSON.stringify(AJ))}catch{}};
let P=null,U=null,vel=1,acu=0,frac=0,jugando=false,hoja=null,dialogo=null,cat='tierra',poder='',sem='lanudo',tam=0,cur=null,mira=false,vuelo=null,hayGuardada=false,ultSave=0,visto=null,avisos=[];

// ── guardado: IndexedDB y, si no se puede, memoria corta ──
const bd=()=>new Promise((s,n)=>{const r=indexedDB.open('gote',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
const op=async(m,f)=>{const d=await bd();return new Promise((s,n)=>{const q=f(d.transaction('p',m).objectStore('p'));q.onsuccess=()=>s(q.result);q.onerror=()=>n(q.error)})};
const apretar=async t=>typeof CompressionStream==='undefined'?t:new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
const estirar=async b=>typeof b==='string'?b:new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).text();
let guardando=false;
async function guardar(){if(!U||guardando||!jugando)return;guardando=true;ultSave=performance.now();try{await op('readwrite',await(async()=>{const d=await apretar(C.empacar());return s=>s.put(d,'partida')})())}catch{}guardando=false}
async function leerGuardada(){try{const b=await op('readonly',s=>s.get('partida'));return b?C.desempacar(await estirar(b)):null}catch{return null}}

// ── ayudas ──
const F=()=>U.mundos[U.foco];
const nomEsp=e=>e?(e.n||(e.k?t('s_'+e.k):'')):'—';
const nomPremio=p=>{const k=p[0],x=p.slice(2);return k==='p'?t(x):k==='i'?crudo('ti')[+x]:t(k+'_'+x)};
const vb=ms=>{if(AJ.vibrar)try{PUE?.vibrar?PUE.vibrar(ms):navigator.vibrate?.(ms)}catch{}};
const decir=(w,c)=>{const v={};for(const k in c.v){const x=c.v[k];v[k]=typeof x==='string'&&x[0]==='#'?nomEsp(w.esp[+x.slice(1)]):typeof x==='string'&&x[0]==='@'?t(x.slice(1)):typeof x==='number'?num(x):x}return t('c_'+c.k,v)};
const epo=r=>crudo(r.via==='m'?'epm':'ep')[r.ep];
const metaTxt=(m=U.meta)=>{const[k,n,x]=m;let X='',N=num(n);if(k==='usar')X=t(x);if(k==='epoca')X=crudo('ep')[n];if(k==='ley'){X=t('l_'+x);N=t(H.LEYES[x]===1?(n?'si':'no'):'g'+n)}return t('o_'+k,{n:N,x:X,y:N})};
const urlDe=new Map(),imgDe=c=>{let u=urlDe.get(c);if(!u)urlDe.set(c,u=c.toDataURL());return u};
const espImg=e=>imgDe(criaturaImg(e,0)),semImg=k=>espImg({...SEMILLAS[k],mag:SEMILLAS[k].mag});
const PIDE={lluvia:'lluvia',tierra:'subir',verde:'bosque',bichos:'siembra',especies:'siembra',despiertas:'siembra',plegarias:'',tinta:'luz',nuevas:'chispa',villas:'fertil',paces:'paz',fe:'senal',mandatos:'lluvia',epoca:'inspirar',reinos:'discordia',calma:'bosque',fel:'mana',mundos:'siembra'};
const pideDe=()=>U.modo==='historia'&&U.meta?(U.meta[0]==='usar'?U.meta[2]:PIDE[U.meta[0]]||''):'';

// ── piezas fijas de la pantalla ──
function armar(){
  ui.className=AJ.zurdo?'izq':'';ui.innerHTML=`
  <div class="alto"><button class="placa" data-a="hoja:mundo"><b id="hN"></b><span id="hA"></span></button><div class="al" role="meter" aria-label="${t('aliento')}"><i id="hB"></i><span>${t('aliento')}&nbsp;<b id="hT"></b></span></div><button class="cua" data-a="hoja:menu" aria-label="${t('ajustes')}">${ico('ajustes')}</button></div>
  <button class="meta" id="meta" data-a="meta"></button>
  <div class="lado"><button class="cua" data-a="cosmos" aria-label="${t('cosmos')}">${ico('cosmos')}</button><button class="cua" data-a="hoja:cronica" aria-label="${t('cronica')}">${ico('cronica')}</button><button class="cua" data-a="hoja:leyes" aria-label="${t('leyes')}">${ico('leyes')}</button><button class="cua" data-a="lente" aria-label="${t('lentes')}">${ico('lentes')}</button></div>
  <div class="avisos" id="avisos"></div>
  <div class="bajo" id="bajo"></div>`;pintarBajo();pintarMeta();avisos=[]}
let anteBajo='';
function pintarBajo(){const b=$('#bajo');if(!b)return;const pide=pideDe(),pl=$('.pods'),sx=pl?pl.scrollLeft:0;
  const ps=cat==='mirar'?[]:Object.keys(PODERES).filter(k=>PODERES[k][0]===cat&&C.tiene('p:'+k)),ss=Object.keys(SEMILLAS).filter(k=>C.tiene('s:'+k));
  const h=`<div class="sec" role="toolbar"><button data-a="mirar" aria-pressed="${!poder}">${ico('mirar')}<span class="${innerWidth<430?'solo-lector':''}">${t('mirar')}</span></button>${CATS.filter(c=>Object.keys(PODERES).some(k=>PODERES[k][0]===c&&C.tiene('p:'+k))).map(c=>`<button data-a="cat:${c}" aria-pressed="${cat===c}" aria-label="${t('cat_'+c)}">${ico(c==='vida'?'vida':c)}<span class="${innerWidth<620?'solo-lector':''}">${t('cat_'+c)}</span></button>`).join('')}<button class="v ${vel?'on':''}" data-a="vel" aria-label="${t('velocidad')}: ${vel?'×'+vel:t('pausa')}">${ico(vel?'v'+vel:'pausa')}</button></div>
  <div class="pods">${ps.map(k=>k==='siembra'?ss.map(s=>`<button class="pod ${pide==='siembra'?'pide':''}" data-a="sem:${s}" aria-pressed="${poder==='siembra'&&sem===s}"><small>${PODERES[k][1]}</small><img src="${semImg(s)}" alt=""><span>${t('s_'+s)}</span></button>`).join(''):`<button class="pod ${pide===k?'pide':''}" data-a="pod:${k}" aria-pressed="${poder===k}"><small>${PODERES[k][1]}</small>${ico(k)}<span>${t(k)}</span></button>`).join('')}</div>
  <div class="sub"><span>${poder?t('d_'+poder):t('mirarD')}</span>${poder&&PODERES[poder][2]?`<label>${t('tamano')}<input type="range" min="-3" max="7" value="${tam}" data-i="tam"></label>`:''}</div>`;
  if(h!==anteBajo||!b.firstChild){b.innerHTML=anteBajo=h;$('.pods').scrollLeft=sx}}
let metaChica=false;
function pintarMeta(){const m=$('#meta');if(!m)return;if(U.modo!=='historia'&&U.niv<=100){m.hidden=true;return}m.hidden=false;const[a,b]=C.progreso(),n=U.niv,q=crudo('nv')[(n-1)%100].split('|');m.className='meta'+(metaChica?' chica':'');
  const h=`<b>${n}. ${esc(q[0])}</b><em>${esc(q[1])}</em><span>${esc(metaTxt())}${b>1?` (${num(Math.floor(a))}/${num(b)})`:''}</span><div class="ba"><i style="transform:scaleX(${(a/b).toFixed(3)})"></i></div>`;if(m._h!==h)m.innerHTML=m._h=h}
let hAnt='';
function pintarAlto(){const w=F(),e=$('#hN');if(!w||!e)return;const R=w.m.villas?crudo('ep')[w.m.epoca||0]:'',s=[w.n,t('anio',{n:num(w.anio)})+(R?' · '+R:''),Math.floor(U.al)].join('|');if(s===hAnt&&e.textContent)return;hAnt=s;e.textContent=w.n;$('#hA').textContent=t('anio',{n:num(w.anio)})+(R?' · '+R:'');$('#hT').textContent=U.modo==='libre'?'∞':Math.floor(U.al);$('#hB').style.transform=`scaleX(${U.al/C.aliMax()})`}
function avisar(txt,cls='',f){const a=$('#avisos');if(!a)return;const b=document.createElement('button');b.className='aviso '+cls;b.innerHTML=txt;if(f)b.onclick=f;a.append(b);while(a.children.length>3)a.firstChild.remove();setTimeout(()=>b.remove(),cls==='g'?6500:4600)}
let ultNo='';const nope=k=>{if(ultNo===k&&$('#avisos')?.children.length)return;ultNo=k;avisar(esc(t(k)));son('no')};
function novedades(){const w=F();if(!w)return;const l=w.cro;if(visto===null||visto.w!==w){visto={w,c:l[l.length-1]};return}let i=l.length-1,n=[];while(i>=0&&l[i]!==visto.c&&n.length<30)n.unshift(l[i--]);if(!n.length)return;visto.c=l[l.length-1];
  const q=n.filter(c=>c.g>=2).slice(-2);for(const c of q){const x=decir(w,c);if(!hoja&&!dialogo)avisar(`<small>${num(c.a)}</small>${esc(x)}`,c.g>2?'g':'',()=>{if(c.t>=0)volarA(w,c.t%AN,c.t>>8)});$('#voz').textContent=x;if(AJ.lector&&c.g>2)hablar(x);if(AJ.lento&&c.g>2&&vel){vel=0;pintarBajo()}}}
const hablar=x=>{try{PUE?.hablar?PUE.hablar(x,codigo()):(()=>{const s=new SpeechSynthesisUtterance(x);s.lang=codigo();speechSynthesis.speak(s)})()}catch{}};

// ── cámara ──
function volarA(w,x,y,e){U.foco=U.mundos.indexOf(w);visto=null;const c=P.cam,b={x:w.pos[0],y:w.pos[1],e:e||Math.max(c.e,16*AN/6.28318)};if(x!=null){b.lon=(x+.5)/AN*6.28318;b.lat=(.5-(y+.5)/AL)*Math.PI;while(b.lon-c.lon>Math.PI)b.lon-=6.28318;while(b.lon-c.lon<-Math.PI)b.lon+=6.28318}vuelo={a:{...c},b,t:0,d:AJ.quieto?.01:1.1}}
function alCosmos(){const c=P.cam;if(c.e>Math.min(innerWidth,innerHeight)*.2){vuelo={a:{...c},b:{x:0,y:0,e:Math.max(P.minE(),Math.min(innerWidth,innerHeight)/2/Math.max(2.4,Math.max(...U.mundos.map(w=>Math.hypot(...w.pos)))+1.7))},t:0,d:1.1}}else volarA(F(),null,null,P.medio()*1.75)}
function volar(dt){if(!vuelo)return;vuelo.t+=dt/vuelo.d;const q=Math.min(1,vuelo.t),s=q*q*(3-2*q),{a,b}=vuelo,c=P.cam;for(const k of['x','y','lon','lat'])if(b[k]!=null)c[k]=a[k]+(b[k]-a[k])*s;c.e=a.e*Math.pow(b.e/a.e,s);if(q>=1)vuelo=null}
function acercar(f,px,py){vuelo=null;const c=P.cam,e0=c.e;const fijo=P.fijado();
  if(fijo<=0&&f>1&&U.mundos.length){let m=1e9,k=0;U.mundos.forEach((w,i)=>{const d=Math.hypot((w.pos[0]-c.x)*c.e-(px-innerWidth/2),-(w.pos[1]-c.y)*c.e-(py-innerHeight/2));if(d<m){m=d;k=i}});if(U.foco!==k){U.foco=k;visto=null;c.lat=.25}}
  c.e=lim(c.e*f,P.minE(),P.maxE());const g=1/e0-1/c.e,dX=(px-innerWidth/2)*g,dY=-(py-innerHeight/2)*g;if(fijo<1){c.x+=dX*(1-fijo);c.y+=dY*(1-fijo)}if(P.aplanado()>0){c.lon+=dX;c.lat+=dY}
  if(f<1&&P.fijado()<=0){const k=Math.min(1,(1-f)*2.2);c.x*=1-k;c.y*=1-k}}
function mover(dX,dY){vuelo=null;const c=P.cam;if(P.fijado()>0){c.lon-=dX/c.e;c.lat+=dY/c.e}else{const l=9;c.x=lim(c.x-dX/c.e,-l,l);c.y=lim(c.y+dY/c.e,-l,l)}}

// ── manos sobre el mundo ──
let ultPin=0,ultXY=null;
function aplicar(px,py,arr){const w=F(),m=P.aMundo(px,py);if(!w||!m||P.fijado()<.5||w.roto)return;const now=performance.now();if(arr){if(now-ultPin<85)return;ultPin=now}
  const T=PODERES[poder],cos=T[1];if(U.modo!=='libre'&&U.al<cos){if(!arr||!ultXY)nope('sinAliento');ultXY=1;return}
  if(poder==='grieta'){preguntar(t('olvidarP',{n:w.n}),()=>{if(U.mundos.length<2)C.anadir('blanco');C.usar(U);hacer(w,m)});return}hacer(w,m)}
function hacer(w,m){const T=PODERES[poder],r=obrar(w,poder,m[0]-.5,m[1]-.5,Math.max(1-T[2],tam),sem);if(!r){nope(poder==='siembra'?'sinSitio':'sinNadie');return}ultNo='';if(U.modo!=='libre')U.al-=T[1];son(poder);vb(T[1]>4?22:6);if(!vel)for(let k=0;k<8;k++)P.repintar(w)}
function mirarEn(px,py){const w=F();if(P.fijado()<.5){let m=null,d0=1e9;for(const w of U.mundos){const c=P.cam,d=Math.hypot(innerWidth/2+(w.pos[0]-c.x)*c.e-px,innerHeight/2-(w.pos[1]-c.y)*c.e-py);if(d<c.e*1.3&&d<d0){d0=d;m=w}}if(m){son('abrir');volarA(m,null,null,P.medio()*1.75)}return}
  const m=P.aMundo(px,py);if(!m)return;const[x,y]=[m[0]-.5,m[1]-.5];son('toque');const pz=w.ple.find(p=>{const v=w.vil.find(v=>v.id===p.v);return v&&dist(x,y,v.x,v.y-2.4)<1.6});if(pz){abrir('villa',pz.v);return}
  let v=null,b=1e9;for(const o of w.vil){const d=dist(x,y,o.x,o.y);if(d<b){b=d;v=o}}let c=null,q=1.7;if(P.casilla()>6)for(const o of w.cri){const d=dist(x,y,o.x,o.y);if(d<q&&!o.x0){q=d;c=o}}
  if(c&&q<b)abrir('especie',c.s);else if(v&&b<Math.max(1.6,(v.rad||2)*.8))abrir('villa',v.id);else abrir('casilla',ix(Math.round(x),lim(Math.round(y),0,AL-1)))}
const D=new Map();let gesto=null;
c2.addEventListener('pointerdown',e=>{despertarSonido();if(!jugando||dialogo)return;c2.focus({preventScroll:true});try{c2.setPointerCapture(e.pointerId)}catch{}D.set(e.pointerId,[e.clientX,e.clientY]);P.agarrado=1;mira=false;
  if(D.size===1){const pinta=poder&&PODERES[poder][3]&&e.button===0&&P.fijado()>.5;gesto={x:e.clientX,y:e.clientY,mov:0,pinta,bot:e.button,t:performance.now()};ultXY=null}else if(gesto){gesto.pinta=false;gesto.dos=1;gesto.d=0}});
c2.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&jugando)cur=[e.clientX,e.clientY];const p=D.get(e.pointerId);if(!p||!gesto)return;const dX=e.clientX-p[0],dY=e.clientY-p[1];
  if(D.size===1){gesto.mov+=Math.abs(dX)+Math.abs(dY);p[0]=e.clientX;p[1]=e.clientY;cur=p.slice();if(gesto.dos)return;if(gesto.pinta){if(gesto.mov>5)aplicar(p[0],p[1],1)}else if(gesto.mov>7){mover(dX,dY)}}
  else{const l=[...D.values()],a=l[0],b=l[1],d0=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;p[0]=e.clientX;p[1]=e.clientY;const d1=Math.hypot(a[0]-b[0],a[1]-b[1]),nx=(a[0]+b[0])/2,ny=(a[1]+b[1])/2;if(d0>10&&d1>10)acercar(d1/d0,nx,ny);mover(nx-mx,ny-my)}});
const suelta=e=>{if(!D.delete(e.pointerId)||!gesto)return;if(!D.size){P.agarrado=0;if(!gesto.dos&&gesto.mov<9&&e.type==='pointerup'){if(poder&&gesto.bot===0&&P.fijado()>.5)aplicar(e.clientX,e.clientY);else mirarEn(e.clientX,e.clientY)}gesto=null;if(e.pointerType!=='mouse')cur=null}};
c2.addEventListener('pointerup',suelta);c2.addEventListener('pointercancel',suelta);c2.addEventListener('pointerleave',()=>{if(!D.size)cur=null});c2.addEventListener('contextmenu',e=>e.preventDefault());
c2.addEventListener('wheel',e=>{e.preventDefault();if(jugando&&!dialogo)acercar(Math.exp(-lim(e.deltaY*(e.deltaMode?24:1),-240,240)*.0016),e.clientX,e.clientY)},{passive:false});
const TE={};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(dialogo?.x)dialogo.x();else if(hoja)cerrar();else if(jugando&&!dialogo)abrir('menu');return}if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||!jugando||dialogo)return;const k=e.key.toLowerCase(),enB=e.target.tagName==='BUTTON';
  if(k.startsWith('arrow')||'wasd'.includes(k)&&k.length===1){if(hoja&&hoja.contains?.(e.target))return;TE[k]=1;e.preventDefault()}else if(k==='+'||k==='=')acercar(1.25,innerWidth/2,innerHeight/2);else if(k==='-')acercar(.8,innerWidth/2,innerHeight/2);else if(k===' '&&!enB){e.preventDefault();velocidad(vel?0:1)}else if(/^[1-5]$/.test(k)){cat=CATS[k-1];pintarBajo();$('.pod')?.focus()}else if(k==='c'){mira=!mira;c2.focus()}else if(k==='enter'&&!enB&&mira)poder?aplicar(innerWidth/2,innerHeight/2):mirarEn(innerWidth/2,innerHeight/2)});
addEventListener('keyup',e=>{delete TE[e.key.toLowerCase()]});addEventListener('blur',()=>{for(const k in TE)delete TE[k]});
let bo={};
function mando(dt){const g=navigator.getGamepads?.()?.[0];if(!g||!jugando)return;const q=(i,f)=>{const p=g.buttons[i]?.pressed;if(p&&!bo[i]){despertarSonido();f()}bo[i]=p},a=(i)=>Math.abs(g.axes[i]||0)>.18?g.axes[i]:0;
  if(dialogo){q(0,()=>dialogo.el.querySelector('.pri')?.click());return}
  if(a(0)||a(1)){mira=true;mover(-a(0)*520*dt,-a(1)*520*dt)}const z=(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0)-a(3);if(Math.abs(z)>.1)acercar(Math.exp(z*dt*1.8),innerWidth/2,innerHeight/2);
  const l=[...document.querySelectorAll('.pod')],i=l.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  if(poder&&PODERES[poder][3]&&g.buttons[0]?.pressed)aplicar(innerWidth/2,innerHeight/2,1);q(0,()=>poder?aplicar(innerWidth/2,innerHeight/2):mirarEn(innerWidth/2,innerHeight/2));q(1,()=>hoja?cerrar():elegir(''));q(2,()=>velocidad(vel?0:1));q(3,alCosmos);q(5,()=>l.length&&l[(i+1)%l.length].click());q(4,()=>l.length&&l[(i-1+l.length)%l.length].click());q(9,()=>hoja?cerrar():abrir('menu'));
  q(15,()=>{cat=CATS[(CATS.indexOf(cat)+1)%5];pintarBajo()});q(14,()=>{cat=CATS[(CATS.indexOf(cat)+4)%5];pintarBajo()})}
const velocidad=v=>{vel=v;pintarBajo()};
const elegir=k=>{poder=k;if(k)cat=PODERES[k][0];pintarBajo()};

// ── hojas ──
const HOJAS={
  menu:()=>[t('menuP')&&'God of the Existence',`<div class="rej">${[['mundos','mundos'],['especies','vida'],['reinos','reinos'],['cronica','cronica'],['leyes','leyes'],['coleccion','coleccion'],['hitos','hitos'],['ajustes','ajustes'],['ayuda','ayuda'],...(CFG.donar&&CFG.canal!=='gratis'?[['apoyar','apoyar']]:[])].map(([h,i])=>`<button class="pie" data-a="hoja:${h}">${ico(i)}${t(h==='especies'?'vida':h)}</button>`).join('')}</div><div class="fila"><div><b>${t('nivel',{n:U.niv})}</b><small>${crudo('ti')[U.vista.i||0]}</small></div><div><b>${num(U.des)}</b><small>${t('destellos')}</small></div></div><div class="bots"><button class="bot" data-a="inicio">${t('menuP')}</button></div>`],
  mundos:()=>{const tp=Object.keys(TIPOS).filter(k=>C.tiene('t:'+k));return[t('mundos'),U.mundos.map((w,i)=>`<div class="fila"><div><b>${esc(w.n)}</b><small>${t('t_'+w.tipo)} · ${t('anio',{n:num(w.anio)})}<br>${w.vil.length||w.cri.length?t('mundoN',{v:num(w.vil.length),e:num(w.m.especies||0)}):t('vacio')}</small></div><button class="bot" data-a="ir:${i}">${t('irA')}</button></div>`).join('')+(U.mundos.length<C.MAXM?`<h3 style="margin:18px 0 6px;font-size:1.4rem">${t('crearM')}</h3><div class="rej">${tp.map(k=>`<button class="pie" data-a="tipo:${k}" aria-pressed="${nuevoT===k}"><i style="width:30px;height:30px;border-radius:50%;border:3px solid var(--ink);background:rgb(${TIPOS[k].atm.map(v=>v*230|0)})"></i>${t('t_'+k)}</button>`).join('')}</div><input type="text" id="nm" maxlength="18" placeholder="${t('nombreM')}" aria-label="${t('nombreM')}"><div class="gen" style="margin-top:12px">${['mares','calorM','humedad'].map((k,i)=>`<span>${t(k)}</span><input type="range" id="g${i}" min="-3" max="3" value="0" aria-label="${t(k)}">`).join('')}</div><button class="bot pri" data-a="crear">${t('crear')}</button>`:`<p style="margin-top:14px">${t('maxM')}</p>`)]},
  mundo:()=>{const w=F(),m=w.m,ar=H.AROS.filter(a=>C.tiene('a:'+a));return[esc(w.n),`<input type="text" id="ren" maxlength="18" value="${esc(w.n)}" aria-label="${t('nombra')}"><dl class="ficha">${[[t('terreno'),t('t_'+w.tipo)],[t('poblacion'),num(m.pob||0)],[t('reinos'),num(vivos(w).length)],[t('vida'),num(m.especies||0)],[t('verdor'),num((m.verde||0)*100)+' %'],[t('fe'),num(m.fe||0)],[t('animo'),num(m.fel||0)],[t('temperatura'),(w.cal>=0?'+':'−')+Math.abs(w.cal).toFixed(1)+'°']].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${ar.length>1?`<h3>${t('adorno')}</h3><div class="rej">${ar.map(a=>`<button class="pie" data-a="aro:${a}" aria-pressed="${w.aro===a}">${t('a_'+a)}</button>`).join('')}</div>`:''}<div class="bots"><button class="bot" data-a="hoja:reinos">${ico('reinos')}${t('reinos')}</button><button class="bot" data-a="hoja:especies">${ico('vida')}${t('vida')}</button><button class="bot" data-a="hoja:leyes">${ico('leyes')}${t('leyes')}</button>${U.mundos.length>1?`<button class="bot mal" data-a="olvidar">${t('olvidarM')}</button>`:''}</div>`]},
  cronica:()=>{const w=F(),l=w.cro.filter(c=>c.g>1||w.cro.length<60).slice(-160).reverse();return[t('cronica'),`<div class="bots"><button class="bot" data-a="libro">${ico('cronica')}${t('guardarLibro')}</button></div><p>${t('libroD')}</p>${l.length?`<ul class="cro">${l.map(c=>`<li class="g${c.g}"><time>${num(c.a)}</time>${c.t>=0?`<button data-a="lugar:${c.t}">${esc(decir(w,c))}</button>`:`<span>${esc(decir(w,c))}</span>`}</li>`).join('')}</ul>`:`<p>${t('vacioC')}</p>`}`]},
  leyes:()=>{const w=F();return[t('leyes')+' · '+esc(w.n),`<p>${t('leyesD')}</p>`+Object.keys(H.LEYES).map(k=>{const mx=H.LEYES[k],n=H.NIVELES.findIndex(q=>q[3]==='l:'+k)+1;return`<div class="fila" style="flex-wrap:wrap"><div style="min-width:150px"><b>${t('l_'+k)}</b><small>${t('dl_'+k)}</small></div>${C.tiene('l:'+k)?`<div class="segm" style="flex:none">${(mx===1?[0,1]:[0,1,2,3]).map(v=>`<button data-a="ley:${k}:${v}" aria-pressed="${w.leyes[k]===v}" aria-label="${mx===1?t(v?'si':'no'):t('g'+v)}">${mx===1?t(v?'si':'no'):v===0?t('no'):'●'.repeat(v)}</button>`).join('')}</div>`:`<small>${t('bloqueada',{n})}</small>`}</div>`}).join('')]},
  especies:()=>{const w=F(),v=w.esp.filter(e=>e.pob||e.des).sort((a,b)=>b.pob-a.pob),x=w.esp.filter(e=>!e.pob&&!e.des).reverse();const f=e=>`<button class="fila" data-a="esp:${e.id}"><img src="${espImg(e)}" alt=""><div><b>${esc(nomEsp(e))}</b><small>${e.pob?num(e.pob):e.des?t('epocaF'):t('anio',{n:num(e.fin)})}${e.pad?' · '+esc(t('viene',{n:nomEsp(w.esp[e.pad-1])})):''}</small></div></button>`;return[t('vida'),(v.length?`<h3>${t('vivas')} ${v.length}</h3>`+v.map(f).join(''):`<p>${t('vacio')}</p>`)+(x.length?`<h3 style="margin-top:16px">${t('extintas')} ${x.length}</h3>`+x.slice(0,40).map(f).join(''):'')]},
  especie:id=>{const w=F(),e=w.esp[id];if(!e)return null;const g=e.g,b=(n,v)=>`<span>${t(n)}</span><i style="--p:${Math.round(v*100)}%"></i>`;return[esc(nomEsp(e)),`<div class="fila"><img src="${espImg(e)}" alt="" style="width:84px;height:84px"><div><input type="text" id="rene" maxlength="16" value="${esc(nomEsp(e))}" aria-label="${t('nombra')}"><small>${t('nacio',{a:num(e.nace)})} · ${num(e.pob)}${e.pad?' · '+esc(t('viene',{n:nomEsp(w.esp[e.pad-1])})):''}</small></div></div><div class="gen">${b('tamanoG',g[0])}${b('rapidez',g[1])}${b('carne',g[2])}${b('defensa',g[8])}${b('mente',g[6])}<span>${t('clima')}</span><b>${Math.round(-22+g[3]*66)}°</b></div><div class="bots"><button class="bot" data-a="hoja:especies">${t('vida')}</button></div>`]},
  reinos:()=>{const w=F(),R=vivos(w).sort((a,b)=>(b.p||0)-(a.p||0));return[t('reinos'),R.length?R.map(r=>`<button class="fila" data-a="villa:${r.cap}"><i style="width:14px;align-self:stretch;background:${colRei(r.c)};border:2px solid var(--lin)"></i><img src="${imgDe(genteImg(w.esp[r.esp],colRei(r.c),r.ep,0,0))}" alt=""><div><b>${esc(r.n)}</b><small>${esc(nomEsp(w.esp[r.esp]))} · ${epo(r)} · ${num(r.p||0)}${Object.keys(r.gue).length?' · '+t('l_guerra'):''}</small></div></button>`).join(''):`<p>${t('vacio')}</p>`]},
  villa:id=>{const w=F(),v=w.vil.find(v=>v.id===+id);if(!v)return null;const r=w.rei[v.r],e=w.esp[v.esp],im=r.img,mx=Math.max(im.temor,im.grat,im.duda),ve=mx<4?'v_nada':mx===im.temor?'v_temor':mx===im.grat?'v_grat':'v_duda',p=w.ple.find(p=>p.v===v.id),ls=o=>Object.keys(o||{}).map(k=>w.rei[k]).filter(k=>k?.vivo).map(k=>esc(k.n)).join(', ')||t('nadie');
    return[esc(v.n),`<div class="fila"><img src="${imgDe(genteImg(e,colRei(r.c),r.ep,0,0))}" alt="" style="width:64px;height:74px"><div><input type="text" id="renv" maxlength="18" value="${esc(v.n)}" aria-label="${t('nombra')}"><small>${esc(r.n)}${r.cap===v.id?' · ★ '+t('capital'):''} · ${t('nacio',{a:num(v.nac)})}</small></div></div>${p?`<div class="cita"><b>${t('pl_'+p.k)}</b></div><div class="bots">${Object.keys(PODERES).filter(k=>C.tiene('p:'+k)&&(k===p.k||(p.k==='mana'&&k==='fertil')||(p.k==='senal'&&k==='luz'))).map(k=>`<button class="bot pri" data-a="dar:${k}:${v.id}">${ico(k)}${t(k)}</button>`).join('')}</div>`:''}<dl class="ficha">${[[t('poblacion'),num(v.p)],[t('epocaF'),epo(r)],[t('especie'),esc(nomEsp(e))],[t('animo'),num(v.f)],[t('fe'),num(v.fe)],[t('lider'),r.lid?esc(r.lid.n)+', '+t('edad',{n:num(w.anio-r.lid.nac)}):'—'],[t('teVen'),t(ve)],[t('guerraCon'),ls(r.gue)],[t('aliadoDe'),ls(r.ali)]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${r.man.length?`<h3>${t('mandamientos')}</h3>${r.man.map(k=>`<p class="cita">${esc(t(MANDATOS[k]))}</p>`).join('')}`:''}<div class="bots"><button class="bot" data-a="lugar:${ix(v.x,v.y)}">${t('seguirA')}</button><button class="bot" data-a="hoja:reinos">${t('reinos')}</button></div>`]},
  casilla:i=>{const w=F();i=+i;return[crudo('bio')[w.bio[i]],`<dl class="ficha"><dt>${t('temperatura')}</dt><dd>${Math.round(temp(w,i))}°</dd><dt>${t('humedad')}</dt><dd>${num(lim((w.hu[i]+w.hum)/2.55,0,100))} %</dd><dt>${t('verdor')}</dt><dd>${num(w.veg[i]/2.55)} %</dd></dl>`]},
  coleccion:()=>[t('coleccion'),`<p><b>${num(U.des)}</b> ${t('destellos')}. ${t('faltaD')}</p>`+[['e',H.ESTILOS],['u',H.MARCOS],['m',H.MANOS],['c',H.CIELOS],['q',H.MUSICAS],['a',H.AROS],['i',[0,1,2,3,4,5,6,7,8]],['p',Object.keys(PODERES)],['s',Object.keys(SEMILLAS)],['t',Object.keys(TIPOS)],['l',Object.keys(H.LEYES)]].map(([c,l])=>`<h3>${t('col_'+c)}</h3><div class="rej">${l.map(x=>{const id=c+':'+x,si=C.tiene(id)||id==='i:0',us='eumcqi'.includes(c),on=us&&String(U.vista[c]??0)===String(x),n=H.NIVELES.findIndex(q=>q[3]===id)+1;return`<button class="pie ${si?'':'cer'}" ${si&&!us?'disabled style="opacity:1;cursor:default"':''} data-a="${si?'usar':'comprar'}:${id}" ${us?`aria-pressed="${on}"`:''}>${c==='p'?ico(x):c==='s'?`<img src="${semImg(x)}" alt="" ${si?'':'style="filter:brightness(0) opacity(.5)"'}>`:''}${esc(nomPremio(id))}${si?'':`<small>${t('nivel',{n})} · ${t('cuesta',{n:H.precio(id)})}</small>`}</button>`}).join('')}</div>`).join('')],
  hitos:()=>[t('hitos'),H.HITOS.map((h,i)=>{const v=Math.min(h[1],C.cuantoLlevo(h[0],h[2]));return`<div class="fila" style="${U.hit[i]?'':'opacity:.72'}">${ico(U.hit[i]?'coleccion':'hitos')}<div><b>${crudo('ht')[i]}</b><small>${esc(metaTxt(h))}${U.hit[i]?'':` (${num(v)}/${num(h[1])})`}</small></div></div>`}).join('')],
  ajustes:()=>{const sel=(k,l)=>`<div class="fila"><div><b>${t(k)}</b></div><div class="segm" style="flex:none">${l.map(([v,n])=>`<button data-a="aj:${k}:${v}" aria-pressed="${AJ[k]===v}">${n}</button>`).join('')}</div></div>`,ch=(k,d)=>`<label class="fila"><div><b>${t(k)}</b>${d?`<small>${t(d)}</small>`:''}</div><input type="checkbox" data-c="${k}" ${AJ[k]?'checked':''}></label>`,ra=k=>`<label class="fila"><div><b>${t(k)}</b></div><input type="range" min="0" max="1" step=".05" value="${AJ[k]}" data-r="${k}"></label>`;
    return[t('ajustes'),`<label class="fila"><div><b>${t('idioma')}</b></div><select data-s="idioma">${idiomas().map(([k,n])=>`<option value="${k}" ${k===codigo()?'selected':''}>${n}</option>`).join('')}</select></label>${ra('musica')}${ra('efectos')}${sel('texto',[[1,'A'],[1.2,'A+'],[1.45,'A++']])}${ch('contraste')}${ch('quieto')}${ch('lento','lentoD')}${ch('lector')}${ch('zurdo')}${ch('nombres')}${ch('vibrar')}${sel('calidad',[[0,t('baja')],[1,t('media')],[2,t('alta')]])}${U&&jugando?`<h3 style="margin-top:16px">${t('datos')}</h3>`:`<h3 style="margin-top:16px">${t('datos')}</h3>`}<div class="bots">${U&&jugando?`<button class="bot" data-a="exportar">${t('exportar')}</button>`:''}<button class="bot" data-a="importar">${t('importar')}</button></div><p>${t('privado')} ${t('version',{v:VER})}</p>`]},
  ayuda:()=>[t('ayuda'),crudo('ay').map(a=>`<p class="cita" style="font-style:normal;color:var(--txt)">${esc(a)}</p>`).join('')],
  apoyar:()=>[t('apoyar'),`<div class="bots"><a class="bot pri" target="_blank" rel="noopener" href="${esc(CFG.donar)}">${t('donar')}</a></div>`]
};
let nuevoT='templado',hojaK='',hojaX,antes=null;
function abrir(k,x){const r=HOJAS[k]?.(x);if(!r)return;const mismo=hojaK===k&&hoja,sc=mismo?hoja.querySelector('.cuerpo').scrollTop:0;if(!hoja)antes=document.activeElement;hoja?.remove();hojaK=k;hojaX=x;hoja=document.createElement('section');hoja.className='hoja'+(['coleccion','cronica','ajustes','mundos','hitos'].includes(k)?' llena':'');if(mismo)hoja.style.animation='none';hoja.setAttribute('role','dialog');hoja.setAttribute('aria-label',k);
  hoja.innerHTML=`<header><h2>${r[0]}</h2><button class="cua" data-a="cerrar" aria-label="${t('cerrar')}">${ico('x')}</button></header><div class="cuerpo">${r[1]}</div>`;ui.append(hoja);ui.classList.add('con');if(sc)hoja.querySelector('.cuerpo').scrollTop=sc;if(!mismo){hoja.querySelector('[data-a=cerrar]').focus({preventScroll:true});if(k==='cronica'&&U){C.suma('leer')}}
  const ren=(id,f)=>{const i=$('#'+id);if(i)i.onchange=()=>{const v=i.value.trim();if(v){f(v);hoja.querySelector('h2').textContent=v;pintarAlto()}}};ren('ren',v=>F().n=v);ren('renv',v=>{const o=F().vil.find(o=>o.id===+x);if(o)o.n=v});ren('rene',v=>F().esp[x].n=v)}
function cerrar(){hoja?.remove();ui.classList.remove('con');hoja=null;hojaK='';if(antes?.isConnected)antes.focus({preventScroll:true})}
function velo(html,x){const d=document.createElement('div');d.className='velo';d.innerHTML=`<div class="vin" role="dialog" aria-modal="true">${html}</div>`;ui.append(d);const o={el:d,x,cerrar(){d.remove();if(dialogo===o)dialogo=null;c2.focus({preventScroll:true})}};dialogo=o;(d.querySelector('.pri')||d.querySelector('button'))?.focus({preventScroll:true});
  d.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const l=[...d.querySelectorAll('button,a')];const i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()});return o}
function preguntar(q,f){const v=velo(`<div class="tx"><p>${esc(q)}</p><div class="bots"><button class="bot pri" id="n">${t('no')}</button><button class="bot" id="s">${t('si')}</button></div></div>`,()=>v.cerrar());v.el.querySelector('#n').onclick=()=>v.cerrar();v.el.querySelector('#s').onclick=()=>{v.cerrar();f()}}
function vineta(i,f){const[a,b]=crudo('tp')[i].split('|');const v=velo(`${escena(i)}<div class="tx"><h2>${esc(a)}</h2><p>${esc(b)}</p><button class="bot pri" id="k">${t('listo')}</button></div>`,()=>ok()),ok=()=>{v.cerrar();f?.()};v.el.querySelector('#k').onclick=ok}
// Un respiro por nivel. Hoy muestra las apps hermanas; cuando haya cuenta de anuncios, entra por aquí (docs/LLAVES.md).
const anuncio=()=>{if(CFG.canal!=='gratis')return'';const n=U.niv%2,[a,b]=t(n?'like':'like2').split('|');return`<div class="anun"><div><small>${t('anuncioD')}</small><br><b>${a}</b><br>${b}</div><a target="_blank" rel="noopener" href="${CFG.hermanas[n?0:1]}">${t('visitar')}</a></div>`};
function ganarNivel(){U.listo=1;const n=U.niv,[ti,pr]=crudo('nv')[(n-1)%100].split('|');son('nivel');vb(60);
  if(U.meta[0]==='final'){fin();return}
  const p=H.NIVELES[n-1]?.[3]||'',nuevo=p&&!C.tiene(p),k=p[0],x=p.slice(2);
  const v=velo(`<div class="tx"><h2>${t('ganaste')}</h2><div class="hab">${nona()}<div class="glo">${esc(pr)}</div></div>${nuevo?`<div class="prem">${k==='p'?ico(x):k==='s'?`<img src="${semImg(x)}" alt="">`:ico('coleccion')}<div>${t('premio')}<b>${esc(nomPremio(p))}</b></div></div>`:`<div class="prem">${ico('destello')}<div>${t('premio')}<b>${t('cuesta',{n:10})}</b></div></div>`}${anuncio()}<button class="bot pri" id="k">${t('siguiente')}</button></div>`);
  v.el.querySelector('#k').onclick=()=>{v.cerrar();const q=C.pasarNivel();if(q[0]==='p'&&nuevo){cat=PODERES[x][0]}const s=()=>{const d=pideDe();if(d&&PODERES[d]&&C.tiene('p:'+d))cat=PODERES[d][0];pintarBajo();pintarMeta();guardar();if(U.meta[0]==='final')setTimeout(fin,900)};if((U.niv-1)%10===0&&U.niv<=91)vineta((U.niv-1)/10,s);else s()}}
function fin(){if(dialogo)return;const v=velo(`${escena(9)}<div class="tx"><h2>${esc(crudo('nv')[99].split('|')[1])}</h2><p>${t('finP')}</p><div class="menu">${[1,2,3].map(i=>`<button class="bot ${i===1?'pri':''}" data-f="${i}">${t('fin'+i)}</button>`).join('')}</div></div>`);v.el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const i=b.dataset.f;U.fin=t('fin'+i);v.cerrar();const w=velo(`<div class="tx"><h2>${t('fin'+i)}</h2><div class="hab">${nona()}<div class="glo">${esc(t('fin'+i+'T'))}</div></div><p>${t('finSigue')}</p><button class="bot pri">${t('siguiente')}</button></div>`);son('nivel');w.el.querySelector('button').onclick=()=>{w.cerrar();U.niv===100&&C.pasarNivel();pintarMeta();guardar()}})}

// ── libro del mundo ──
function libro(){const w=F(),g=w.cro.filter(c=>c.g>1),R=w.rei,ti=t('libroDe',{n:w.n});let sig='',h='';for(const c of g){const s=Math.floor(c.a/200);if(s!==sig){sig=s;h+=`<h2>${t('anio',{n:num(s*200)})}</h2>`}h+=`<p><b>${num(c.a)}.</b> ${esc(decir(w,c))}</p>`}
  const man=vivos(w).filter(r=>r.man.length).map(r=>`<h3>${esc(r.n)}</h3>${r.man.map(m=>`<p><i>${esc(t(MANDATOS[m]))}</i></p>`).join('')}`).join('');
  bajar(`${w.n.replace(/[^\p{L}\p{N}]+/gu,'-')}.html`,`<!DOCTYPE html><html lang="${codigo()}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(ti)}</title><style>body{font:19px/1.6 Georgia,serif;max-width:34em;margin:2em auto;padding:0 18px}</style><h1>${esc(ti)}</h1>${h}${man?`<h2>${t('mandamientos')}</h2>${man}`:''}<h2>${t('vida')}</h2><p>${w.esp.map(e=>esc(nomEsp(e))).join(', ')}.</p></html>`,'text/html')}
async function bajar(n,d,tipo){const b=d instanceof Blob?d:new Blob([d],{type:tipo});if(PUE?.guardar){const r=new FileReader();r.onload=()=>PUE.guardar(n,tipo||'application/octet-stream',r.result.split(',')[1]);r.readAsDataURL(b);return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);avisar(t('guardado'))}
function importar(){const i=document.createElement('input');i.type='file';i.accept='.gote,.json,application/octet-stream,*/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{const u8=new Uint8Array(await f.slice(0,2).arrayBuffer()),x=u8[0]===31&&u8[1]===139?await estirar(f):await f.text(),u=C.desempacar(x);empezar(u);avisar(t('importado'))}catch{if(jugando)avisar(t('malArchivo'));else alert(t('malArchivo'))}};i.click()}

// ── órdenes ──
const A={
  hoja:k=>{son('toque');hojaK===k&&hoja?cerrar():abrir(k)},cerrar:()=>cerrar(),meta:()=>{metaChica=!metaChica;pintarMeta()},cosmos:()=>{son('toque');alCosmos()},
  lente:()=>{P.lente=(P.lente+1)%4;for(let k=0;k<8;k++)F()&&P.repintar(F());ultNo='';avisar(t('le'+P.lente));son('toque')},
  mirar:()=>{elegir('');son('toque')},cat:c=>{cat=c;son('toque');pintarBajo()},pod:k=>{elegir(poder===k?'':k);son('toque')},sem:s=>{const q=poder==='siembra'&&sem===s;sem=s;elegir(q?'':'siembra');son('toque')},vel:()=>{velocidad({0:1,1:3,3:8,8:0}[vel]);son('toque')},
  ir:i=>{cerrar();volarA(U.mundos[i],null,null,P.medio()*1.75)},tipo:k=>{nuevoT=k;const n=$('#nm')?.value,g=[0,1,2].map(i=>$('#g'+i)?.value);abrir('mundos');if(n)$('#nm').value=n;g.forEach((v,i)=>{$('#g'+i).value=v})},
  crear:()=>{const T=TIPOS[nuevoT],v=i=>+$('#g'+i).value,w=C.anadir(nuevoT,$('#nm').value.trim(),{mar:lim(T.mar+v(0)*12,0,200),tem:T.tem+v(1)*5,hum:T.hum+v(2)*18});if(w){son('nivel');cerrar();P.cam.lat=.25;volarA(w,null,null,Math.min(innerWidth,innerHeight)*.42)}},
  olvidar:()=>{const w=F();preguntar(t('olvidarP',{n:w.n}),()=>{P.soltar(w.id);C.olvidar(w);cerrar();visto=null;alCosmos()})},aro:a=>{F().aro=a;abrir('mundo')},
  lugar:i=>{i=+i;if(innerWidth<700)cerrar();volarA(F(),i%AN,i>>8)},esp:i=>abrir('especie',+i),villa:i=>abrir('villa',+i),ley:(k,v)=>{F().leyes[k]=+v;son('toque');abrir('leyes')},
  dar:(k,id)=>{const v=F().vil.find(v=>v.id===+id);cerrar();if(!v)return;const p=poder;poder=k;if(U.modo!=='libre'&&U.al<PODERES[k][1])nope('sinAliento');else hacer(F(),[v.x+.5,v.y+.5]);poder=p;pintarBajo()},
  usar:(c,x)=>{U.vista[c]=c==='i'?+x:x;vestir();son('toque');abrir('coleccion')},comprar:(c,x)=>{const id=c+':'+x;if(C.comprar(id)){son('hito');avisar(t('nuevoP',{n:esc(nomPremio(id))}));pintarBajo()}else son('no');abrir('coleccion')},
  libro,exportar:async()=>bajar('universo.gote',await apretar(C.empacar())),importar,aj:(k,v)=>{AJ[k]=+v;ajustar();abrir('ajustes')},
  inicio:async()=>{cerrar();await guardar();portada()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;despertarSonido();const[k,...x]=b.dataset.a.split(':');A[k]?.(...x)});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.i==='tam')tam=+e.target.value;if(d.r){AJ[d.r]=+e.target.value;ajustar()}});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d.c){AJ[d.c]=e.target.checked?1:0;ajustar();if(d.c==='zurdo')ui.className=AJ.zurdo?'izq':''}if(d.s==='idioma'){AJ.idioma=e.target.value;ajustar();if(jugando){armar();hAnt='';abrir('ajustes')}else{portada();abrir('ajustes')}}});
function ajustar(){ponerIdioma(AJ.idioma||(navigator.languages||['es']).map(l=>l.slice(0,2)).find(l=>idiomas().some(([k])=>k===l))||'en');AJ.idioma=codigo();const d=document.documentElement;d.lang=codigo();d.style.setProperty('--z',AJ.texto);document.body.className=[AJ.contraste?'contraste':'',AJ.quieto?'quieto':''].join(' ');S.musica=AJ.musica;S.efectos=AJ.efectos;volumen();guardarAj();
  if(P){P.quieto=!!AJ.quieto;P.nombres=!!AJ.nombres;P.nubes=1;const q=[1,1.5,2][AJ.calidad];if(P.cal!==q){P.cal=q;P.medir(innerWidth,innerHeight)}P.gritos=crudo('gritos')}c2.setAttribute('aria-label','God of the Existence')}
function vestir(){const v=U.vista;P.est=v.e;P.cielo=v.c;document.documentElement.dataset.u=v.u;c2.style.cursor=CUR[v.m]||'default';ambiente(v.q,0)}
const CUR=Object.fromEntries(Object.entries({pluma:'M4 28 24 4c4 6 2 14-6 18L8 24z|#fff',ojo:'M2 16c8-12 20-12 28 0-8 12-20 12-28 0zM16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10z|#59d6d0',semilla:'M4 4c14 0 22 8 20 22C10 26 4 18 4 4z|#8be36a',brocha:'M4 28c0-8 4-10 8-8L26 4l4 4-14 14c2 4-4 6-12 6z|#ff6b6b',aguja:'M3 29 26 4l3 3zM24 6c4 6-6 10 2 16|#e9e6f7',lampara:'M10 28h12M12 28V16h8v12M8 16h16L16 4z|#ffd44d',corona:'M4 24V8l7 7 5-11 5 11 7-7v16z|#ffb23c'}).map(([k,s])=>{const[d,c]=s.split('|');return[k,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><path d='${d}' fill='${c}' stroke='#17132a' stroke-width='2.500' stroke-linejoin='round'/></svg>`)}") ${k==='ojo'?'16 16':k==='semilla'?'4 4':k==='lampara'||k==='corona'?'16 4':'4 28'},crosshair`]}));

// ── inicio ──
async function portada(){jugando=false;hoja=null;hojaK='';dialogo=null;const g=await leerGuardada();hayGuardada=!!g;
  U=g||(()=>{const u=C.nuevo('libre',true);u.mundos[0].n='';for(const k of['selva','violeta','desierto','hielo','volcan'])C.anadir(k,' ');for(const w of u.mundos)for(let i=0;i<NC;i++)if(!agua(w,i)&&w.tipo!=='volcan')w.veg[i]=150+az()*60;return u})();C.usar(U);P.sinRotulos=true;P.est='tinta';P.cielo=U.vista.c;P.lente=0;for(const w of U.mundos)P.soltar(w.id);
  document.documentElement.dataset.u='tinta';const m=Math.min(innerWidth,innerHeight);U.foco=0;Object.assign(P.cam,{e:m*(innerWidth<700?.17:.15),x:innerWidth<700?.2:-2,y:innerWidth<700?.1:.3,lon:1,lat:.25});vuelo=null;
  ui.innerHTML=`<div class="portada"><div><h1><small>God of the</small>Existence</h1><p>${t('lema')}</p></div><div class="menu">${hayGuardada?`<button class="bot pri" data-m="seguir"><span>${t('seguir')}<small>${U.modo==='historia'?t('nivel',{n:U.niv}):t('libre')} · ${esc(F().n)}</small></span></button>`:''}<button class="bot ${hayGuardada?'':'pri'}" data-m="historia"><span>${t('historia')}<small>${t('historiaD')}</small></span></button><button class="bot" data-m="libre"><span>${t('libre')}<small>${t('libreD')}</small></span></button><div class="dos"><button class="bot" data-a="hoja:ajustes">${ico('ajustes')}${t('ajustes')}</button><button class="bot" data-a="hoja:ayuda">${ico('ayuda')}${t('ayuda')}</button></div></div></div>`;
  ui.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{despertarSonido();const k=b.dataset.m;if(k==='seguir'){empezar(U);return}const f=()=>{for(const w of U.mundos)P.soltar(w.id);const u=C.nuevo(k,TODO||k==='libre'&&TODO);empezar(u,1)};hayGuardada?preguntar(t('borrarP'),f):f()})}
function empezar(u,nueva){C.usar(U=u);jugando=true;P.sinRotulos=false;visto=null;hoja=null;hojaK='';dialogo=null;P.fx=[];poder='';cat='tierra';vel=1;tam=0;if(!U.mundos.length)C.anadir('blanco');armar();vestir();vuelo=null;const c=P.cam;Object.assign(c,{x:F().pos[0],y:F().pos[1],lon:0,lat:.25,e:Math.min(innerWidth,innerHeight)*.42});
  if(nueva){if(U.modo==='historia')vineta(0,()=>{elegir('subir')});else elegir('subir')}
  volarA(F(),128,58,P.medio()*(nueva?1.9:1.75));vuelo.d=AJ.quieto?.01:2.2;guardar()}

// ── ciclo ──
let ult=0,seg=0,lentos=0;
function cuadro(now){requestAnimationFrame(cuadro);const dt=Math.min(.1,(now-ult)/1000||.016);ult=now;if(document.hidden)return;
  volar(dt);mando(dt);if(!dialogo){const s=460*dt,x=(TE.arrowright||TE.d?1:0)-(TE.arrowleft||TE.a?1:0),y=(TE.arrowdown||TE.s?1:0)-(TE.arrowup||TE.w?1:0);if(x||y){mira=true;mover(-x*s,-y*s)}}
  if(jugando&&!dialogo){if(vel){acu+=dt*10*vel;const t0=performance.now();let n=0;while(acu>=1&&n<16){C.avanzar(1);acu--;n++;if(performance.now()-t0>9){acu=Math.min(acu,1);break}}}frac=Math.min(1,acu);C.respirar(dt);
    if(poder&&PODERES[poder][3]&&gesto?.pinta&&gesto.mov<=5&&now-gesto.t>260&&cur)aplicar(gesto.x,gesto.y,1)}
  P.frac=vel?frac:0;const T=poder&&PODERES[poder],ce=mira?[innerWidth/2,innerHeight/2]:cur;P.pintar(U,dt,jugando&&!hoja&&ce&&(poder||mira)?{x:ce[0],y:ce[1],r:T?Math.max(1,T[2]+Math.max(1-T[2],T[2]?tam:0)):.6,tec:mira,no:T&&U.modo!=='libre'&&U.al<T[1]}:null);
  if(P.sacude>0){P.sacude-=dt;const k=P.sacude*22;P.cg.style.transform=P.c2.style.transform=P.sacude>0?`translate(${(Math.random()-.5)*k}px,${(Math.random()-.5)*k}px)`:''}
  seg+=dt;if(seg>.25&&jugando){seg=0;pintarAlto();novedades();componer();ambiente(U.vista.q,P.aplanado()<.5?1:0);
    if(!dialogo){if(U.modo==='historia'||U.niv>100){pintarMeta();const[a,b]=C.progreso();if(a>=b&&!U.listo&&!vuelo&&!(gesto?.pinta))ganarNivel()}
      if((cuadro.n=(cuadro.n||0)+1)%8===0)for(const i of C.revisarHitos()){avisar(t('hitoN',{n:esc(crudo('ht')[i])}),'g',()=>abrir('hitos'));son('hito')}}
    if(now-ultSave>60000&&!gesto)guardar();
    // si el equipo va corto, baja la finura sola y una sola vez
    }if(jugando){lentos=dt>.045?lentos+1:Math.max(0,lentos-.5);if(lentos>70&&P.cal>1){P.cal=1;P.medir(innerWidth,innerHeight);lentos=0}}
}
P=new Pintor($('#cg'),c2);P.icono=icoLienzo;P.medir(innerWidth,innerHeight);ajustar();
addEventListener('resize',()=>{P.medir(innerWidth,innerHeight);if(jugando)pintarBajo()});
document.addEventListener('visibilitychange',()=>{callar(document.hidden);if(document.hidden)guardar()});addEventListener('pagehide',guardar);
window.atras=()=>{if(dialogo){dialogo.x?.();return true}if(hoja){cerrar();return true}if(jugando){A.inicio();return true}return false};
window.__juego={obrar,get U(){return U},C,P,empezar,abrir,cerrar,elegir,get vel(){return vel},set vel(v){vel=v}};
portada().then(()=>requestAnimationFrame(cuadro));
if(CFG.canal==='web'&&'serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
document.fonts?.load('900 14px Londrina');

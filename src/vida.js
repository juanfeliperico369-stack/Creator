// La vida: cada criatura lleva sus genes; las especies aparecen, cambian, se separan y se acaban solas.
import{az,ent,uno,lim,lengua,palabra}from'./azar.js';
import{AN,AL,NC,ix,cy,dx,agua,temp,cuento,O,B}from'./mundo.js';
// genes: 0 tamaño · 1 velocidad · 2 dieta (0 hierba, 1 carne) · 3 temperatura · 4 agua · 5 cría · 6 mente · 7 tono · 8 defensa
export const FORMA={CUAD:0,BIP:1,PEZ:2,AVE:3,ART:4,GEL:5,SIERPE:6,ARBOL:7,ROCA:8,LUZ:9};
export const SEMILLAS={
  lanudo:{f:0,g:[.45,.4,.05,.45,0,.55,.22,.08,.3]},
  colmillo:{f:0,g:[.55,.7,.9,.5,0,.4,.34,.05,.5]},
  aleta:{f:2,g:[.25,.6,.25,.55,1,.7,.18,.55,.15]},
  pluma:{f:3,g:[.2,.9,.35,.6,.2,.5,.4,.13,.15]},
  humano:{f:1,g:[.45,.5,.45,.55,0,.45,.95,.07,.35],p:1},
  caparazon:{f:4,g:[.3,.35,.4,.6,.5,.6,.3,.02,.8]},
  enjambre:{f:4,g:[.1,.6,.5,.65,0,.9,.45,.95,.3]},
  gelo:{f:5,g:[.3,.2,.15,.5,.55,.8,.15,.4,.2]},
  sierpe:{f:6,g:[.4,.6,.85,.75,.3,.5,.3,.3,.4]},
  coloso:{f:0,g:[1,.3,.08,.55,0,.2,.4,.6,.9]},
  abisal:{f:2,g:[.5,.5,.5,.45,1,.4,.93,.68,.4],p:1},
  raiz:{f:7,g:[.6,.1,0,.55,0,.4,.92,.28,.6],p:1},
  litico:{f:8,g:[.7,.15,0,.3,0,.2,.92,.62,1],p:1},
  fulgor:{f:9,g:[.25,.95,0,.5,.5,.4,.96,.14,.2],p:1,mag:1},
  dragon:{f:6,g:[1,.95,.95,.8,.3,.12,.5,.99,1],mag:1}
};
export const topeCri=w=>w.ligero?260:560;
export const tOpt=g=>-22+g[3]*66;
export function especieDe(w,sem){let s=w.esp.find(e=>e.k===sem&&!e.pad);if(!s){const d=SEMILLAS[sem];s={id:w.esp.length,k:sem,n:'',f:d.f,g:[...d.g],nace:w.anio,pob:0,pico:0,fin:0,pad:0,des:0,mag:d.mag||0};w.esp.push(s)}s.fin=0;return s}
export function criatura(w,s,x,y,g){const c={x,y,px:x,py:y,e:70+ent(40),a:ent(6),s:s.id,g:g||s.g.map((v,i)=>lim(v+(az()-.5)*.05,0,1)),v:0,d:0,l:0};w.cri.push(c);s.pob++;return c}
export const puede=(g,mar)=>mar?g[4]>.25:g[4]<.75;
// un puente deja pasar a cualquiera; una muralla, a nadie que camine
const pasa=(w,g,j)=>{const o=w.ob[j];return o===O.MURALLA?false:o===O.PUENTE||o===O.PUENTEV||puede(g,agua(w,j))};
let cel=null;const CX=32,CY=16;
// cada mundo tiene su propia lista de quién está cerca
const celdasDe=new WeakMap();
export function vecindario(w){cel=Array.from({length:CX*CY},()=>[]);celdasDe.set(w,cel);for(const c of w.cri)cel[(c.y>>3)*CX+(((c.x%AN+AN)%AN)>>3)].push(c)}
const cerca=(x,y)=>cel[(cy(y)>>3)*CX+(((x%AN+AN)%AN)>>3)]||[];
// quién anda por aquí (r: cuántas celdas de 8 alrededor)
export const cercanos=(w,x,y,r)=>{cel=celdasDe.get(w);if(!cel)return[];if(!r)return cerca(x|0,y|0);const o=[];for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const Y=(y|0)+b*8;if(Y>=0&&Y<AL)o.push(...cerca((x|0)+a*8,Y))}return o};
const lejosG=(a,b)=>{let s=0;for(let i=0;i<9;i++)if(i!==6){const d=a[i]-b[i];s+=d*d*(i===7?.35:1)}return Math.sqrt(s)};

// cuántos animales puede cuidar un pueblo
export const rebano=(w,v)=>w.ligero?3:v.ed.some(i=>w.ob[i]===O.CORRAL)?8:4;
export function vivir(w){
  const L=w.leyes,n=w.cri.length,P=5,k=w.tick%P;cel=celdasDe.get(w);if(!k||!cel)vecindario(w);
  const tope=topeCri(w),lleno=n/tope;let fieras=0;for(const c of w.cri)if(c.g[2]>.62)fieras++;
  for(let q=k;q<n;q+=P){const c=w.cri[q];if(c.x0)continue;const s=w.esp[c.s],g=c.g;c.px=c.x;c.py=c.y;c.a+=.5;
    let i=ix(c.x,c.y);const carne=g[2]>.62;
    // un animal de rebaño se queda cerca de su pueblo; si el pueblo falta, vuelve al monte
    let H=null;if(c.d&&!(H=w._V?.get(c.d)))c.d=0;
    // buscar
    let bx=c.x,by=c.y,m=-1e9,presa=null;
    let huyo=null;if(!carne){let D=5;for(const o of cerca(c.x,c.y)){if(o.g[2]<=.62||o.x0||o.e>120||o.s===c.s||o.g[0]*1.5<g[0])continue;const d=Math.hypot(dx(c.x,o.x),o.y-c.y);if(d<D){D=d;huyo=o}}}
    if(carne&&c.e<118)for(const o of(cerca(c.x,c.y).length>5?cerca(c.x,c.y):cercanos(w,c.x,c.y,1))){if(o===c||o.x0||o.s===c.s||o.g[2]>.62&&o.g[0]>g[0]*.7||s.g[4]>.75&&o.g[4]<.3)continue;const d=Math.hypot(dx(c.x,o.x),o.y-c.y);if(d<13&&-d>m){m=-d;presa=o}}
    // sin nada a la vista, sigue el rastro de la manada más cercana que recuerde
    let ras=null;if(carne&&!presa&&c.e<118&&n>9){let D=70;for(let t=0;t<14;t++){const o=w.cri[ent(n)];if(o.x0||o.g[2]>.62||(o.g[4]>.75)!==(g[4]>.75))continue;const d=Math.hypot(dx(c.x,o.x),o.y-c.y);if(d<D){D=d;ras=o}}}
    if(presa){const d=-m,paso=1+g[1]*1.6;const ux=dx(c.x,presa.x),uy=presa.y-c.y;
      if(d<=paso+.6){if(az()<.42+g[0]*.35+g[1]*.2-presa.g[8]*.35-presa.g[1]*.12){presa.x0=1;c.e=Math.min(190,c.e+45+presa.g[0]*70);bx=presa.x;by=presa.y}}
      else{bx=c.x+Math.round(ux/d*paso);by=cy(c.y+Math.round(uy/d*paso))}
    }else{m=-1e9;for(let t=0;t<5;t++){const r=1+(g[1]>.6?ent(2):0),x=c.x+ent(3)*r-r,y=c.y+ent(3)*r-r;if(y<1||y>AL-2)continue;const j=ix(x,y);if(!pasa(w,g,j))continue;
      const v=(carne?az()*30-(ras?(Math.abs(dx(ras.x,x))+Math.abs(ras.y-y))*24:0):w.veg[j]*(1-g[2]*.6))-Math.abs(temp(w,j)-tOpt(g))*3-(w.tin[j]?200:0)-(w.fue[j]?160:0)+(huyo?(Math.abs(dx(huyo.x,x))+Math.abs(huyo.y-y))*45:0)+az()*30-(H?Math.max(0,Math.abs(dx(H.x,x))+Math.abs(H.y-y)-3)*34:0);if(v>m){m=v;bx=x;by=y}}}
    const j=ix(bx,by);if(pasa(w,g,j)||s.f===3){if(bx!==c.x)c.v=bx<c.x?1:0;c.x=((bx%AN)+AN)%AN;c.y=by;i=j}
    // gastar y comer
    const T=Math.abs(temp(w,i)-tOpt(g));c.e-=(2.2+g[0]*3+g[1]*1.8)*(carne?.42:1)+Math.max(0,T-11)*.42;
    if(!carne&&w.veg[i]>12){const t=Math.min(w.veg[i],20+g[0]*26);w.veg[i]-=t*.55;c.e=Math.min(170,c.e+t*.5*(1.1-g[2]*.6))}
    else if(carne&&g[2]<.8&&w.veg[i]>60){c.e=Math.min(120,c.e+3)}
    if(w.tin[i])c.e-=26;if(w.fue[i])c.e-=30;if(!puede(g,agua(w,i))&&s.f!==3&&w.ob[i]!==O.PUENTE&&w.ob[i]!==O.PUENTEV)c.e-=22;
    if(!L.hambre&&c.e<25)c.e=25;
    if(c.e<=0||(L.muerte&&c.a>32+g[0]*50+(s.mag?120:0))){c.x0=1;if(az()<.05&&!w.ob[i]&&!agua(w,i))w.ob[i]=O.HUESOS;continue}
    // criar
    if((!H||(H.ani||0)<rebano(w,H))&&c.e>88+g[0]*32&&c.a>4+g[0]*8&&az()<(.16+g[5]*.5)*(H?Math.max(.15,1-lleno):carne?(fieras<n*.09?fieras<n*.03?1.6:.7:0):1-lleno)*(s.pob>n*.3?.45:s.pob<n*.06?1.7:1)*(cerca(c.x,c.y).length>26?.2:1)){
      c.e*=.52;const z=.028*L.evo,h=g.map((v,t)=>lim(v+(az()-.5)*z*(t===7?2.4:1)+(t===6?.0065*L.evo:0),0,1));
      let e=s;if(H){h[8]=lim(h[8]-.012,0,1);h[1]=lim(h[1]-.008,0,1);H.ani=(H.ani||0)+1}
      // de vez en cuando un hijo sale muy distinto: así se abre una rama
      const salto=az()<.0015*L.evo/(1+w.esp.length/60);if(salto){const t=[0,1,2,3,4,5,8][ent(7)],m=(az()<.5?-1:1)*(.24+az()*.14);h[t]=lim(h[t]+(h[t]+m<0||h[t]+m>1?-m:m),0,1);h[7]=(h[7]+.2+az()*.6)%1}
      if(L.evo&&(salto||lejosG(h,s.g)>.21)&&s.pob>9&&w.esp.length<1500&&w.esp.reduce((a,b)=>a+(b.pob>0),0)<34){
        e={id:w.esp.length,k:'',n:palabra(w.len||(w.len=lengua(w.sem)),2),f:mudar(s.f,h),g:[...h],nace:w.anio,pob:0,pico:0,fin:0,pad:s.id+1,des:0,mag:s.mag};w.esp.push(e);
        for(const o of cerca(c.x,c.y))if(o.s===s.id&&!o.x0&&(salto?e.pob<7&&puede(h,agua(w,ix(o.x,o.y))):lejosG(o.g,h)<.17)){if(salto)o.g=h.map(v=>lim(v+(az()-.5)*.03,0,1));o.s=e.id;s.pob--;e.pob++}
        cuento(w,'especie',{e:'#'+e.id,p:'#'+s.id},2,i);w.m.nuevas=(w.m.nuevas||0)+1}
      const y=criatura(w,e,c.x,c.y,h);y.a=0;y.d=c.d;y.e=c.e*.8;y.px=c.x;y.py=c.y;
    }
  }
  if(k===P-1)w.cri=w.cri.filter(c=>!c.x0);
}
function mudar(f,g){if(g[4]>.8&&f!==5&&f!==4)return 2;if(f===2&&g[4]<.6)return 6;if(f===0&&g[6]>.66)return 1;if(f===6&&g[8]>.75)return 4;return f}
// Una vez al año: contar, promediar genes y anotar quién se acabó.
export function censo(w){
  const s=w.esp.map(()=>[0,new Float64Array(9)]);for(const c of w.cri){if(c.x0)continue;const p=s[c.s];p[0]++;for(let i=0;i<9;i++)p[1][i]+=c.g[i]}
  let vivas=0;w.esp.forEach((e,i)=>{const n=s[i][0];e.pob=n;if(n){vivas++;e.fin=0;for(let k=0;k<9;k++)e.g[k]=e.g[k]*.8+s[i][1][k]/n*.2;if(n>e.pico)e.pico=n}
    else if(!e.fin&&!e.des){e.fin=w.anio||1;if(e.pico>10){cuento(w,'extinta',{e:'#'+i},2);w.m.extintas=(w.m.extintas||0)+1}}});
  w.m.especies=vivas;w.m.bichos=w.cri.length;
}
export const siembra=(w,sem,x,y,n=6)=>{const s=especieDe(w,sem);let k=0;for(let t=0;t<n*8&&k<n;t++){const a=x+ent(7)-3,b=cy(y+ent(7)-3),i=ix(a,b);if(!puede(s.g,agua(w,i))&&s.f!==3)continue;if(w.cri.length>=topeCri(w)+60)break;criatura(w,s,((a%AN)+AN)%AN,b);k++}return k?s:null};

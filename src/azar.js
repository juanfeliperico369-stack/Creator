// Azar con semilla, ruido 3D y el inventor de nombres.
export function dado(s){s>>>=0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=dado(Date.now()&0xffffffff);
export const sembrarAzar=s=>{R=dado(s)};
export const az=()=>R();
export const ent=n=>Math.floor(R()*n);
export const uno=l=>l[Math.floor(R()*l.length)];
export const lim=(v,a,b)=>v<a?a:v>b?b:v;
export const huella=(a,b)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};

export function ruido3(semilla){
  const g=dado(semilla),P=new Uint8Array(512),v=new Float32Array(256);
  const o=[...Array(256).keys()];for(let i=255;i>0;i--){const j=Math.floor(g()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
  for(let i=0;i<512;i++)P[i]=o[i&255];for(let i=0;i<256;i++)v[i]=g()*2-1;
  const s=t=>t*t*(3-2*t);
  const n=(x,y,z)=>{
    const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=s(x-X),w=s(y-Y),q=s(z-Z),a=X&255,b=Y&255,c=Z&255;
    const h=(i,j,k)=>v[P[P[P[(a+i)&255]+((b+j)&255)]+((c+k)&255)]];
    const m=(p,r,t)=>p+(r-p)*t;
    return m(m(m(h(0,0,0),h(1,0,0),u),m(h(0,1,0),h(1,1,0),u),w),m(m(h(0,0,1),h(1,0,1),u),m(h(0,1,1),h(1,1,1),u),w),q);
  };
  return(x,y,z,oct=5)=>{let a=1,f=1,t=0,m=0;for(let i=0;i<oct;i++){t+=a*n(x*f+i*17,y*f,z*f-i*9);m+=a;a*=.5;f*=2.03}return t/m};
}

// Cada pueblo tiene su propia lengua: unas consonantes, unas vocales y una manera de cerrar las palabras.
const CONS=['m','n','l','r','s','t','k','v','d','b','g','p','z','f','j','ch','sh','th','rr','kh','tl','qu','ll','y','h','br','dr','kr'];
const VOC=['a','e','i','o','u','ai','ei','au','ia','ue','oa'];
const FIN=['','','n','r','s','l','k','m','th','sh','x','z'];
export function lengua(s=ent(1e9)){
  const g=dado(s),e=(l,n)=>{const c=[...l],r=[];while(r.length<n&&c.length)r.push(c.splice(Math.floor(g()*c.length),1)[0]);return r};
  return{c:e(CONS,8),v:e(VOC.slice(0,5),3).concat(e(VOC,2)),f:e(FIN,4),l:g()<.4?1:2};
}
export function palabra(L,largo){
  let s='';const n=largo||(L.l+ent(2));
  for(let i=0;i<n;i++)s+=(i||R()<.75?uno(L.c):'')+uno(L.v);
  s+=uno(L.f);return s[0].toUpperCase()+s.slice(1);
}

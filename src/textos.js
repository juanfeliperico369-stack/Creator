import es from'./idiomas/es.js';
const IDI={es};let L=es,cod='es';
export const agregarIdioma=(k,v)=>{IDI[k]=v};
export const idiomas=()=>Object.entries(IDI).map(([k,v])=>[k,v._n]);
export function ponerIdioma(k){cod=IDI[k]?k:'es';L=IDI[cod];return cod}
export const codigo=()=>cod;
export const crudo=k=>L[k]??es[k];
export const num=n=>{try{return Math.round(n).toLocaleString(cod==='hi'?'hi-IN':cod)}catch{return''+Math.round(n)}};
export function t(k,v){let s=L[k]??es[k]??k;if(typeof s!=='string')return s;return v?s.replace(/\{(\w)\}/g,(m,c)=>v[c]??m):s}

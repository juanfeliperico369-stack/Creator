// Una vida entre todas: escoges a alguien de un pueblo y su historia se escribe sola, con lo que pasa y con lo que haces.
import{az,ent,uno,lim,palabra}from'./azar.js';
import{ix,dx,dist,cuento,agua}from'./mundo.js';
import{persona1,nombrar}from'./gente.js';
// Actos que se notan desde una casa. Los que no están aquí y hacen daño cuentan como herida.
const BUENOS={lluvia:'lluvia',mana:'mana',fertil:'mana',curar:'curar',senal:'senal',luz:'senal',bosque:'bosque',paz:'paz',puente:'obra',santuario:'obra',estatua:'obra',faro:'obra'},MALOS={rayo:'rayo',peste:'dano',fuego:'dano',terremoto:'dano',volcan:'dano',meteoro:'dano',diluvio:'dano',discordia:'dano'};
const nom=(w,v)=>palabra(w.rei[v.r].len);
// Quien sigues es alguien del mapa: el mismo cuerpo que trabaja, carga y come.
export const cuerpo=(P,w)=>w.gen.find(b=>b.id===P.b&&!b.x0);
function encarnar(P,w,v,b){b||=persona1(w,v,Math.max(0,w.anio-P.nac));b.pj=1;b.nac=P.nac;b.nom=P.n;P.b=b.id;return b}
export function nacer(w,v,de,b){
  const r=w.rei[v.r],P={w:w.id,v:v.id,n:nom(w,v)+' '+nom(w,v),esp:v.esp,nac:w.anio,fin:0,t:0,g:0,d:0,h:[],ya:{},ami:'',amor:'',hijo:'',s:ent(9999),r:v.r,ven:v.n,larga:52+ent(38),x:v.x,y:v.y};
  if(b&&!de){const a=w.anio-b.nac;P.n=nombrar(w,b);P.nac=b.nac;P.larga=Math.max(P.larga,a+12+ent(20));encarnar(P,w,v,b);P.h.push([P.nac,'nace',{v:v.n,n:P.n}]);P.ya.nace=P.nac;if(a>15){P.ya.pregunta=P.nac+6;P.ya.oficio=P.nac+15;P.h.push([P.nac+15,'oficio',{o:w.rei[v.r].ep}])}P.nuevo=1;return P}
  if(!de){nota(P,w,'nace',{v:v.n,n:P.n});encarnar(P,w,v,w.gen.find(b=>b.v===v.id&&!b.x0&&!b.eje&&w.anio-b.nac<3));return P}
  // quien hereda ya tiene años vividos: se anotan a su edad
  P.n=de.hijo;P.de=de.n;P.nac=de.hijoA;const a=w.anio-P.nac,en=(k,e,o)=>{P.ya[k]=P.nac+e;P.h.push([P.nac+e,k,o||{}])};P.larga=Math.max(P.larga,a+10+ent(16));
  en('nace',0,{v:v.n,n:P.n});if(a>6)en('pregunta',6);if(a>15)en('oficio',15,{o:w.rei[v.r].ep});if(a>24){P.amor=nom(w,v);en('amor',24,{m:P.amor})}if(a>30){P.hijo=nom(w,v)+' '+P.n.split(' ')[1];P.hijoA=P.nac+30;en('hijo',30,{m:P.hijo})}
  P.g=de.g*.4;P.t=de.t*.4;P.d=de.d*.4;P.nuevo=1;encarnar(P,w,v);return P}
function nota(P,w,k,v={}){P.h.push([w.anio,k,v]);if(P.h.length>60)P.h.splice(1,1);P.nuevo=1}
export const edad=(P,w)=>(P.fin||w.anio)-P.nac;
export const piensa=P=>{const m=Math.max(P.t,P.g,P.d);return m<3?'nada':m===P.t?'temor':m===P.g?'grat':'duda'};
export function casa(P,w){return w.vil.find(v=>v.id===P.v)}
function morir(P,w,k,v){const b=cuerpo(P,w);if(b)b.x0=1;P.fin=w.anio;nota(P,w,k,{n:edad(P,w),v:P.ven});cuento(w,'vida',{n:P.n,v:P.ven,a:edad(P,w)},2,v?ix(v.x,v.y):-1);if(v)v.fe=lim(v.fe+(P.g>P.t?5:P.d>P.g?-4:0),0,100)}
// Lo que el dios acaba de hacer, visto desde abajo.
export function presenciar(P,w,k,x,y){if(!P||P.fin||P.w!==w.id)return;const v=casa(P,w);if(!v)return;const lejos=['diluvio','paz'].includes(k);if(!lejos&&dist(x,y,v.x,v.y)>9)return;
  const b=BUENOS[k],m=MALOS[k];if(!b&&!m)return;if(b)P.g+=k==='lluvia'||k==='bosque'?1:4;else P.t+=5;const q=b||m;if(edad(P,w)<4||P.ya[q]&&w.anio-P.ya[q]<14)return;P.ya[q]=w.anio;nota(P,w,q)}
export function vivirAnio(P,w){if(!P||P.fin||P.w!==w.id)return;const e=edad(P,w);let v=casa(P,w);
  if(!v){morir(P,w,'muered');return}const r=w.rei[v.r],una=(k,o)=>{if(P.ya[k])return false;P.ya[k]=w.anio;nota(P,w,k,o);return true};
  P.ven=v.n;P.esp=v.esp;
  // si su cuerpo cayó (fuego, fiera, guerra, hambre), su historia termina ahí
  const B=cuerpo(P,w);if(!B){if(P.b){morir(P,w,'cae',v);return}encarnar(P,w,v)}else if(B.v!==P.v)B.v=P.v;
  if(e>=P.larga&&w.leyes.muerte){morir(P,w,'muere',v);return}
  if(v.pes){if(!P.ya.peste||w.anio-P.ya.peste>25){P.ya.peste=w.anio;nota(P,w,'peste')}else if(az()<.035){morir(P,w,'muerep',v);return}}
  if(v.r!==P.r){P.r=v.r;nota(P,w,'toma',{v:v.n});return}
  const g=Object.keys(r.gue).length;if(g&&!P.gue)nota(P,w,'guerra');P.gue=g;
  // la edad trae lo suyo; un suceso por año como mucho
  if(e>=6&&una('pregunta'))return;
  if(e>=9&&az()<.4&&!P.ya.amistad){P.ami=nom(w,v);una('amistad',{m:P.ami});return}
  if(e>=15&&una('oficio',{o:r.ep}))return;
  if(e>=20&&az()<.16&&!P.ya.amor){P.amor=nom(w,v);una('amor',{m:P.amor});return}
  if(P.amor&&e<44&&e>=22&&az()<.2&&!P.ya.hijo){P.hijo=nom(w,v)+' '+P.n.split(' ')[1];P.hijoA=w.anio;una('hijo',{m:P.hijo});return}
  if(e>=18&&e<60&&az()<.018){const o=w.vil.filter(q=>q!==v&&q.r===v.r&&dist(q.x,q.y,v.x,v.y)<22);if(o.length){const q=uno(o);P.v=q.id;P.ven=q.n;nota(P,w,'muda',{v:q.n});return}}
  if(e>=14&&w.calla>60&&az()<.05){P.d+=3;if(una('duda'))return}
  if(P.g>8&&P.g>P.t&&az()<.2&&una('reza'))return;
  if(e>=16&&v.f>66&&az()<.06&&una('fiesta'))return;
  if(e>=12&&v.sig&&w.vec&&az()<.2&&una('otra',{m:w.vec.n}))return;
  if(e>=12&&az()<.05&&!P.ya.visita){const o=(w.obr||[]).find(o=>o.n&&dist(o.x,o.y,v.x,v.y)<12);if(o){una('visita',{m:o.n});return}}
  if(e>=30&&az()<.06&&!P.ya.arbol){const i=ix(v.x+2,v.y+1);if(!agua(w,i))w.veg[i]=220;una('arbol');return}
  if(P.ami&&e>40&&az()<.04&&una('pena',{m:P.ami}))return;
  if(e>=62)una('vejez')}
// Dónde anda ahora: donde está su cuerpo.
export function donde(P,w,f=0){const b=cuerpo(P,w);return b?[b.px+dx(b.px,b.x)*f,b.py+(b.y-b.py)*f]:null}

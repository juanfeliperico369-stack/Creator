// Simulación de ganancias a 12 meses, en dólares. Cambia los supuestos y corre: node tools/negocio.mjs
const C={
  Baja:{inst:5000,dias:4,anun:1.2,ecpm:1,paga:.003,cos:.002,pc:150,don:5},
  Media:{inst:60000,dias:6,anun:1.5,ecpm:2,paga:.008,cos:.006,pc:2500,don:40},
  Alta:{inst:600000,dias:8,anun:1.8,ecpm:3,paga:.012,cos:.01,pc:20000,don:300}};
const TIENDA=.8,PRECIO=4.99,GASTOS={Baja:600,Media:2500,Alta:15000};// tienda: lo que queda tras su comisión (20 %)
console.log('| | Baja | Media | Alta |\n|---|---:|---:|---:|');
const f=(n,g)=>console.log(`| ${n} | ${Object.entries(C).map(([k,c])=>g(c,k).toLocaleString('es-CO',{maximumFractionDigits:0})).join(' | ')} |`);
const a=c=>c.inst*c.dias*c.anun*c.ecpm/1000,u=c=>c.inst*c.paga*5*TIENDA,s=c=>c.inst*c.cos*1.5*TIENDA,
 p=c=>c.pc*PRECIO*.8*.92*.95*.7,d=c=>c.don*4*.9,t=c=>a(c)+u(c)+s(c)+p(c)+d(c);
f('Instalaciones en Android (supuesto)',c=>c.inst);f('Copias de pago en computador (supuesto)',c=>c.pc);
f('Anuncios',a);f('Desbloquear todo, US$5',u);f('Cosméticos',s);f('Copias de pago',p);f('Donaciones',d);
f('**Ingreso neto**',t);f('Gastos',(c,k)=>GASTOS[k]);f('**Queda, antes de impuestos**',(c,k)=>t(c)-GASTOS[k]);

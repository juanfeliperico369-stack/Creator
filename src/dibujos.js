// Todo el arte pequeño se dibuja aquí, punto por punto: el atlas de casillas, las criaturas y las letras del modo texto.
import{O}from'./mundo.js';
const TIN='#17132a';
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function contorno(x,X,Y,w,h,col=TIN){const d=x.getImageData(X,Y,w,h),p=d.data,o=new Uint8Array(w*h);for(let i=0;i<w*h;i++)o[i]=p[i*4+3]>90?1:0;const r=parseInt(col.slice(1,3),16),g=parseInt(col.slice(3,5),16),b=parseInt(col.slice(5),16);
  for(let y=0;y<h;y++)for(let a=0;a<w;a++){const i=y*w+a;if(o[i])continue;if((a&&o[i-1])||(a<w-1&&o[i+1])||(y&&o[i-w])||(y<h-1&&o[i+w])){p[i*4]=r;p[i*4+1]=g;p[i*4+2]=b;p[i*4+3]=255}}x.putImageData(d,X,Y)}
// Atlas: 16 columnas por 8 filas, casillas de 16×24. Las 8 filas de arriba tapan la casilla del norte.
import{DECO}from'./suelo.js';
export{DECO};
export function atlas(){
  const c=lienzo(256,192),x=c.getContext('2d',{willReadFrequently:true});
  const D=(k,f,bor=1)=>{const X=k%16*16,Y=(k>>4)*24;f((col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X+a,Y+b,w,h)});if(bor)contorno(x,X,Y,16,24)};
  const G='#3f9b57',g='#2c7547',L='#7cc463',M='#8a5a3a',P='#c9c4d6',p='#8e88a8',W='#f4f1ff',T='#e2574c',t='#a9343f',A='#ffd44d',N='#2b2745',C='#59d6d0';
  D(O.RIO,r=>{r('#3aa0dc',0,8,16,16);r('#8fd4f5',2,11,5,1);r('#8fd4f5',9,16,5,1);r('#8fd4f5',4,21,4,1)},0);
  D(O.LAVA,r=>{r('#ff6a2b',0,8,16,16);r('#ffd44d',3,11,5,3);r('#ffd44d',9,17,4,3);r('#8c1f2d',0,14,4,2);r('#8c1f2d',11,10,4,2);r('#8c1f2d',5,21,5,2)},0);
  D(O.CRATER,r=>{r('#4a4258',3,12,10,8);r('#2b2540',4,14,8,5);r('#7b7290',3,12,10,1)});
  D(O.RUINA,r=>{r(p,3,14,3,8);r(p,9,17,4,5);r(P,3,14,1,8);r('#6b6585',6,20,3,2)});
  D(O.CULTIVO,r=>{for(let i=0;i<4;i++){r('#c99a3a',1,9+i*4,14,1);r(A,2,10+i*4,12,1);r('#6f9c3c',1,11+i*4,14,1)}},0);
  D(O.HUESOS,r=>{r(W,4,17,7,1);r(W,3,16,1,3);r(W,11,16,1,3);r(W,6,14,3,2)});
  D(O.CRISTAL,r=>{r('#8ff0ea',6,8,3,13);r(W,6,9,1,9);r('#4fb6d8',9,13,3,8);r('#c58cff',3,15,3,6)});
  D(O.CAMINO,r=>{r('#b89a6a',1,9,14,14);r('#b89a6a',0,11,16,10);r('#cbb083',2,11,5,2);r('#cbb083',9,16,4,2);r('#9c8056',5,19,3,1);r('#9c8056',11,12,2,1)},0);
  D(DECO.PASTO,r=>{r('#5fae50',3,17,1,3);r('#5fae50',5,18,1,2);r('#5fae50',11,12,1,3);r('#5fae50',13,13,1,2)},0);
  D(DECO.PASTO2,r=>{r('#4f9a48',8,19,1,3);r('#4f9a48',10,20,1,2);r('#4f9a48',3,11,1,2)},0);
  D(DECO.ARBOL,r=>{r(M,7,17,2,5);r(g,3,9,10,8);r(G,4,7,8,8);r(L,5,8,4,3)});
  D(DECO.ARBOL2,r=>{r(M,8,18,2,4);r(g,4,11,9,7);r(G,5,9,8,7);r(L,8,10,3,2);r(M,3,20,1,2);r(G,1,16,5,4)});
  D(DECO.PINO,r=>{r(M,7,20,2,3);r('#1f5f55',3,16,10,4);r('#2b7d6a',4,12,8,4);r('#3b9a7c',5,8,6,4);r('#3b9a7c',7,5,2,3)});
  D(DECO.PINO2,r=>{r(M,7,20,2,3);r('#2b6f68',3,16,10,4);r(W,3,16,6,1);r('#3b8a80',4,12,8,4);r(W,4,12,5,1);r('#3b8a80',6,7,4,5);r(W,6,7,3,1)});
  D(DECO.SELVA,r=>{r('#6b4a33',7,15,2,8);r('#1d6a45',1,9,14,7);r('#2f9455',2,6,11,6);r('#8edb5a',4,7,4,2);r('#8edb5a',10,10,3,1);r('#ff6f91',3,13,1,1)});
  D(DECO.PALMA,r=>{r('#a97b4b',7,12,2,10);r(G,2,9,5,2);r(G,9,9,5,2);r(L,5,7,6,2);r(g,1,11,2,2);r(g,13,11,2,2)});
  D(DECO.ACACIA,r=>{r(M,7,13,2,9);r('#8a9b3a',1,9,14,4);r('#b5c04a',3,8,9,2)});
  D(DECO.CACTUS,r=>{r('#3f9b57',7,11,3,11);r('#3f9b57',4,14,2,4);r('#3f9b57',5,17,3,1);r('#3f9b57',11,12,2,4);r('#8edb7a',7,12,1,9)});
  D(DECO.JUNCO,r=>{r('#5b8a4a',3,13,1,8);r('#5b8a4a',6,11,1,10);r('#5b8a4a',11,14,1,7);r('#8a5a3a',6,10,1,3);r('#8a5a3a',11,13,1,2);r('#6fb7a0',2,20,11,1)},0);
  D(DECO.MATA,r=>{r('#b08a4a',4,18,8,2);r('#8f6f3c',6,16,4,2)},0);
  D(DECO.MONTE,r=>{r('#6a6382',1,18,14,5);r('#7c7596',3,14,10,5);r('#9a93b3',5,9,6,6);r('#9a93b3',7,6,3,3);r('#5a5372',9,10,4,10)});
  D(DECO.MONTE2,r=>{r('#6a6382',0,19,15,4);r('#857e9f',2,13,7,7);r('#5a5372',8,15,6,6);r('#a59ebd',3,11,4,4)});
  D(DECO.CUMBRE,r=>{r('#6a6382',1,18,14,5);r('#857e9f',3,14,10,5);r(W,5,7,6,7);r(W,7,4,3,3);r('#c4d6f0',9,9,3,6);r(W,4,13,3,3)});
  D(DECO.ROCA,r=>{r(p,4,16,8,5);r(P,5,15,5,2)});
  D(DECO.OLA,r=>{r('#ffffff',3,13,4,1);r('#ffffff',7,14,3,1)},0);
  D(DECO.TEMPANO,r=>{r(W,4,14,8,5);r('#bfe4f7',4,18,8,3);r(W,6,11,3,3)});
  D(DECO.FLOR,r=>{r('#ff6f91',4,14,2,2);r(A,10,18,2,2);r('#5fae50',5,16,1,2);r('#5fae50',10,20,1,2)},0);
  D(DECO.CORAL,r=>{r('#ff8f7a',4,17,1,4);r('#ff8f7a',6,15,1,6);r('#ffc46b',10,16,2,5)},0);
  D(DECO.GRIETA,r=>{r('#5d5670',3,12,5,1);r('#5d5670',7,13,1,4);r('#5d5670',8,16,5,1)},0);
  D(DECO.FUEGO,r=>{r('#ff5a2b',3,11,10,11);r('#ff5a2b',6,6,4,6);r(A,5,14,6,8);r(W,7,18,3,4)});
  D(DECO.TINTA,r=>{r('#0c0818',0,8,16,16);r('#2b1d52',3,12,4,2);r('#2b1d52',10,18,3,2)},0);
  // obra: estacas y andamio; luego, muros a medio subir. Y el tocón que deja un hacha
  D(O.OBRA,r=>{r('#c9b48a',2,17,12,5);r(M,2,11,1,11);r(M,13,11,1,11);r(M,2,14,12,1);r('#c98f4e',5,19,4,2)});
  D(O.OBRA2,r=>{r('#d9c39a',3,13,10,9);r('#c9b48a',3,13,4,2);r(M,1,7,1,15);r(M,14,7,1,15);r(M,1,10,14,1);r(M,1,15,14,1);r(N,7,18,2,4)});
  D(O.TOCON,r=>{r(M,6,18,4,3);r('#e0b27a',6,17,4,1);r('#c98f4e',11,20,2,1)});
  // veta: roca con brillo de metal. Corral: cerca y paja
  D(O.VETA,r=>{r('#5a5372',2,14,12,8);r('#6f6889',3,12,9,4);r('#e08a4a',4,14,3,2);r('#ffd9a8',5,14,1,1);r('#e08a4a',9,17,3,2);r('#ffd9a8',10,17,1,1);r('#e08a4a',5,19,2,1);r('#8e88a8',8,12,3,1)});
  D(O.CORRAL,r=>{r('#d9b45c',3,18,6,3);r('#f0d27a',4,17,4,1);r(M,1,13,14,1);r(M,1,16,14,1);for(let i=0;i<4;i++)r(M,1+i*4+(i===3?1:0),11,1,11);r('#a97b4b',1,20,14,1)});
  D(O.CHOZA,r=>{r('#c98f4e',3,15,10,7);r('#a86f3a',4,12,8,3);r('#a86f3a',6,10,4,2);r(N,7,18,2,4)});
  D(O.CHOZA2,r=>{r('#e0b27a',3,15,10,7);r('#8a5a3a',2,12,12,3);r('#8a5a3a',4,10,8,2);r(N,7,17,3,5);r('#ff8a3c',12,20,2,2)});
  D(O.CASA,r=>{r('#f0d9ae',3,14,10,8);r(T,2,11,12,3);r(t,4,9,8,2);r(N,7,18,2,4);r(A,4,16,2,2);r(A,10,16,2,2)});
  D(O.PIEDRA,r=>{r('#d9d3e4',2,12,12,10);r('#4e6fb5',2,9,12,3);r('#3b5490',4,7,8,2);r(N,7,18,2,4);r(A,4,14,2,2);r(A,10,14,2,2);r(A,4,18,2,2)});
  D(O.TORRE,r=>{r('#cfc8dc',5,6,6,16);r('#7f5bd0',4,4,8,3);r('#7f5bd0',7,1,2,3);r(A,7,10,2,3);r('#a59ebd',9,7,2,15)});
  D(O.ALTAR,r=>{r(P,3,18,10,4);r(P,5,13,2,5);r(P,9,13,2,5);r(p,4,11,8,2);r('#ff8a3c',7,15,2,3)});
  D(O.TEMPLO,r=>{r(W,2,20,12,2);r(W,3,12,2,8);r(W,7,12,2,8);r(W,11,12,2,8);r(A,2,9,12,3);r(A,5,6,6,3);r('#e0a92f',7,4,2,2)});
  D(O.CASTILLO,r=>{r('#b8b1c9',2,12,12,10);r('#cfc8dc',1,7,4,15);r('#cfc8dc',11,7,4,15);r(T,1,3,3,3);r(T,11,3,3,3);r('#b8b1c9',1,6,1,2);r('#b8b1c9',14,6,1,2);r(N,6,16,4,6);r('#b8b1c9',7,10,2,2)});
  D(O.MOLINO,r=>{r('#f0d9ae',5,12,6,10);r(T,5,10,6,2);r(W,2,7,5,1);r(W,9,14,5,1);r(W,6,3,1,6);r(W,10,11,1,7);r(N,7,10,2,2)});
  D(O.FABRICA,r=>{r('#a0564b',1,14,14,8);r('#7d3f3c',1,12,4,2);r('#7d3f3c',6,12,4,2);r('#5a5372',12,4,2,10);r(A,3,17,2,2);r(A,7,17,2,2);r('#cfc8dc',11,1,4,3)});
  D(O.EDIFICIO,r=>{r('#8fa7d6',3,6,10,16);r('#6f86ba',10,6,3,16);for(let i=0;i<4;i++){r(A,4,8+i*3,2,1);r(A,7,8+i*3,2,1)}});
  D(O.RASCACIELO,r=>{r('#5f7fd1',4,3,8,19);r('#3f58a3',9,3,3,19);r('#5f7fd1',7,0,2,3);for(let i=0;i<6;i++){r('#ffe58a',5,5+i*3,1,1);r('#ffe58a',7,5+i*3,1,1);r(C,10,6+i*3,1,1)}});
  D(O.ANTENA,r=>{r(P,7,5,2,16);r(P,4,20,8,2);r(W,3,4,4,5);r(p,4,9,3,1);r(T,8,2,1,3)});
  D(O.COHETE,r=>{r('#5a5372',2,20,12,2);r(W,6,4,4,14);r(T,7,1,2,3);r(T,4,14,2,4);r(T,10,14,2,4);r(C,7,7,2,2);r('#a59ebd',12,7,1,13)});
  D(O.CUPULA,r=>{r('#bff3f0',3,11,10,8);r('#bff3f0',5,8,6,3);r(W,5,10,2,4);r('#5a7bb5',2,19,12,3);r('#43b36b',6,15,5,4)});
  D(O.MAGA,r=>{r('#5b3fa8',5,8,6,14);r('#7f5bd0',4,6,8,3);r('#c58cff',7,2,2,4);r(C,6,0,4,2);r(A,7,12,2,3)});
  D(O.PORTAL,r=>{r('#5b3fa8',2,20,12,2);r('#7f5bd0',2,7,3,13);r('#7f5bd0',11,7,3,13);r('#7f5bd0',4,4,8,3);r(C,5,8,6,12);r(W,7,11,2,5)});
  D(O.BIBLIO,r=>{r('#f0e6d0',2,13,12,9);r('#3a8f86',1,10,14,3);r('#3a8f86',4,8,8,2);r(T,4,15,1,5);r('#4e6fb5',6,15,1,5);r(A,8,15,1,5);r(T,10,15,1,5);r('#4e6fb5',12,15,1,5)});
  D(O.MONUMENTO,r=>{r(P,5,19,6,3);r(A,6,8,4,11);r('#e0a92f',9,8,1,11);r(A,7,4,2,4);r(A,4,10,2,2);r(A,10,7,2,2)});
  D(O.PUERTO,r=>{r(M,2,16,12,2);r(M,3,18,1,4);r(M,12,18,1,4);r(W,8,9,1,7);r(T,9,9,4,3)});
  D(O.REACTOR,r=>{r(W,2,10,6,12);r(P,3,8,4,2);r(P,6,12,2,10);r('#5a7bb5',9,15,6,7);r(A,11,17,2,2);r('#cfe',3,4,4,3)});
  D(O.JARDIN,r=>{r('#cfc8dc',2,18,12,4);r(G,2,16,12,2);r('#cfc8dc',4,12,8,4);r(G,4,10,8,2);r('#cfc8dc',6,7,4,3);r(L,5,5,6,2);r(C,7,12,1,10)});
  D(O.MONOLITO,r=>{r(N,5,4,6,18);r('#6b6585',5,4,1,18)});
  // lo que construye el dios: piedra clara con oro, para que se note que no la hizo nadie de ahí
  D(O.PUENTE,r=>{r('#17132a',0,10,16,12);r('#c9b48a',0,12,16,8);r('#e8d9b0',0,12,16,2);r('#a08a5e',3,14,1,6);r('#a08a5e',7,14,1,6);r('#a08a5e',11,14,1,6);r('#a08a5e',15,14,1,6);r(P,0,10,16,1);r(P,0,21,16,1)},0);
  D(O.PUENTEV,r=>{r('#17132a',2,8,12,16);r('#c9b48a',4,8,8,16);r('#e8d9b0',4,8,2,16);r('#a08a5e',6,10,6,1);r('#a08a5e',6,14,6,1);r('#a08a5e',6,18,6,1);r('#a08a5e',6,22,6,1);r(P,2,8,1,16);r(P,13,8,1,16)},0);
  D(O.MURALLA,r=>{r('#cfc8dc',0,12,16,11);r('#e9e4f2',0,12,16,2);r('#cfc8dc',0,9,4,3);r('#cfc8dc',6,9,4,3);r('#cfc8dc',12,9,4,3);r('#8e88a8',0,17,16,1);r('#8e88a8',5,14,1,3);r('#8e88a8',11,18,1,4);r('#8e88a8',3,18,1,4)});
  D(O.SANTUARIO,r=>{r(P,1,20,14,3);r(W,2,18,12,2);r(W,3,9,2,9);r(W,11,9,2,9);r(A,2,6,12,3);r(A,5,3,6,3);r('#fff6c9',7,1,2,2);r(N,5,9,6,9);r('#ffd44d',7,11,2,7);r('#fff6c9',7,13,2,3)});
  D(O.ESTATUA,r=>{r(p,3,20,10,3);r(P,4,17,8,3);r(W,6,8,4,9);r(W,6,3,4,4);r(W,3,6,3,2);r(W,2,2,2,5);r(W,10,9,2,5);r('#bdb6d2',9,8,1,9);r(A,5,1,6,1);r(A,2,0,2,2)});
  D(O.FARO,r=>{r(p,3,20,10,3);r(W,5,8,6,12);r(T,5,10,6,2);r(T,5,15,6,2);r(N,4,7,8,1);r('#fff08a',5,3,6,4);r('#ffffff',7,4,2,2);r(T,6,1,4,2);r('#bdb6d2',10,8,1,12)});
  return c;
}
// Letras del modo Texto: una por bioma (0–18) y otras para casas, reinos y tinta.
export const LETRAS='≈~-.,♣♠"·↑\'*▲△;%x◊:⌂♜✦#'.split('');
export function letras(){const c=lienzo(1024,32),x=c.getContext('2d');x.font='bold 28px ui-monospace,Menlo,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';LETRAS.forEach((l,i)=>x.fillText(l,i*32+16,17));return c}

export const hsl=(h,s,l)=>`hsl(${(h*360+360)%360|0} ${s}% ${l}%)`;
// Criaturas: el cuerpo sale de sus genes. 16×16, dos posturas.
const memo=new Map();
export function criaturaImg(e,pose,man=0){const g=e.g,k=[e.f,g[0]*4|0,g[7]*24|0,g[2]>.62?1:0,g[8]*3|0,g[6]>.7?1:0,e.mag?1:0,pose,man].join();let c=memo.get(k);if(c)return c;
  if(memo.size>500)memo.clear();c=lienzo(16,16);const x=c.getContext('2d',{willReadFrequently:true}),h=g[7],a=hsl(h,62,62),b=hsl(h,58,44),d=hsl(h+.08,70,78),r=(q,X,Y,w=1,H=1)=>{x.fillStyle=q;x.fillRect(X,Y,w,H)},ojo=TIN,p=pose,car=g[2]>.62,duro=g[8]>.66;
  switch(e.f){
    case 0:r(b,4,11,1,3-p);r(b,6,11,1,2+p);r(b,10,11,1,3-p);r(b,12,11,1,2+p);r(a,3,7,10,5);r(d,4,10,7,2);r(a,11,4,4,5);r(ojo,13,6);if(car){r('#fff',14,8);r(b,11,3,1,2);r(b,1,6,3,1)}else{r(b,11,3,1,2);r(b,14,3,1,2);r(d,2,7,2,2)}if(duro){r('#fff',14,2,1,2);r(b,4,6,6,1)}break;
    case 1:r(b,6,12,1,3-p);r(b,9,12,1,2+p);r(a,5,7,6,6);r(d,6,8,4,3);r(a,5,2,6,5);r(ojo,7,4);r(ojo,9,4);r(b,4,8,1,3);r(b,11,8-p,1,3);r(b,5,1,6,2);break;
    case 2:r(a,4,6,8,5);r(d,5,9,6,2);r(b,1+p,5,2,7);r(a,3,7,2,3);r(ojo,10,7);r(b,7,4,3,2);if(car)r('#fff',11,10);break;
    case 3:r(a,5,7,6,5);r(d,6,10,4,2);r(a,9,4,4,4);r('#ffb23c',13,6,2,1);r(ojo,11,5);r(b,3,p?3:8,5,3);r('#ffb23c',7,12,1,2);r('#ffb23c',9,12,1,2);break;
    case 4:r(a,4,7,8,5);r(d,5,7,3,2);r(b,2+p,6,2,3);r(b,12-p,6,2,3);r(b,4,12,1,2);r(b,7,12,1,2);r(b,10,12,1,2);r(ojo,6,9);r(ojo,9,9);if(duro)r(b,5,5,6,2);break;
    case 5:r(a,4,8-p,8,5+p);r(a,3,10,10,3);r(d,5,9-p,2,2);r(ojo,7,10);r(ojo,10,10);break;
    case 6:r(a,2,11,4,2);r(a,5,9+p,3,2);r(a,7,11,4,2);r(a,10,7,3,5);r(a,11,4,4,4);r(ojo,13,5);r(T0,15,7);if(e.mag){r(d,4,3+p*2,6,3);r(d,3,5+p*2,3,2);r('#ffb23c',14,8,2,1)}break;
    case 7:r(M0,6,8,4,5);r(M0,5,13,2,2-p);r(M0,9,13,2,1+p);r(b,3,2,10,5);r(a,4,1,8,4);r(d,5,2,3,1);r(ojo,7,9);r(ojo,9,9);break;
    case 8:r(b,5,12,2,3-p);r(b,9,12,2,2+p);r(a,3,6,10,7);r(d,4,6,4,2);r(a,5,2,6,4);r('#59f0e0',6,4);r('#59f0e0',9,4);r(b,2,8,1,4);r(b,13,8,1,4);break;
    case 9:r('#fff7c8',6,5+p,4,5);r(a,5,6+p,6,3);r('#fff',7,6+p,2,2);r(d,3,3+p,1,1);r(d,12,4+p,1,1);r(d,8,12+p,1,1);break;
  }
  if(man){const Y=e.f===0?8:7;r('#e2574c',e.f===0?10:5,Y,2,1);r('#ffd44d',e.f===0?11:6,Y+1,1,1)}
  contorno(x,0,0,16,16,e.f===9?'#c79a2a':TIN);memo.set(k,c);return c}
const T0='#e2574c',M0='#8a5a3a';
// La gente: la piel y la cabeza salen de la especie; la ropa, del reino.
const memo2=new Map();
export function genteImg(e,col,ep,pose,mil,ca=0,he=0,ni=0){const k=[e.f,e.g[7]*20|0,col,ep>5?2:ep>2?1:0,pose,+mil,ca,he,ni].join();let c=memo2.get(k);if(c)return c;if(memo2.size>900)memo2.clear();
  c=lienzo(12,14);const x=c.getContext('2d',{willReadFrequently:true}),r=(q,X,Y,w=1,H=1)=>{x.fillStyle=q;x.fillRect(X,Y,w,H)},h=e.g[7],a=e.k==='humano'?['#8d5a3b','#c98b60','#f0c39a'][Math.round(h*97)%3]:hsl(h,60,64),b=hsl(h,55,42);
  r(b,4,11,1,2-pose);r(b,7,11,1,1+pose);r(col,3,6,6,5);r(a,3,1,6,5);if(e.f===2||e.f===6)r(b,2,2,1,3);if(e.f===3)r('#ffb23c',9,3,2,1);if(e.f===4){r(b,3,0,1,1);r(b,8,0,1,1)}if(e.f===7)r('#3f9b57',2,0,8,2);if(e.f===8)r(b,3,1,6,1);if(e.f===1)r('#3a2a3a',3,0,6,2);if(e.f===0){r(b,2,0,2,2);r(b,8,0,2,2)}
  r(TIN,5,3);r(TIN,7,3);r(a,2,7+pose,1,2);r(a,9,8-pose,1,2);if(mil>1){r('#f4f1ff',10,1,1,7);r('#ffd44d',9,7,3,1);r('#b9b4cc',3,0,6,2);r('#8e88a8',3,6,6,2)}else if(mil)r('#8a5a3a',10,1,1,9)
  // herramienta (sube y baja con el gesto) y carga
  const y=pose?1:4;if(he===1){r('#8a5a3a',10,y,1,6);r('#d9d3e4',8,y,3,2)}else if(he===2){r('#8a5a3a',10,y,1,6);r('#8e88a8',8,y,4,1)}else if(he===3){r('#8a5a3a',10,y,1,6);r('#cfc8dc',9,y,3,1);r('#ffd44d',2,10,2,2)}else if(he===4){r('#8a5a3a',10,0,1,8);r('#7fd0ff',11,6+pose*2,1,3)}else if(he===5){r('#8a5a3a',10,y,1,6);r('#6b6585',9,y,3,3)}else if(he===6){r('#8a5a3a',10,1,1,9);r('#e8e6f5',10,0,1,2)}else if(he===7)r('#7fd0ff',9,4+pose,3,3);
  if(ca===1){r('#ffd44d',2,6,8,3);r('#c99a3a',2,8,8,1);r('#fff0b0',3,6,3,1)}else if(ca===2){r('#8a5a3a',0,7,12,2);r('#e0b27a',0,7,1,2);r('#a97b4b',2,7,8,1)}else if(ca===3){r('#8e88a8',3,6,6,4);r('#c9c4d6',3,6,3,1)}else if(ca===4){r('#e2574c',3,6,6,3);r('#f4f1ff',9,7,2,1)}else if(ca===5){r('#8fd4f5',2,7,7,2);r('#8fd4f5',9,6,1,4)}else if(ca===6){r('#c98f4e',2,6,8,5);r('#17132a',5,6,1,5)}else if(ca===7){r('#e08a4a',3,7,6,3);r('#ffd9a8',4,7,2,1);r('#a85f2c',3,9,6,1)}else if(ca===8){r('#e8e6f5',4,6,4,5);r('#8e88a8',4,8,4,1);r('#fff',5,5,2,1)}
  if(ni){const q=lienzo(12,14),z=q.getContext('2d',{willReadFrequently:true});z.imageSmoothingEnabled=false;z.drawImage(c,2,5,8,9);contorno(z,0,0,12,14);memo2.set(k,q);return q}
  contorno(x,0,0,12,14);memo2.set(k,c);return c}
// Un barco con quien lo lleva. La vela es del reino; desde la era de las máquinas, echa humo.
export function barcoImg(e,col,ep,ca,pose){const k='b'+[e.f,e.g[7]*20|0,col,ep>4?1:0,ca,pose].join();let c=memo2.get(k);if(c)return c;c=lienzo(20,20);const x=c.getContext('2d',{willReadFrequently:true}),r=(q,X,Y,w=1,H=1)=>{x.fillStyle=q;x.fillRect(X,Y,w,H)},a=e.k==='humano'?'#c98b60':hsl(e.g[7],60,64),y=pose;
  r('#8a5a3a',2,13+y,16,3);r('#6b4a33',4,16+y,12,1);r('#a97b4b',2,13+y,16,1);if(ep>4){r('#cfc8dc',8,9+y,6,4);r(col,10,4+y,3,5);r('#8e88a8',10,1,2,2);r('#cfc8dc',12+y,0,2,1)}else{r('#6b4a33',10,2+y,1,11);r(col,11,3+y,5,7);r('#ffffff55',11,3+y,5,2)}
  r(a,5,8+y,3,3);r(TIN,7,9+y);r(col,5,11+y,3,2);if(ca)r(['','#ffd44d','#a97b4b','#8e88a8','#e2574c','#8fd4f5','#c98f4e','#e08a4a','#e8e6f5'][ca],ep>4?15:12,10+y,3,3);contorno(x,0,0,20,20);memo2.set(k,c);return c}
export const PALREI=(()=>{const l=[[0,0,0]];for(let i=0;i<63;i++){const h=(i*.381966+.02)%1,s=.72-(i%3)*.12,v=.62-(i%4)*.07,f=n=>{const k=(n+h*12)%12,a=s*Math.min(v,1-v);return Math.round(255*(v-a*Math.max(-1,Math.min(k-3,9-k,1))))};l.push([f(0),f(8),f(4)])}return l})();
export const colRei=c=>`rgb(${PALREI[c]})`;

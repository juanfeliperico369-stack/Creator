// Los cien niveles, lo que regala cada uno, los hitos y las preguntas sin fin.
import{ent,uno}from'./azar.js';
import{SEMILLAS}from'./vida.js';import{TIPOS}from'./mundo.js';import{PODERES}from'./poderes.js';
export const ESTILOS=['tinta','pixel','pergamino','grabado','neon','vector','texto'];
export const MANOS=['mano','pluma','ojo','semilla','brocha','aguja','lampara','corona'];
export const MARCOS=['tinta','papel','selva','magma','abismo','oro'];
export const CIELOS=['noche','aurora','brasa','niebla','pagina','vacio'];
export const MUSICAS=['silencio','cuna','tambor','engranaje','orbita','coro'];
export const AROS=['nada','anillo','lunas','corona','cinta','ojo'];
export const LEYES={evo:3,voz:3,guerra:3,magia:3,ciencia:3,azar:3,hambre:1,muerte:1,tinta:3,vecino:3};
export const DE_FABRICA=['p:subir','p:bajar','p:lluvia','p:bosque','p:siembra','s:lanudo','s:aleta','t:blanco','t:templado','e:tinta','m:mano','u:tinta','c:noche','q:silencio','a:nada'];
// [meta, cantidad, detalle, premio]
export const NIVELES=[
 ['usar',8,'subir','p:montana'],['tierra',8,0,'s:pluma'],['usar',3,'montana','p:sol'],['usar',6,'lluvia','e:pixel'],['verde',8,0,'s:enjambre'],['usar',3,'sol','p:mar'],['tierra',18,0,'m:pluma'],['verde',25,0,'p:marbaja'],['leer',1,0,'i:1'],['anios',60,0,'s:gelo'],
 ['bichos',12,0,'s:colmillo'],['especies',3,0,'p:fertil'],['usar',3,'fertil','l:evo'],['bichos',80,0,'p:chispa'],['especies',5,0,'c:aurora'],['nuevas',1,0,'p:calor'],['ley',2,'evo','s:caparazon'],['especies',7,0,'p:frio'],['nuevas',4,0,'i:2'],['bichos',250,0,'s:humano'],
 ['despiertas',1,0,'p:senal'],['villas',3,0,'p:mana'],['usar',2,'senal','l:voz'],['pob',400,0,'p:curar'],['plegarias',2,0,'e:pergamino'],['villas',8,0,'p:inspirar'],['epoca',2,0,'s:sierpe'],['pob',3000,0,'t:oceano'],['plegarias',4,0,'m:ojo'],['villas',15,0,'i:3'],
 ['reinos',2,0,'p:rayo'],['mandatos',1,0,'p:profeta'],['usar',2,'rayo','u:papel'],['templos',3,0,'q:cuna'],['fe',28,0,'p:valor'],['epoca',3,0,'t:selva'],['mandatos',2,0,'p:peste'],['reinos',4,0,'s:coloso'],['calla',100,0,'i:4'],['fe',36,0,'p:paz'],
 ['reinos',5,0,'p:discordia'],['usar',1,'discordia','l:guerra'],['paces',1,0,'p:terremoto'],['pob',20000,0,'c:brasa'],['ley',1,'guerra','t:desierto'],['alianzas',1,0,'m:semilla'],['paz',60,0,'p:volcan'],['fel',60,0,'u:selva'],['epoca',4,0,'e:grabado'],['paz',120,0,'i:5'],
 ['crear',1,0,'l:magia'],['ley',2,'magia','l:ciencia'],['ley',1,'ciencia','s:fulgor'],['despiertas',1,0,'t:violeta'],['epoca',5,0,'a:anillo'],['magos',1,0,'s:raiz'],['mandatos',3,0,'t:cristal'],['ambos',1,0,'s:dragon'],['nuevas',8,0,'q:tambor'],['pob',100000,0,'i:6'],
 ['epoca',6,0,'p:fuego'],['verde',45,0,'l:azar'],['calma',5,0,'c:niebla'],['usar',4,'inspirar','e:neon'],['pob',400000,0,'t:volcan'],['epoca',7,0,'q:engranaje'],['calma',3,0,'a:lunas'],['fel',64,0,'l:hambre'],['plegarias',8,0,'m:brocha'],['calla',200,0,'i:7'],
 ['epoca',8,0,'t:roca'],['crear',1,0,'s:litico'],['colonias',1,0,'p:meteoro'],['mundos',2,0,'a:corona'],['usar',1,'meteoro','t:hielo'],['colonias',3,0,'u:magma'],['despiertas',2,0,'s:abisal'],['mundos',3,0,'t:toxico'],['pob',1200000,0,'p:luz'],['mundos',4,0,'e:vector'],
 ['usar',3,'luz','l:muerte'],['tinta',1,0,'p:borron'],['leer',1,0,'q:orbita'],['plegarias',8,0,'a:cinta'],['especies',10,0,'m:aguja'],['tinta',2,0,'l:tinta'],['templos',5,0,'c:pagina'],['mandatos',4,0,'u:abismo'],['paz',150,0,'p:extinguir'],['tinta',3,0,'i:8'],
 ['mundos',5,0,'e:texto'],['calla',250,0,'a:ojo'],['despiertas',2,0,'m:lampara'],['fel',68,0,'c:vacio'],['ambos',1,0,'p:diluvio'],['colonias',6,0,'p:grieta'],['nuevas',12,0,'u:oro'],['pob',3000000,0,'q:coro'],['calla',300,0,'m:corona'],['final',1,0,'x:fin']
];
// lo que además se aprende a construir en ciertos niveles
export const EXTRA={27:'p:puente',34:'p:santuario',38:'p:estatua',44:'p:muralla',59:'p:faro',64:'l:vecino'};
export const nivelDe=id=>NIVELES.findIndex(q=>q[3]===id)+1||+Object.keys(EXTRA).find(n=>EXTRA[n]===id)||0;
export const CUENTA=new Set(['adoradas','pactos','retos','usar','anios','nuevas','plegarias','mandatos','despiertas','paces','alianzas','templos','crear','colonias','leer']);
export const HITOS=[['usar',500,'subir'],['usar',100,'rayo'],['usar',60,'siembra'],['bichos',500],['especies',15],['especies',22],['nuevas',50],['nuevas',150],['villas',60],['villas',90],['reinos',12],['reinos',22],['pob',2500000],['epoca',5],['epoca',8],['fe',55],['fe',75],['fel',78],['paz',400],['calla',800],['plegarias',50],['mandatos',20],['alianzas',20],['colonias',20],['mundos',9],['tierra',90],['verde',85],['despiertas',10],['anios',10000],['usar',10,'meteoro'],['obras',25],['adoradas',12],['pactos',1],['retos',3],['domados',30],['viajes',100]];
export const precio=id=>({p:40,s:35,t:45,l:30,e:60,u:40,c:35,q:30,a:45,m:25,i:20,x:0})[id[0]];
export const TODO=()=>[...DE_FABRICA,...NIVELES.map(n=>n[3]),...Object.values(EXTRA)].filter(x=>x[0]!=='x');
const MOLDES=[['usar',12,'lluvia'],['usar',5,'chispa'],['usar',6,'mana'],['verde',30],['verde',60],['especies',9],['especies',13],['bichos',350],['nuevas',10],['nuevas',20],['villas',30],['villas',60],['reinos',8],['reinos',12],['pob',300000],['pob',2000000],['epoca',5],['epoca',7],['epoca',8],['fe',40],['fel',66],['paz',150],['plegarias',10],['mandatos',5],['despiertas',2],['alianzas',4],['colonias',4],['mundos',4],['calla',220],['tinta',2],['tinta',3],['magos',1],['ambos',1],['calma',3],['crear',1],['templos',10],['anios',500],['adoradas',3]];
export function nivelInfinito(n,ult){let m;do m=uno(MOLDES);while(m[0]===ult);const f=1+Math.min(.5,(n-100)*.004)*(ent(3)/2);const fijo=['epoca','magos','ambos','calma','crear','fe','fel','verde','mundos','tinta'].includes(m[0]);return[m[0],fijo?m[1]:Math.round(m[1]*f),m[2]||0,'']}

// Une todo en un solo HTML. dist/ es la web (portal, juego y sin conexión); el de Android va a sus recursos.
import{build}from'esbuild';
import{readFileSync as lee,writeFileSync as pon,mkdirSync,rmSync,existsSync,cpSync}from'node:fs';
const R=new URL('../',import.meta.url).pathname,r=f=>lee(R+f,'utf8'),pkg=JSON.parse(r('package.json')),cfg=JSON.parse(r('config.json'));
const b64=f=>lee(R+'src/letras/'+f).toString('base64');
const cara=(n,p,f,u)=>`@font-face{font-family:${n};font-weight:${p};font-display:swap;src:url(data:font/woff2;base64,${b64(f)}) format("woff2")${u?`;unicode-range:${u}`:''}}`;
const LAT='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212',CIR='U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116';
const letras=cara('Londrina',900,'londrina-solid-latin-900-normal.woff2',LAT)+cara('Andika',400,'andika-latin-400-normal.woff2',LAT)+cara('Andika',700,'andika-latin-700-normal.woff2',LAT)+cara('Andika',400,'andika-cyrillic-400-normal.woff2',CIR)+cara('Andika',700,'andika-cyrillic-700-normal.woff2',CIR);
const css=(await build({stdin:{contents:r('web/estilos.css'),loader:'css'},write:false,minify:true})).outputFiles[0].text;
export async function armar(canal,cabeza=''){
  const js=(await build({entryPoints:[R+'src/app.js'],bundle:true,write:false,minify:true,format:'iife',target:['es2020','chrome87','safari14'],charset:'utf8',define:{__CFG__:JSON.stringify({...cfg,canal}),__VER__:JSON.stringify(pkg.version)}})).outputFiles[0].text;
  return r('web/index.html').replace('<!--CABEZA-->',()=>`${cabeza}<style>${letras}${css}</style>`).replace('<!--CODIGO-->',()=>`<script>${js.replaceAll('</script','<\\/script')}</script>`)}
const D=R+'dist/';rmSync(D,{recursive:true,force:true});mkdirSync(D+'jugar',{recursive:true});
const cab='<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icono-192.png">';
const web=await armar('web',cab);pon(D+'jugar/index.html',web);
pon(D+'God-of-the-Existence.html',await armar('suelto'));
for(const f of['manifest.webmanifest','icono.svg','icono-192.png','icono-512.png'])if(existsSync(R+'web/'+f))cpSync(R+'web/'+f,D+'jugar/'+f);
pon(D+'jugar/sw.js',r('web/sw.js').replace('__V__',pkg.version));
if(existsSync(R+'web/portal.html'))pon(D+'index.html',r('web/portal.html').replaceAll('__VER__',pkg.version).replaceAll('__APK__',cfg.apk).replace('/*LETRAS*/',()=>letras));
for(const f of['privacidad.html','portada.jpg','cosmos.jpg','ciudad.jpg','estilos.jpg','relieve.jpg','icono.svg'])if(existsSync(R+'web/'+f))cpSync(R+'web/'+f,D+f);
const an=R+'android/app/src/main/assets/';mkdirSync(an,{recursive:true});pon(an+'index.html',await armar('gratis'));
console.log(`${pkg.nombre} ${pkg.version}: ${(web.length/1024).toFixed(0)} KB`);

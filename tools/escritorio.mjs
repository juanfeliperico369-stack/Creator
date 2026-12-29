// Arma el juego para Windows, Mac y Linux. Uso: node tools/escritorio.mjs [win32-x64 linux-x64 darwin-arm64 darwin-x64]
// Antes: npm i --no-save @electron/packager@20 (o EMPACA=carpeta que ya lo tenga; ELECTRON_ZIPS=carpeta con los .zip oficiales ya bajados). Para que abra en Mac con Apple Silicon hace falta firmar, aunque sea sin cuenta: RCODESIGN=ruta/a/rcodesign
import{createRequire}from'node:module';import{execFileSync as corre}from'node:child_process';
import{readFileSync,writeFileSync,mkdirSync,rmSync,cpSync,readdirSync}from'node:fs';
import{armar}from'./construir.mjs';
const R=new URL('../',import.meta.url).pathname,pkg=JSON.parse(readFileSync(R+'package.json')),{packager}=await import(createRequire(process.env.EMPACA?process.env.EMPACA+'/':R).resolve('@electron/packager')),ELECTRON='45.8.2';
const T=R+'dist/pc/',A=T+'app/';mkdirSync(A,{recursive:true});writeFileSync(A+'index.html',await armar('pc'));for(const f of['principal.cjs','puente.cjs'])cpSync(R+'escritorio/'+f,A+f);cpSync(R+'web/icono-512.png',A+'icono.png');
writeFileSync(A+'package.json',JSON.stringify({name:'god-of-the-existence',productName:pkg.nombre,version:pkg.version,main:'principal.cjs',author:'OneZero',description:pkg.description}));
const IDI=new Set(['es','es-419','en-US','en','fr','pt-BR','pt_BR','it','ru','ja','zh-CN','zh_CN','hi']);
await Promise.all((process.argv.slice(2).length?process.argv.slice(2):['win32-x64','linux-x64','darwin-arm64','darwin-x64']).map(async q=>{const[platform,arch]=q.split('-');
  const[o]=await packager({dir:A,out:T+q,tmpdir:T+'tmp-'+q,overwrite:true,platform,arch,electronVersion:ELECTRON,...(process.env.ELECTRON_ZIPS?{electronZipDir:process.env.ELECTRON_ZIPS}:{}),asar:true,prune:false,quiet:true,name:pkg.nombre,executableName:platform==='linux'?'god-of-the-existence':pkg.nombre,appBundleId:'com.onezero.existence.pc',appCategoryType:'public.app-category.simulation-games',icon:R+'escritorio/icono',appCopyright:'© 2026 OneZero (Infinite Tree)',win32metadata:{CompanyName:'OneZero',FileDescription:pkg.nombre,ProductName:pkg.nombre},darwinDarkModeSupport:true});
  // sobran los idiomas que el juego no trae
  if(platform!=='darwin')for(const f of readdirSync(o+'/locales'))if(!IDI.has(f.replace('.pak','')))rmSync(o+'/locales/'+f);
  if(platform==='darwin'&&process.env.RCODESIGN)corre(process.env.RCODESIGN,['sign',`${o}/${pkg.nombre}.app`],{stdio:'pipe'});
  cpSync(R+'escritorio/LEEME.txt',o+'/LEEME.txt');
  const n=`God-of-the-Existence-${pkg.version}-${{win32:'Windows',linux:'Linux',darwin:'Mac'}[platform]}${platform==='darwin'?arch==='arm64'?'-AppleSilicon':'-Intel':''}.zip`,s=`${T}${q}`,d=readdirSync(s)[0];
  corre('zip',['-qry9',R+'dist/'+n,d],{cwd:s});console.log(n)}));

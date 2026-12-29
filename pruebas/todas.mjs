// Todas las pruebas, repartidas entre los núcleos del equipo.
import{spawn}from'node:child_process';import{cpus}from'node:os';
const N=Math.max(2,Math.min(8,cpus().length)),f=new URL('./unidad.mjs',import.meta.url).pathname,T=Date.now();
const r=await Promise.all(Array.from({length:N},(_,k)=>new Promise(y=>{const p=spawn(process.execPath,['--test','--test-reporter=tap',f],{env:{...process.env,PARTE:`${k}/${N}`}});let o='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);p.on('close',c=>y([c,o]))})));
let ok=0,mal=0;for(const[,o]of r){ok+=+(/^# pass (\d+)/m.exec(o)?.[1]||0);mal+=+(/^# fail (\d+)/m.exec(o)?.[1]||0)}
for(const[c,o]of r)if(c)console.log(o);
for(const[,o]of r)for(const m of o.matchAll(/ok \d+ - (.*)\n\s+---\n\s+duration_ms: ([\d.]+)/g))if(+m[2]>4000)console.log(`lenta ${Math.round(m[2]/1000)} s · ${m[1]}`);
console.log(`# pass ${ok}\n# fail ${mal}\n${Math.round((Date.now()-T)/1000)} s en ${N} partes`);process.exit(r.some(([c])=>c)?1:0);

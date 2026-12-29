// Todo el proyecto en un HTML: el juego, los documentos y el código. npm run todo
import{readFileSync as lee,writeFileSync as pon,readdirSync,existsSync}from'node:fs';import{execSync}from'node:child_process';
const R=new URL('../',import.meta.url).pathname,e=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(!existsSync(R+'dist/God-of-the-Existence.html'))execSync('node tools/construir.mjs',{cwd:R});
const lista=execSync('git ls-files -co --exclude-standard',{cwd:R}).toString().trim().split('\n').filter(f=>existsSync(R+f));
const orden=['README.md','docs/ESTADO.md','docs/RELEVO.md','docs/PEDIDOS.md','docs/PLAN-FASES.md','docs/HISTORIA.md','docs/BIBLIA.md','docs/ARTE.md','docs/NEGOCIO.md','docs/COMUNIDAD.md','docs/INVESTIGACION.md','docs/DERECHOS.md','docs/LLAVES.md','docs/PUBLICAR.md','docs/ACTUALIDAD.md','docs/PROPUESTAS.md','docs/PREGUNTAS.md','docs/AUDITORIA.md','docs/SKILLS.md','docs/BITACORA.md'];
const cod=lista.filter(f=>/\.(m?js|css|html|java|xml|gradle|pro|properties|sh|yml|json|webmanifest|svg|txt)$|^LICENSE$/.test(f)&&f!=='package-lock.json');
const en=s=>e(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*]+)\*/g,'$1<i>$2</i>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
function md(t){let o='',m='';const c=()=>{if(m)o+=`</${m}>`;m=''},ab=x=>{if(m!==x){c();o+=`<${x}>`;m=x}};
  for(const l of t.split('\n')){let r;
    if(/^\|/.test(l)){if(/^\|[-:| ]+\|$/.test(l))continue;const n=m!=='table';ab('table');const k=n?'th':'td';o+='<tr>'+l.slice(1,l.lastIndexOf('|')).split('|').map(x=>`<${k}>${en(x.trim())}</${k}>`).join('')+'</tr>'}
    else if(r=l.match(/^(#+) (.*)/)){c();o+=`<h${r[1].length+1}>${en(r[2])}</h${r[1].length+1}>`}
    else if(r=l.match(/^\s*- (.*)/)){ab('ul');o+=`<li>${en(r[1])}</li>`}
    else if(r=l.match(/^\s*(\d+)\. (.*)/)){ab('ol');o+=`<li value="${r[1]}">${en(r[2])}</li>`}
    else if(r=l.match(/^> ?(.*)/)){ab('blockquote');o+=`<p>${en(r[1])}</p>`}
    else if(l==='---'){c();o+='<hr>'}else if(!l.trim()){c()}else{c();o+=`<p>${en(l)}</p>`}}c();return o}
const id=f=>f.replace(/\W/g,'-'),doc=orden.filter(f=>existsSync(R+f)).map(f=>[f,lee(R+f,'utf8')]);
const nav=doc.map(([f,t])=>`<a href="#${id(f)}">${en(t.match(/^# (.*)/m)[1])}</a>`).join('');
const juego=Buffer.from(lee(R+'dist/God-of-the-Existence.html')).toString('base64');
pon(R+'dist/God-of-the-Existence-TODO.html',`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>God of the Existence · todo</title><style>
body{margin:0;font:1.05rem/1.6 system-ui,sans-serif;color:#17132a;background:#f3effe;overflow-wrap:anywhere}td,th{overflow-wrap:normal}header{background:#131028;color:#fff;padding:32px 20px}header h1{margin:0 0 14px;font-size:2.6rem;line-height:1}button{font:700 1.1rem system-ui;padding:14px 22px;border:0;background:#ffd44d;color:#17132a;cursor:pointer}
nav{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:2px 20px;padding:20px;max-width:1100px;margin:auto}nav a{padding:9px 0;color:#3b2f8f}main{max-width:820px;margin:auto;padding:0 20px 80px}section{border-top:4px solid #17132a;margin-top:44px;padding-top:8px}
table{border-collapse:collapse;display:block;overflow-x:auto;margin:14px 0}td,th{border:1px solid #b9b0dc;padding:7px 10px;text-align:left;vertical-align:top}blockquote{margin:14px 0;padding:4px 18px;background:#e4dcfa}code{background:#e4dcfa;padding:1px 4px;overflow-wrap:anywhere}
summary{padding:9px 0;cursor:pointer;font-family:ui-monospace,monospace}pre{background:#131028;color:#e9e4ff;padding:14px;overflow:auto;max-height:70vh;font-size:.8rem;white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body>
<header><h1>God of the Existence</h1><button id="j">Jugar</button></header><nav>${nav}<a href="#codigo">El código (${cod.length} archivos)</a></nav><main>
${doc.map(([f,t])=>`<section id="${id(f)}">${md(t)}</section>`).join('\n')}
<section id="codigo"><h2>El código</h2>${cod.map(f=>`<details><summary>${e(f)}</summary><pre>${e(lee(R+f,'utf8'))}</pre></details>`).join('\n')}</section></main>
<script>document.getElementById('j').onclick=()=>{const b=Uint8Array.from(atob("${juego}"),c=>c.charCodeAt(0));window.open(URL.createObjectURL(new Blob([b],{type:'text/html'})))}</script></body></html>`);
console.log('dist/God-of-the-Existence-TODO.html',doc.length,'documentos,',cod.length,'archivos de código');

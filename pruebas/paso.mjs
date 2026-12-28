// Una pasada corta en Chromium (celular y computador). Uso: node pruebas/paso.mjs [carpeta-de-capturas]
import{createRequire}from'node:module';const{chromium}=createRequire(import.meta.url)('playwright');
const dir=process.argv[2]||'';const b=await chromium.launch(),err=[];
const u='file://'+new URL('../dist/God-of-the-Existence.html',import.meta.url).pathname;
const abre=async(w,h,t)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:t,isMobile:t,locale:'es-CO'}),p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));await p.goto(u);await p.waitForSelector('.portada');await p.waitForTimeout(900);return p};
const foto=async(p,n)=>{if(dir)await p.screenshot({path:`${dir}/${n}.png`})};
const m=await abre(412,860,true);await foto(m,'1-portada');await m.click('[data-m=historia]');await m.waitForSelector('.vin');await foto(m,'2-vineta');await m.click('#k');await m.waitForTimeout(2600);await foto(m,'3-blanco');
await m.mouse.move(206,400);await m.mouse.down();for(let i=0;i<30;i++){await m.mouse.move(120+i*6,360+Math.sin(i/3)*70);await m.waitForTimeout(90)}await m.mouse.up();await m.waitForTimeout(500);await foto(m,'4-tierra');
const n=await m.evaluate(()=>({niv:__juego.U.niv,listo:__juego.U.listo,sub:__juego.U.mundos[0].m.act.subir}));console.log(n);
await m.waitForSelector('.vin #k',{timeout:4000}).catch(()=>{});await foto(m,'5-nivel');
await m.close();
const d=await abre(1280,760,false);await d.click('[data-m=libre]');await d.waitForTimeout(2500);
await d.evaluate(async()=>{const J=__juego,U=J.U,w=U.mundos[0];const M=(x,y)=>w.alt[y*256+x]>=w.mar;for(let i=0;i<32768;i++)w.veg[i]=150;let k=0;for(let y=40;y<90&&k<6;y+=6)for(let x=60;x<200&&k<6;x+=9)if(M(x,y)&&M(x+2,y)){J.elegir('siembra');k++;w._s=(w._s||[]).concat([[x,y]])}J.vel=0});
await d.keyboard.press('Escape');console.log(await d.evaluate(()=>{const J=__juego;const t=performance.now();J.C.avanzar(4000);return Math.round(performance.now()-t)}),'ms por 400 años sin gente');
await d.waitForTimeout(400);await foto(d,'6-libre');
console.log('errores:',err.slice(0,6));await b.close();process.exit(err.length?1:0);

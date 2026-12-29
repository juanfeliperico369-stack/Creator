// Música que se compone sola y efectos cortos. Nada grabado.
let A=null,mus,efe,voz=null,modo='silencio',prox=0,paso=0,altura=0;
export const S={musica:.5,efectos:.7};
const ESC={silencio:[0,3,7,10,14],cuna:[0,2,4,7,9,12],tambor:[0,3,5,7,10],engranaje:[0,2,3,7,8],orbita:[0,4,7,11,14,18],coro:[0,5,7,12,16]};
export function despertarSonido(){if(A){A.state==='suspended'&&A.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;A=new C();const c=A.createDynamicsCompressor();c.connect(A.destination);mus=A.createGain();efe=A.createGain();
  const d=A.createDelay(1.5),f=A.createGain(),l=A.createBiquadFilter();d.delayTime.value=.42;f.gain.value=.42;l.type='lowpass';l.frequency.value=1500;mus.connect(c);mus.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(c);efe.connect(c);volumen()}
export function volumen(){if(!A)return;mus.gain.setTargetAtTime(S.musica*.5,A.currentTime,.2);efe.gain.setTargetAtTime(S.efectos*.55,A.currentTime,.05)}
export const callar=v=>{if(A)v?A.suspend():A.resume()};
export function ambiente(m,alt){modo=m;altura=alt}
const hz=n=>220*Math.pow(2,n/12);
function nota(f,t,d,v,tipo='sine',sal=mus,ata=.02){const o=A.createOscillator(),g=A.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+ata);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(sal);o.start(t);o.stop(t+d+.05);return o}
function golpe(t,d,v,fr,sal=efe,q=1,tipo='bandpass'){const n=Math.ceil(A.sampleRate*d),b=A.createBuffer(1,n,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=A.createBufferSource();s.buffer=b;const f=A.createBiquadFilter();f.type=tipo;f.frequency.value=fr;f.Q.value=q;const g=A.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(sal);s.start(t)}
export function componer(){
  if(!A||A.state!=='running'||S.musica<=0)return;const T=A.currentTime;if(prox<T)prox=T+.05;const e=ESC[modo]||ESC.silencio,r=Math.random,vel={silencio:1.5,cuna:.62,tambor:.3,engranaje:.24,orbita:.75,coro:1.9}[modo]||1.5;
  while(prox<T+.7){const raiz=[0,0,-4,-4,3,3,-2,-2][(paso>>3)%8]-altura*5,n=e[r()*e.length|0]+raiz;
    if(modo==='silencio'||modo==='coro'){if(paso%2===0)for(const k of[0,2,4])nota(hz(e[k%e.length]+raiz-12),prox,modo==='coro'?5:4.2,.055,modo==='coro'?'triangle':'sine',mus,1.3);if(r()<.6)nota(hz(n+12),prox+r()*.5,2.2,.06)}
    if(modo==='cuna'){if(r()<.75)nota(hz(n+12),prox,1.5,.1,'triangle');if(paso%4===0)nota(hz(raiz-12),prox,2.4,.1)}
    if(modo==='tambor'){if([0,3,6,10,12].includes(paso%16))golpe(prox,.22,.8,95,mus,2);if(paso%4===2)golpe(prox,.06,.25,1900,mus,3);if(r()<.24)nota(hz(n),prox,.9,.09,'triangle')}
    if(modo==='engranaje'){if(paso%2===0)golpe(prox,.04,.3,paso%8?3200:1300,mus,8);nota(hz(e[paso*3%e.length]+raiz-(paso%4?0:12)),prox,.3,.05,'square');if(r()<.12)nota(hz(n+12),prox,1.1,.06,'triangle')}
    if(modo==='orbita'){nota(hz(e[paso%e.length]+raiz+(paso%3===0?12:0)),prox,2.6,.06);if(paso%8===0)nota(hz(raiz-24),prox,6,.12,'sine',mus,1.5)}
    prox+=vel;paso++}
}
let ult=0;
export function son(k){if(!A||A.state!=='running'||S.efectos<=0)return;const t=A.currentTime;if(t-ult<.05)return;ult=t;const n=(f,d,v,ti,x=0)=>nota(f,t+x,d,v,ti,efe,.006);
  switch(k){
    case'toque':n(520,.07,.18,'triangle');break;case'no':n(170,.16,.25,'square');break;case'abrir':n(390,.1,.15,'triangle');n(590,.12,.12,'triangle',.05);break;
    case'nivel':[0,4,7,12,16].forEach((s,i)=>n(hz(s+3),.9,.2,'triangle',i*.09));break;case'hito':[0,7,12].forEach((s,i)=>n(hz(s+10),.6,.16,'triangle',i*.07));break;
    case'subir':case'montana':case'polvo':golpe(t,.18,.5,240+Math.random()*90);break;case'bajar':golpe(t,.2,.5,140);break;
    case'lluvia':golpe(t,.25,.28,2600+Math.random()*900,efe,.7);break;case'bosque':case'fertil':case'siembra':n(620+Math.random()*320,.12,.13,'sine');break;
    case'rayo':golpe(t,.7,1.2,900,efe,.4,'lowpass');n(70,.6,.5,'sawtooth');break;
    case'volcan':case'terremoto':case'bum':{golpe(t,1.5,1.7,170,efe,.6,'lowpass');n(46,1.2,.7);break}case'meteoro':golpe(t+.95,1.8,2,200,efe,.5,'lowpass');{const o=nota(900,t,1,.12,'sine',efe,.1);o.frequency.exponentialRampToValueAtTime(110,t+1)}break;
    case'mar':case'marbaja':case'diluvio':golpe(t,1.4,.7,500,efe,.5);break;
    case'senal':case'luz':case'curar':case'mana':case'paz':case'inspirar':case'chispa':case'profeta':case'valor':case'gracias':[0,5,9,12].forEach((s,i)=>n(hz(s+12),.8,.1,'sine',i*.06));break;
    case'puente':case'muralla':case'santuario':case'estatua':case'faro':golpe(t,.14,.7,420);golpe(t+.1,.12,.5,620);if(k!=='muralla')n(hz(k==='faro'?19:14),.7,.1,'triangle',.18);break;
    case'peste':case'borron':case'extinguir':case'discordia':n(110,.7,.28,'sawtooth');n(116,.7,.24,'sawtooth');break;
    case'fuego':case'sol':case'calor':golpe(t,.3,.35,700);break;case'frio':n(1500,.2,.07);n(1900,.25,.05,'sine',.05);break;case'grieta':golpe(t,2.4,2,120,efe,.5,'lowpass');n(38,2,.8);break}}

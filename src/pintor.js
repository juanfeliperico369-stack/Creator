// El pintor: un solo acercamiento continuo, del cosmos a la casilla. La esfera se desenrolla y se vuelve mapa.
import{huella,lim}from'./azar.js';
import{AN,AL,NC,ix,cy,dx,TIPOS,B,O,CAPV,agua}from'./mundo.js';
import{donde}from'./persona.js';
import{atlas,letras,criaturaImg,genteImg,PALREI,colRei,DECO}from'./dibujos.js';
import{ESTILOS,AROS,CIELOS}from'./historia.js';
import{vivos,ATIENDE}from'./pueblos.js';

const VS=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`precision highp float;
uniform vec2 uC,uDim;uniform float uR,uM,uLon,uLat,uT,uMar,uNub,uBor,uAro,uVivo,uLente;uniform int uE;uniform vec3 uAtm;uniform vec2 uSol;
uniform sampler2D tC,tA,tD,tP,tG;
const float PI=3.14159265;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec4 tc(vec2 t){return texture2D(tC,(floor(t)+.5)/vec2(256.,128.));}
vec4 ta(vec2 t){return texture2D(tA,(floor(t)+.5)/vec2(256.,128.));}
vec4 deco(float k,vec2 q){return texture2D(tD,(vec2(mod(k,16.)*16.,floor(k/16.)*24.)+q)/vec2(256.,192.));}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec4 aro(vec2 p,float r){
  if(uAro<.5)return vec4(0.);vec2 q=vec2(p.x*.94+p.y*.34,(p.y*.94-p.x*.34)*3.2);float d=length(q);bool atras=q.y>0.&&r<1.;if(atras)return vec4(0.);
  if(uAro<1.5){float b=smoothstep(1.32,1.34,d)*smoothstep(1.86,1.84,d);float l=step(.18,fract(d*9.));return vec4(mix(vec3(.09,.07,.16),mix(vec3(1.,.83,.45),uAtm,.35),l),b);}
  if(uAro<2.5){for(int i=0;i<3;i++){float f=float(i),a=uT*(.3-f*.07)+f*2.2;vec2 m=vec2(cos(a),sin(a)*.34)*(1.42+f*.2);if(sin(a)>0.&&length(m)<1.1&&r<1.)continue;float e=length(p-m)/(.11-f*.022);if(e<1.)return vec4(e>.8?vec3(.09,.07,.16):mix(vec3(.93,.92,1.),vec3(.55,.52,.72),step(0.,dot((p-m),vec2(-.7,-.5))*8.+.1)),1.);}return vec4(0.);}
  if(uAro<3.5){float a=atan(p.y,p.x),k=.1+.09*abs(sin(a*6.+uT*.4));return r>1.05&&r<1.08+k?vec4(1.,.83,.3,1.):vec4(0.);}
  if(uAro<4.5){float b=smoothstep(.1,.08,abs(d-1.5+.1*sin(atan(q.y,q.x)*5.+uT)));return vec4(1.,.35,.45,b);}
  float o=abs(d-1.55);return o<.03?vec4(.35,.95,.9,1.):(o<.3&&fract(atan(q.y,q.x)*3.+uT*.2)<.08?vec4(.95,.95,1.,1.):vec4(0.));
}
void main(){
  vec2 p=(gl_FragCoord.xy-uC)/uR;float r=length(p);float ptx=uR*2.*PI/256.;
  vec4 ar=uM<.01?aro(p,r):vec4(0.);
  if(uM<1.&&r>1.){float g=(r-1.)*uR;vec4 s=vec4(0.);if(g<max(1.5,uR*.03))s=vec4(.07,.055,.13,1.);else{float a=(1.-smoothstep(1.,1.16,r))*.75;float d=length(fract(gl_FragCoord.xy/5.)-.5);s=vec4(uAtm,step(d,a*.72-.05));}
    if(ar.a>0.)s=mix(s,vec4(ar.rgb,1.),ar.a);if(uE==4&&g>=uR*.03)s=vec4(uAtm*1.2,(1.-smoothstep(1.,1.12,r))*.8);if(s.a<.01)discard;gl_FragColor=vec4(s.rgb*s.a,s.a);return;}
  vec3 n=vec3(p,sqrt(max(0.,1.-min(1.,r*r))));float cl=cos(uLat),sl=sin(uLat);
  vec3 q=vec3(n.x,n.y*cl+n.z*sl,n.z*cl-n.y*sl);
  vec2 ll=uM<1.?mix(vec2(uLon+atan(q.x,q.z),asin(clamp(q.y,-1.,1.))),vec2(uLon+p.x,uLat+p.y),uM):vec2(uLon+p.x,uLat+p.y);
  if(abs(ll.y)>PI*.5){float d=length(fract(gl_FragCoord.xy/7.)-.5);vec3 k=mix(vec3(.07,.055,.13),uAtm*.35,step(d,.2));gl_FragColor=vec4(k,1.);return;}
  vec2 t=vec2(fract(ll.x/(2.*PI))*256.,(.5-ll.y/PI)*128.);
  bool org=uE!=1&&uE!=6;
  vec2 w=org?vec2(sin(t.y*2.1+t.x*.7)+sin(t.x*3.3),sin(t.x*1.9-t.y*.8)+sin(t.y*3.7))*.2:vec2(0.);
  vec2 tt=vec2(t.x+w.x,clamp(t.y+w.y,0.,127.99));
  vec4 c=tc(tt),a=ta(tt);float h=c.a,bio=floor(a.a*255.+.5);
  vec3 ink=vec3(.09,.07,.16);
  bool agu=h<uMar;
  if(org){vec2 b=t+w*.6-.5,f=fract(b);f=f*f*(3.-2.*f);float h0=tc(b).a,h1=tc(b+vec2(1,0)).a,h2=tc(b+vec2(0,1)).a,h3_=tc(b+vec2(1,1)).a;h=mix(mix(h0,h1,f.x),mix(h2,h3_,f.x),f.y);}
  float dm=(h-uMar)*255.;bool ag2=org?dm<0.:agu;
  vec3 col=c.rgb;
  vec3 som=mix(vec3(.36,.72,.86),uAtm,.25),are=vec3(.95,.86,.62);
  if(ag2&&!agu)col=som;if(!ag2&&agu)col=mix(are,col,step(11.,bio)*step(bio,11.));
  float det=smoothstep(3.5,8.,ptx);
  // orilla
  float lin=0.;
  if(org){float e=abs(dm)/max(.6,20./ptx);float gr=ptx>7.?1.:.7;lin=(1.-smoothstep(gr*.55,gr*.95,e*ptx/9.))*step(.001,uMar);if(uE==2)lin*=.8;if(uE==5)lin=0.;
    if(ag2&&dm>-14.&&ptx>5.){float o=fract(dm*.16+uT*.12);if(o<.12)col=mix(col,vec3(1.),.45*det);}}
  else if(ptx>3.){vec2 f=fract(t);float e=1.3/ptx;if(agu!=(tc(t+vec2(1,0)).a<uMar)&&f.x>1.-e)lin=1.;if(agu!=(tc(t+vec2(0,1)).a<uMar)&&f.y>1.-e)lin=1.;}
  // grano del suelo
  if(ptx>5.){vec2 sp=floor(t*8.);float k=hs(sp);col*=1.+(k-.5)*(ag2?.05:.11)*det;}
  // fronteras de los reinos
  float g=floor(a.g*255.+.5);if(uBor>.0){vec3 pk=texture2D(tP,vec2((g+.5)/64.,.5)).rgb;
    if(g>0.){col=mix(col,pk,(uLente>.5?.62:.13)*uBor);float e=max(.1,1.6/ptx);vec2 f=fract(tt);float o=0.;
      if(f.x<e&&abs(ta(tt-vec2(1,0)).g*255.-g)>.5)o=1.;if(f.x>1.-e&&abs(ta(tt+vec2(1,0)).g*255.-g)>.5)o=1.;if(f.y<e&&abs(ta(tt-vec2(0,1)).g*255.-g)>.5)o=1.;if(f.y>1.-e&&abs(ta(tt+vec2(0,1)).g*255.-g)>.5)o=1.;
      col=mix(col,mix(pk,ink,.15),o*.9*uBor);}}
  col=mix(col,ink,lin*(uE==1?.75:.92));
  // ríos: hilos de agua que unen casillas vecinas
  if(ptx>1.2&&uE!=6){vec4 mr=ta(t);if(abs(mr.r*255.-1.)<.4){vec2 f=fract(t)-.5+w*.55;float d=length(f)-.02,nv=0.;
    for(int i=0;i<4;i++){vec2 o=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec4 v=ta(t+o);if(abs(v.r*255.-1.)<.4||v.a*255.<2.5){float s=clamp(dot(f,o),0.,.8);d=min(d,length(f-o*s));nv+=1.;}}
    float an=nv>2.5?9.:.2+.04*sin(t.x*5.+t.y*4.);if(d<an)col=d>an-max(.05,1.2/ptx)?ink:mix(som,vec3(1.),step(.86,fract((t.x+t.y)*1.5-uT*.5))*(nv>2.5?.0:.5));}}
  // dibujo de la casilla
  float luz=a.b;
  if(det>.01&&uE!=6){float mn=uE==5?23.5:1.5;vec2 f=fract(t);vec4 me=ta(t);float k=floor(me.r*255.+.5);
    if(k>mn){float yy=8.+f.y*16.;if(k>20.5&&k<22.5)yy=clamp(yy+floor(sin(uT*1.6+floor(t.x)+floor(t.y)*2.)*1.5),8.,23.9);vec4 d=deco(k,vec2(f.x*16.,yy));float al=k>20.5&&k<21.5?.4:1.;col=mix(col,d.rgb,step(.5,d.a)*det*al);}
    if(f.y>.5&&t.y<127.){float k2=floor(ta(t+vec2(0,1)).r*255.+.5);if(k2>mn){vec4 d=deco(k2,vec2(f.x*16.,(f.y-.5)*16.));col=mix(col,d.rgb,step(.5,d.a)*det);}}}
  // luz de la esfera
  float sh=1.;if(uM<1.){vec3 L=normalize(vec3(uSol,mix(1.05,.6,smoothstep(120.,320.,uR))));float df=dot(n,L);float nz=n3(q*3.2+vec3(uT*.02,0.,uLon))*.6+n3(q*7.+vec3(0.,uT*.03,uLon))*.4;
    vec3 nq=vec3(sin(ll.x)*cos(ll.y),sin(ll.y),cos(ll.x)*cos(ll.y));float cu=n3(nq*2.6+vec3(uT*.03,0.,0.))*.62+n3(nq*6.3+vec3(0.,uT*.02,3.))*.38;float na=uNub*(1.-uM);
    if(uE!=3){float ch=1.-smoothstep(120.,320.,uR);col=mix(col*(1.+.25*ch),uAtm,ag2?.34*ch:0.);}if(uE<3&&na>.02){float th=.62;if(cu>th)col=mix(col,vec3(1.),na*.92);else if(cu>th-.018)col=mix(col,ink,na*.55);}
    float d=length(fract(mat2(.707,.707,-.707,.707)*gl_FragCoord.xy/max(3.,min(6.,uR*.035)))-.5);float osc=smoothstep(.42,-.12,df);
    if(uE!=4&&uE!=6)sh=mix(1.,.3,(1.-uM)*step(d,osc*.82));else sh=mix(1.,.35+.65*smoothstep(-.1,.35,df),1.-uM);
    if(luz>.02&&df<.12)col=mix(col,vec3(1.,.86,.4),(1.-uM)*min(1.,luz*2.2)),sh=max(sh,.95);
  }
  float l=lum(col);
  if(uE==2){vec3 pa=vec3(.93,.83,.63);float ra=ag2&&dm>-24.?step(.62,fract(t.y*(ptx>6.?2.:1.)))*.16*(1.+dm/24.):0.;float mm=ag2?.96:mix(.62,1.05,smoothstep(.15,.8,l));vec3 ti=mix(pa,col,.2);col=ti*mm-ra;col=mix(col,vec3(.34,.2,.12),lin);col*=.94+.1*hs(floor(gl_FragCoord.xy*.5));}
  else if(uE==3){float li=l*(ag2?1.1:.95)*sh;sh=1.;float fr=pow(2.,floor(log2(ptx/4.5)));float s=abs(fract((t.y+sin(t.x*.6)*.25+t.x*(ag2?0.:.35))*fr)-.5)*2.;float v=step(s,li*1.15);col=mix(ink,vec3(.95,.95,.92),v);if(lin>.5)col=ink;}
  else if(uE==4){float cn=abs(fract(h*(ag2?18.:26.))-.5);float w2=.07+.35/max(ptx,1.);float v=1.-smoothstep(w2*.4,w2,cn);vec3 lz=ag2?vec3(.1,.42,.95):mix(vec3(.1,1.,.75),vec3(1.,.25,.7),clamp(dm/90.,0.,1.));vec3 b=vec3(.02,.015,.07)+col*.13;col=b+lz*v*.85+lz*lin*.8;if(det>.01){float k=floor(ta(t).r*255.+.5);if(k>23.5&&k<46.5)col+=l*vec3(1.,.8,.3)*.8;}if(g>0.)col+=texture2D(tP,vec2((g+.5)/64.,.5)).rgb*.16;}
  else if(uE==5){float bd=floor(dm/9.);vec2 b=t+w*.6-.5-vec2(.3,.42);vec2 f=fract(b);float hh=mix(mix(tc(b).a,tc(b+vec2(1,0)).a,f.x),mix(tc(b+vec2(0,1)).a,tc(b+vec2(1,1)).a,f.x),f.y);
    float b2=floor((hh-uMar)*255./9.);float k=floor(ta(t).r*255.+.5);if(!(det>.01&&k>23.5&&k<46.5)){col=mix(vec3(lum(col)),col,1.25)*(ag2?1.+max(bd,-9.)*.035:.9+min(bd,9.)*.035);if(b2>bd)col*=.72;}}
  else if(uE==6){float k=max(1.,ceil(9./ptx));vec2 ce=floor(t/k)*k;vec2 f=fract(t/k);vec4 cc=tc(ce),aa=ta(ce);float gl=floor(aa.a*255.+.5),dk=floor(aa.r*255.+.5);if(dk>23.5&&dk<46.5)gl=dk>30.5&&dk<31.5?20.:19.;if(dk>52.5&&dk<53.5)gl=22.;float gg=floor(aa.g*255.+.5);vec3 co=cc.rgb;co=co*1.05/max(.3,max(co.r,max(co.g,co.b)));if(gl>18.5&&gg>0.)co=mix(texture2D(tP,vec2((gg+.5)/64.,.5)).rgb,vec3(1.),.35);float m=texture2D(tG,vec2((gl*32.+f.x*32.)/1024.,f.y)).a;col=mix(vec3(.035,.03,.07)+cc.rgb*.1,co,m);if(gg>0.&&gl<18.5)col+=texture2D(tP,vec2((gg+.5)/64.,.5)).rgb*.18;}
  col*=mix(vec3(.42,.36,.72),vec3(1.),sh);
  if(ar.a>0.)col=mix(col,ar.rgb,ar.a);
  if(uVivo<1.){float gr=n3(q*4.);col=mix(vec3(1.,.55,.2),col,step(gr*.9,uVivo));if(uVivo<.2&&gr>.4)discard;}
  gl_FragColor=vec4(col,1.);
}`;
const FF=`precision highp float;uniform vec2 uDim,uS;uniform float uT,uEsc,uPx;uniform int uK;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 g=gl_FragCoord.xy;vec2 p=(g-uDim*.5)/uPx;vec2 pq=p+uS*.0;
  vec3 a=vec3(.075,.06,.16),b=vec3(.16,.11,.33),e=vec3(1.);float f=n2(p*.006+3.)*.6+n2(p*.015+9.)*.4;
  if(uK==1){a=vec3(.03,.09,.17);b=vec3(.05,.42,.42);}if(uK==2){a=vec3(.16,.04,.1);b=vec3(.62,.18,.16);}if(uK==3){a=vec3(.17,.2,.31);b=vec3(.42,.47,.62);}if(uK==4){a=vec3(.9,.89,.95);b=vec3(.8,.79,.9);e=vec3(.12,.1,.2);}if(uK==5){a=vec3(0.);b=vec3(0.);}
  float d=length(fract(mat2(.8,.6,-.6,.8)*p/6.)-.5);vec3 c=mix(a,b,step(d,smoothstep(.42,.85,f)*.62));
  for(int i=0;i<2;i++){float z=34.+float(i)*46.;vec2 q=(p+uS*(.05+.06*float(i)))/z;vec2 k=floor(q);float r=hs(k+float(i)*7.);if(r>.62){vec2 o=(fract(q)-.5-(vec2(hs(k+3.),hs(k+5.))-.5)*.6)*z;float s=(.7+r*1.5)*(.75+.25*sin(uT*(1.+r)+r*40.));float st=abs(o.x)*abs(o.y);if((st<s*.35&&abs(o.x)+abs(o.y)<s*4.2)||length(o)<s*.9)c=e;}}
  vec2 s=(g-uDim*.5)/uPx-uS;float R=uEsc*.62,l=length(s),an=atan(s.y,s.x);
  if(uK!=9&&R>1.){float ra=R*(1.42+.2*sin(an*12.+uT*.5)+.1*sin(an*7.-uT*.3));vec3 so=vec3(1.,.83,.3);if(l<ra+max(2.,R*.05))c=vec3(.09,.07,.16);if(l<ra){float dd=length(fract(s/5.)-.5);c=mix(vec3(1.,.45,.25),so,step(dd,1.1-(l-R)/(ra-R+.01)));}if(l<R+max(1.5,R*.04))c=vec3(.09,.07,.16);if(l<R)c=so;if(l<R*.8&&s.x<s.y)c=vec3(1.,.95,.72);}
  gl_FragColor=vec4(c,1.);}`;

const hx=s=>[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4),16)];
// color del suelo vivo y del suelo pelado por bioma
const VIVO=['1d3a78','2a5fa8','4aa3cf','f0dba0','8ccb5e','4fa05a','2f8a55','cfc05a','e8c987','4d9480','a9b79a','e6f2fb','9a90ab','eef3ff','5f9468','ff6a2b','7a6f7c','9adfe6','a59db3'].map(hx);
const SECO=['1b346d','28589c','4597c4','ecd5a0','c9ad76','a98f66','a3835a','d0ab6a','e8c987','a89f98','b7b3b6','e6f2fb','8d849e','eef3ff','8b8064','d9481e','6b606c','86c9d4','a59db3'].map(hx);
function girar(c,g){if(!g)return c;const[r,gg,b]=c.map(v=>v/255),M=Math.max(r,gg,b),m=Math.min(r,gg,b),d=M-m,l=(M+m)/2;let h=0;if(d){h=M===r?(gg-b)/d%6:M===gg?(b-r)/d+2:(r-gg)/d+4}const s=d?d/(1-Math.abs(2*l-1)):0;h=(h*60+g+720)%360;const C=(1-Math.abs(2*l-1))*s,X=C*(1-Math.abs(h/60%2-1)),o=l-C/2,k=h/60|0;return[[C,X,0],[X,C,0],[0,C,X],[0,X,C],[X,0,C],[C,0,X]][k].map(v=>Math.round((v+o)*255))}
const pal=new Map();
const paleta=t=>{let p=pal.get(t);if(!p){const g=TIPOS[t].tono,f=(l,q)=>l.map((c,i)=>i===11||i===13||i===15||i===3?c:girar(c,i<3?g*.22*q:g*q));p={v:f(VIVO,1),s:f(SECO,.7)};pal.set(t,p)}return p};
function dibujoDe(w,i,x,y){
  if(w.fue[i])return DECO.FUEGO;if(w.tin[i]>90)return DECO.TINTA;const o=w.ob[i];if(o&&!(o===O.RIO&&w.alt[i]<w.mar))return o;
  const b=w.bio[i],v=w.veg[i],h=huella(x,y);
  switch(b){case B.ABISMO:case B.MAR:return h<.09?DECO.OLA:0;case B.ORILLA:return v>90&&h>.86?DECO.CORAL:h<.08?DECO.OLA:0;case B.PLAYA:return v>30&&h<.14?DECO.PALMA:0;
    case B.PRADERA:return v<50?0:v>140&&h<.13?DECO.ARBOL2:h<.2&&v>110?DECO.FLOR:h<.7?DECO.PASTO:DECO.PASTO2;
    case B.BOSQUE:return v>150?(h<.38?DECO.ARBOL:h<.62?DECO.ARBOL2:h<.8?DECO.PASTO:0):v>70?(h<.3?DECO.ARBOL:DECO.PASTO):0;
    case B.SELVA:return v>140?(h<.46?DECO.SELVA:h<.64?DECO.PALMA:h<.8?DECO.PASTO:0):v>60?(h<.35?DECO.PALMA:DECO.PASTO):0;
    case B.SABANA:return v<40?0:h<.12?DECO.ACACIA:h<.5?DECO.PASTO2:0;case B.DESIERTO:return v>12&&h<.07?DECO.CACTUS:h>.95?DECO.ROCA:0;
    case B.TAIGA:return v>90?(h<.7?(w.tem+w.cal<9?DECO.PINO2:DECO.PINO):0):0;case B.TUNDRA:return h<.08?DECO.ROCA:v>40&&h>.9?DECO.PINO2:0;
    case B.HIELO:return w.alt[i]<w.mar&&h<.1?DECO.TEMPANO:0;case B.MONTE:return h<.3?DECO.MONTE:h<.5?DECO.MONTE2:0;case B.CUMBRE:return h<.62?DECO.CUMBRE:0;
    case B.PANTANO:return v>60&&h<.5?DECO.JUNCO:0;case B.CENIZA:return h<.1?DECO.GRIETA:0;case B.CRISTAL:return h<.16?O.CRISTAL:0;case B.YERMO:return h<.05?DECO.ROCA:h>.95?DECO.GRIETA:0}return 0}

export class Pintor{
  constructor(cg,c2){this.cg=cg;this.c2=c2;this.x=c2.getContext('2d');this.cam={x:0,y:0,e:30,lon:0,lat:.25};this.est='tinta';this.cielo='noche';this.cal=1.5;this.lente=0;this.quieto=false;this.t=0;this.fx=[];this.tex=new Map();this.nubes=1;
    const g=this.g=cg.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)throw Error('webgl');
    cg.addEventListener('webglcontextlost',e=>{e.preventDefault();this.perdido=1});cg.addEventListener('webglcontextrestored',()=>{this.perdido=0;this.tex.clear();this.armar()});this.armar()}
  armar(){const g=this.g,mk=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);p.u=n=>p[n]??(p[n]=g.getUniformLocation(p,n));return p};
    this.P=mk(VS,FS);this.F=mk(VS,FF);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    g.pixelStorei(g.UNPACK_ALIGNMENT,1);const ti=(u,s,f)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,s);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f]])g.texParameteri(g.TEXTURE_2D,k,v)};
    ti(2,this.atl||(this.atl=atlas()),g.NEAREST);ti(4,letras(),g.LINEAR);const p=document.createElement('canvas');p.width=64;p.height=1;const x=p.getContext('2d'),d=x.createImageData(64,1);PALREI.forEach((c,i)=>d.data.set([...c,255],i*4));x.putImageData(d,0,0);ti(3,p,g.NEAREST)}
  medir(w,h){const d=Math.min(window.devicePixelRatio||1,this.cal);this.w=w;this.h=h;this.d=d;const W=Math.round(w*d),H=Math.round(h*d);for(const c of[this.cg,this.c2])if(c.width!==W||c.height!==H){c.width=W;c.height=H}}
  // cada mundo tiene dos texturas que se repintan por pedazos
  textura(w){let t=this.tex.get(w.id);if(t)return t;const g=this.g,mk=u=>{const o=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,o);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,AN,AL,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);return o};
    t={c:mk(0),a:mk(1),k:0};this.tex.set(w.id,t);for(let k=0;k<8;k++)this.repintar(w,t);return t}
  repintar(w,t=this.textura(w)){const H=16,y0=t.k*H;t.k=(t.k+1)%8;const c=this.bc||(this.bc=new Uint8Array(AN*H*4)),a=this.ba||(this.ba=new Uint8Array(AN*H*4)),P=paleta(w.tipo),L=this.lente,ml=1/255;
    for(let y=y0;y<y0+H;y++)for(let x=0;x<AN;x++){const i=y*AN+x,q=((y-y0)*AN+x)*4,b=w.bio[i],v=Math.min(1,w.veg[i]/Math.max(60,CAPV[b])),A=P.v[b],S=P.s[b],mar=w.alt[i]<w.mar;
      let s=mar?1-Math.min(.22,(w.mar-w.alt[i])*.0022):lim(1+(w.alt[i]-w.alt[ix(x-1,cy(y-1))])*.016,.72,1.22);if(w.tin[i])s*=1-Math.min(.92,w.tin[i]/190);
      let R=(S[0]+(A[0]-S[0])*v)*s,G=(S[1]+(A[1]-S[1])*v)*s,Z=(S[2]+(A[2]-S[2])*v)*s;
      if(L===2){const T=lim((w.tem+w.cal+45*Math.cos((.5-(y+.5)/AL)*Math.PI)-32-Math.max(0,w.alt[i]-w.mar)*.2+w.dt[i]+25)/65,0,1);R=255*Math.min(1,T*1.9);G=255*(1-Math.abs(T-.5)*1.7);Z=255*Math.min(1,(1-T)*1.7)}
      else if(L===3){const h=lim((w.hu[i]+w.hum)/255,0,1);R=230-200*h;G=205-70*h;Z=140+115*h}
      c[q]=lim(R,0,255);c[q+1]=lim(G,0,255);c[q+2]=lim(Z,0,255);c[q+3]=w.alt[i];
      const o=w.ob[i];a[q]=dibujoDe(w,i,x,y);a[q+1]=w.due[i];a[q+2]=o>=26&&o<=46?(o>=33?255:120):w.fue[i]?255:0;a[q+3]=w.tin[i]>90?0:b}
    const g=this.g;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t.c);g.texSubImage2D(g.TEXTURE_2D,0,0,y0,AN,H,g.RGBA,g.UNSIGNED_BYTE,c);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t.a);g.texSubImage2D(g.TEXTURE_2D,0,0,y0,AN,H,g.RGBA,g.UNSIGNED_BYTE,a)}
  soltar(id){const t=this.tex.get(id);if(t){this.g.deleteTexture(t.c);this.g.deleteTexture(t.a);this.tex.delete(id)}}
  // ── cámara ──
  minE(){return Math.min(this.w,this.h)/2/8.2}
  maxE(){return 46*AN/6.28318}
  radio(){return this.cam.e}
  medio(){return Math.hypot(this.w,this.h)/2}
  aplanado(){return lim((this.cam.e/this.medio()-1.04)/.5,0,1)}
  fijado(){return lim((this.cam.e-Math.min(this.w,this.h)*.24)/(Math.min(this.w,this.h)*.16),0,1)}
  casilla(){return this.cam.e*6.28318/AN}
  aPantalla(x,y){const c=this.cam;let d=x/AN*6.28318-c.lon;d-=Math.round(d/6.28318)*6.28318;const la=(.5-y/AL)*Math.PI;return[this.w/2+d*c.e,this.h/2-(la-c.lat)*c.e]}
  // de la pantalla a la casilla del mundo enfocado (o null si es el cielo)
  aMundo(px,py){const c=this.cam,m=this.aplanado(),p=[(px-this.w/2)/c.e,-(py-this.h/2)/c.e],r=Math.hypot(...p);let lo=c.lon+p[0],la=c.lat+p[1];
    if(m<1){if(r>1)return null;const z=Math.sqrt(1-r*r),C=Math.cos(c.lat),S=Math.sin(c.lat),y=p[1]*C+z*S,Z=z*C-p[1]*S;lo=lo*m+(c.lon+Math.atan2(p[0],Z))*(1-m);la=la*m+Math.asin(lim(y,-1,1))*(1-m)}
    if(Math.abs(la)>Math.PI/2)return null;return[((lo/6.28318*AN)%AN+AN)%AN,(.5-la/Math.PI)*AL]}
  pintar(U,dt,cursor){
    const g=this.g,c=this.cam,D=this.d;if(this.perdido)return;this.t+=this.quieto?dt*.15:dt;const T=this.t,f=this.fijado(),m=this.aplanado(),foco=U.mundos[U.foco];
    if(foco&&f>0){const k=1-Math.pow(1-f,dt*14);c.x+=(foco.pos[0]-c.x)*k;c.y+=(foco.pos[1]-c.y)*k}
    if(foco&&m<.02&&!this.agarrado)c.lon+=dt*.05*(this.quieto?.2:1);
    c.lat=lim(c.lat,-1.45,1.45);
    if(foco)this.repintar(foco);if(m<1&&U.mundos.length>1){this.r=((this.r||0)+1)%U.mundos.length;const o=U.mundos[this.r];if(o!==foco)this.repintar(o)}
    g.viewport(0,0,this.cg.width,this.cg.height);
    if(m<1){g.disable(g.BLEND);g.useProgram(this.F);const u=this.F.u;g.uniform2f(u('uDim'),this.cg.width,this.cg.height);g.uniform1f(u('uPx'),D);g.uniform2f(u('uS'),-c.x*c.e,-c.y*c.e);g.uniform1f(u('uT'),T);g.uniform1f(u('uEsc'),c.e*(foco?1-f*.0:1));g.uniform1i(u('uK'),CIELOS.indexOf(this.cielo));g.drawArrays(g.TRIANGLES,0,3)}
    g.useProgram(this.P);const u=this.P.u;g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);for(const[n,v]of[['tC',0],['tA',1],['tD',2],['tP',3],['tG',4]])g.uniform1i(u(n),v);
    g.uniform1f(u('uT'),T);g.uniform1i(u('uE'),ESTILOS.indexOf(this.est));g.uniform1f(u('uLente'),this.lente===1?1:0);
    g.enable(g.SCISSOR_TEST);
    for(const w of U.mundos){const es=w===foco;if(!es&&m>=1)continue;let[X,Y]=es&&f>=1?[0,0]:[(w.pos[0]-c.x)*c.e,(w.pos[1]-c.y)*c.e];const a=w.roto?w.roto/40:0;let R=c.e*(1+(w.pal||0)*.06);
      if(!es&&(Math.abs(X)>this.w/2+R*2||Math.abs(Y)>this.h/2+R*2))continue;
      const cx=(this.w/2+X)*D,cyy=(this.h/2+Y)*D,e=(w.aro&&w.aro!=='nada'&&m<.01?2.1:1.2)*R*D;if(es&&m>0)g.scissor(0,0,this.cg.width,this.cg.height);else g.scissor(Math.floor(cx-e),Math.floor(cyy-e),Math.ceil(e*2),Math.ceil(e*2));
      const t=this.textura(w),A=TIPOS[w.tipo].atm;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t.c);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t.a);
      g.uniform2f(u('uC'),cx,cyy);g.uniform1f(u('uR'),R*D);g.uniform1f(u('uM'),es?m:0);g.uniform1f(u('uLon'),es?c.lon%6.28318:(T*.05+w.id*1.7)%6.28318);g.uniform1f(u('uLat'),es?c.lat:.25);g.uniform1f(u('uMar'),w.mar/255);
      g.uniform1f(u('uNub'),w.tipo==='roca'?0:this.nubes*(w.tipo==='blanco'&&!(w.m.verde>0)?.75:1));g.uniform1f(u('uBor'),this.lente>1?0:1);g.uniform1f(u('uAro'),AROS.indexOf(w.aro||'nada'));g.uniform1f(u('uVivo'),1-a);g.uniform3f(u('uAtm'),...A);
      const s=es?[lim(-w.pos[0]*.5-.45,-.8,.6),lim(-w.pos[1]*.3+.45,-.4,.7)]:[-w.pos[0]*.3-.2,-w.pos[1]*.3+.2];g.uniform2f(u('uSol'),s[0],s[1]);g.drawArrays(g.TRIANGLES,0,3)}
    g.disable(g.SCISSOR_TEST);
    const x=this.x;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,this.w,this.h);x.imageSmoothingEnabled=false;
    if(foco&&m>=1)this.vida(U,foco,dt,cursor);else{foco&&(foco.fx=null);this.rotulos(U,f);if(cursor&&foco&&f>=.6)this.cursor(cursor)}
    if(U.fx?.length){U.fx=U.fx.filter(q=>(q.t+=dt*.35)<1);if(m<1)for(const q of U.fx){const a=U.mundos.find(w=>w.id===q.de),b=U.mundos.find(w=>w.id===q.a);if(!a||!b)continue;const X=a.pos[0]+(b.pos[0]-a.pos[0])*q.t,Y=a.pos[1]+(b.pos[1]-a.pos[1])*q.t+Math.sin(q.t*3.14)*.5,px=this.w/2+(X-c.x)*c.e,py=this.h/2+(-(Y-c.y))*c.e;x.fillStyle='#17132a';x.beginPath();x.arc(px,py,5,0,7);x.fill();x.fillStyle='#ffd44d';x.beginPath();x.arc(px,py,3,0,7);x.fill()}}
    x.setTransform(1,0,0,1,0,0);
  }
  rotulos(U,f){if(f>.3||this.sinRotulos)return;const x=this.x,c=this.cam;x.textAlign='center';x.globalAlpha=1-f/.3;for(const w of U.mundos){const X=this.w/2+(w.pos[0]-c.x)*c.e,Y=this.h/2-(w.pos[1]-c.y)*c.e+c.e*1.12+15;if(X<-60||X>this.w+60||Y<0||Y>this.h+20)continue;this.letrero(w.n,X,Y,14,w===U.mundos[U.foco]?'#ffd44d':'#fff')}x.globalAlpha=1}
  letrero(t,X,Y,s,col='#fff'){const x=this.x;x.font=`900 ${s}px Londrina,Andika,system-ui,sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=Math.max(3,s*.3);x.strokeStyle='#17132a';x.strokeText(t,X,Y);x.fillStyle=col;x.fillText(t,X,Y)}
  vida(U,w,dt,cursor){
    const x=this.x,s=this.casilla(),T=this.t,fase=(w.tick%5+(this.frac||0))/5,W=this.w,H=this.h,ve=(X,Y,m=40)=>X>-m&&X<W+m&&Y>-m&&Y<H+m,texto=this.est==='texto';
    if(s>4.5&&!texto){const z=Math.max(9,s*1.15);
      for(let q=0;q<w.cri.length;q++){const c=w.cri[q];if(c.x0)continue;const e=w.esp[c.s],ph=((w.tick-q)%5+5)%5,k=lim((ph+(this.frac||0))/4,0,1),dX=dx(c.px,c.x);const[X,Y]=this.aPantalla(c.px+dX*k+.5,c.py+(c.y-c.py)*k+.5);if(!ve(X,Y))continue;
        const t=z*(.62+c.g[0]*.95),im=criaturaImg(e,((T*3+q)|0)&1),br=e.f===3||e.f===9?Math.sin(T*3+q)*s*.12-s*.35:0;x.save();x.translate(X,Y+br);if(c.v)x.scale(-1,1);x.drawImage(im,-t/2,-t*.7,t,t);x.restore()}
      // vecinos paseando: no gastan simulación
      if(s>9)for(const v of w.vil){const[X,Y]=this.aPantalla(v.x+.5,v.y+.5);if(!ve(X,Y,s*6))continue;const r=w.rei[v.r],e=w.esp[v.esp],n=Math.min(9,2+Math.log2(1+v.p)|0),col=colRei(r.c);for(let k=0;k<n;k++){const a=huella(v.id*7+k,k*13),b=huella(k,v.id),q=T*(.16+a*.2)+b*50,R=(1.1+a*(v.rad||2)*.7)*s,PX=X+Math.cos(q+Math.sin(q*.7)*2)*R,PY=Y+Math.sin(q*1.3+a*6)*R*.8,g=s*.62;x.drawImage(genteImg(e,col,r.ep,(T*4+k|0)&1,0),PX-g/2,PY-g,g,g*1.16)}}
    }
    for(const n of w.nav){const[X,Y]=this.aPantalla(n.x+.5,n.y+.5);if(!ve(X,Y))continue;const g=Math.max(7,s*.8);x.fillStyle='#17132a';x.fillRect(X-g*.55,Y-g*.12,g*1.1,g*.36);x.fillStyle='#8a5a3a';x.fillRect(X-g*.45,Y-g*.05,g*.9,g*.2);x.fillStyle='#17132a';x.beginPath();x.moveTo(X-g*.1,Y-g*.95);x.lineTo(X+g*.55,Y-g*.12);x.lineTo(X-g*.1,Y-g*.12);x.fill();x.fillStyle=colRei(w.rei[n.r].c);x.beginPath();x.moveTo(X-g*.02,Y-g*.75);x.lineTo(X+g*.38,Y-g*.2);x.lineTo(X-g*.02,Y-g*.2);x.fill()}
    for(const e of w.eje){const[X,Y]=this.aPantalla(e.x+.5,e.y+.5);if(!ve(X,Y))continue;const r=w.rei[e.r],q=w.esp[r.esp],n=Math.min(6,2+Math.log10(1+e.f)*1.6|0),g=Math.max(8,s*.7);for(let k=0;k<n;k++)x.drawImage(genteImg(q,colRei(r.c),r.ep,(T*5+k|0)&1,1),X+(k%3-1)*g*.55-g/2,Y+(k/3|0)*g*.4-g,g,g*1.16);x.fillStyle='#17132a';x.fillRect(X-1,Y-g*2.1,2,g*1.2);x.fillStyle=colRei(r.c);x.fillRect(X+1,Y-g*2.1,g*.7,g*.45)}
    if(U.sigo&&!U.sigo.fin&&U.sigo.w===w.id&&s>4&&this.nombres!==false){const q=donde(U.sigo,w,this.quieto?0:T);if(q){const[X,Y]=this.aPantalla(q[0],q[1]);if(ve(X,Y,s*3)){const r=w.rei[U.sigo.r],g=Math.max(20,s*.95);x.fillStyle='#ffd44d';x.strokeStyle='#17132a';x.lineWidth=2.5;x.beginPath();x.ellipse(X,Y,g*.5,g*.2,0,0,7);x.fill();x.stroke();x.drawImage(genteImg(w.esp[U.sigo.esp],colRei(r.c),r.ep,(T*4|0)&1,0),X-g/2,Y-g*1.08,g,g*1.16);this.letrero(U.sigo.n.split(' ')[0],X,Y-g*1.16,14,'#ffd44d')}}}
    // nombres y plegarias
    if(s>5&&this.nombres!==false){const o=[];for(const v of w.vil)if(s>11||w.rei[v.r].cap===v.id){const[X,Y]=this.aPantalla(v.x+.5,v.y+.5);if(ve(X,Y))o.push([X,Y,v])}o.sort((a,b)=>b[2].p-a[2].p);const oc=[];for(const[X,Y,v]of o){const L=v.n.length*4+16,yy=Y+s*1.2+10;if(oc.some(p=>Math.abs(p[0]-X)<p[2]+L&&Math.abs(p[1]-yy)<15))continue;oc.push([X,yy,L]);const cap=w.rei[v.r].cap===v.id;this.letrero((cap?'★ ':'')+v.n,X,yy,cap?14:12,v.pes?'#b9f06a':'#fff')}}
    for(const p of w.ple){const v=w.vil.find(v=>v.id===p.v);if(!v)continue;const[X,Y0]=this.aPantalla(v.x+.5,v.y);if(!ve(X,Y0,60))continue;const Y=Y0-s*.7-(this.quieto?0:Math.abs(Math.sin(T*2.4))*4),r=17;x.fillStyle='#17132a';x.beginPath();x.ellipse(X,Y-r,r+3,r+1,0,0,7);x.moveTo(X-8,Y-6);x.lineTo(X+1,Y+8);x.lineTo(X+9,Y-7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(X,Y-r,r,r-2,0,0,7);x.moveTo(X-5,Y-6);x.lineTo(X+1,Y+3);x.lineTo(X+6,Y-7);x.fill();this.icono?.(x,p.k==='mana'?'mana':p.k,X,Y-r,20)}
    if(w.fx){for(const f of w.fx)this.fx.push({...f,t:0});w.fx=null}
    this.efectos(dt,s);
    if(cursor)this.cursor(cursor,w)
  }
  cursor(c){const x=this.x,s=this.casilla(),r=Math.max(9,(c.r||.6)*s);x.lineWidth=5;x.strokeStyle='#17132a';x.beginPath();x.arc(c.x,c.y,r,0,7);x.stroke();x.lineWidth=2;x.strokeStyle=c.no?'#ff5a5a':'#ffd44d';x.setLineDash([7,5]);x.beginPath();x.arc(c.x,c.y,r,0,7);x.stroke();x.setLineDash([])
    if(c.tec){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(c.x-7,c.y);x.lineTo(c.x+7,c.y);x.moveTo(c.x,c.y-7);x.lineTo(c.x,c.y+7);x.stroke()}}
  efectos(dt,s){
    const x=this.x,DUR={lluvia:.7,sol:.6,calor:.6,frio:.7,rayo:.55,bum:1.3,meteoro:1.05,senal:1.6,gracias:1.2,chispa:1,verde:.7,temblor:.9,marea:1.2,choque:.7,luz:.8,peste:1,polvo:.5,fuego:.5,subir:.3,bajar:.3,borron:1};
    if(this.fx.length>70)this.fx.splice(0,this.fx.length-70);
    this.fx=this.fx.filter(f=>{f.t+=dt;const d=DUR[f.k]||.6,q=f.t/d;if(q>=1)return 0;const[X,Y]=this.aPantalla(f.x+.5,f.y+.5),R=(f.r||3)*s;if(X<-R-300||X>this.w+R+300||Y<-R-300||Y>this.h+R+300)return 1;x.globalAlpha=q>.6?(1-q)/.4:1;
      const az=k=>huella(k*31+(f.x*7|0),k+(f.y*3|0));
      switch(f.k){
        case'lluvia':x.strokeStyle='#17132a';for(let l=0;l<2;l++){x.lineWidth=l?2:4.5;x.strokeStyle=l?'#7fd0ff':'#17132a';x.beginPath();for(let k=0;k<12;k++){const a=X+(az(k)*2-1)*R*.8,b=Y+(az(k+20)*2-1)*R*.7+((q*2+az(k+9))%1)*22-20;x.moveTo(a,b);x.lineTo(a-3,b+10)}x.stroke()}break;
        case'sol':case'calor':x.strokeStyle=f.k==='sol'?'#ffd44d':'#ff7a4d';x.lineWidth=3;for(let k=0;k<10;k++){const a=k*.628+q,b=R*(.5+q*.5);x.beginPath();x.moveTo(X+Math.cos(a)*b*.7,Y+Math.sin(a)*b*.7);x.lineTo(X+Math.cos(a)*b,Y+Math.sin(a)*b);x.stroke()}break;
        case'frio':x.fillStyle='#fff';for(let k=0;k<14;k++)x.fillRect(X+(az(k)*2-1)*R*.8,Y+(az(k+30)*2-1)*R*.8+q*10,3,3);break;
        case'rayo':{for(let l=0;l<2;l++){x.lineWidth=l?4:10;x.strokeStyle=l?'#fff6b0':'#17132a';x.beginPath();x.moveTo(X+(az(1)-.5)*60,Y-this.h*.7);for(let k=1;k<7;k++)x.lineTo(X+(az(k)-.5)*50*(1-k/6),Y-this.h*.7*(1-k/6));x.stroke()}this.grito('rayo',X+34,Y-26,24,q);break}
        case'meteoro':{const k=q*q,a=X+(1-k)*this.w*.5,b=Y-(1-k)*this.h*.8;x.strokeStyle='#ff7a3c';x.lineWidth=R*.5;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(a+80*(1-k)+20,b-130*(1-k)-30);x.stroke();x.fillStyle='#17132a';x.beginPath();x.arc(a,b,R*.42+4,0,7);x.fill();x.fillStyle='#ffd44d';x.beginPath();x.arc(a,b,R*.38,0,7);x.fill();x.lineCap='butt';break}
        case'bum':{const g=R*(1.1+q*1.6);for(let l=0;l<3;l++){x.fillStyle=['#17132a','#ff5a3c','#ffd44d'][l];const h=g*[1.1,1,.62][l];x.beginPath();for(let k=0;k<22;k++){const a=k*.2856,b=h*(k&1?.66:1+az(k)*.25);x.lineTo(X+Math.cos(a)*b,Y+Math.sin(a)*b)}x.fill()}this.grito('bum',X,Y+10,Math.max(26,Math.min(64,R*.9)),q);break}
        case'senal':case'luz':{for(let k=0;k<5;k++){x.strokeStyle=['#ff5a6e','#ffb23c','#fff08a','#59d6a8','#6aa8ff'][k];x.lineWidth=Math.max(3,s*.3);x.beginPath();x.arc(X,Y+R*.3,R*(1-k*.09),Math.PI,Math.PI+Math.PI*Math.min(1,q*2.4));x.stroke()}break}
        case'gracias':case'chispa':case'verde':{const l=f.k==='verde'?'#8be36a':f.k==='chispa'?'#fff08a':'#ff8fb0';for(let k=0;k<9;k++){const a=X+(az(k)*2-1)*R*.8,b=Y+(az(k+7)*2-1)*R*.5-q*26,g=5+az(k+3)*4;x.fillStyle='#17132a';x.beginPath();x.moveTo(a,b-g-2);x.lineTo(a+g*.7+2,b);x.lineTo(a,b+g+2);x.lineTo(a-g*.7-2,b);x.fill();x.fillStyle=l;x.beginPath();x.moveTo(a,b-g);x.lineTo(a+g*.7,b);x.lineTo(a,b+g);x.lineTo(a-g*.7,b);x.fill()}break}
        case'choque':this.grito('choque',X,Y-8,22,q);break;
        case'temblor':if(!this.quieto)this.sacude=.25;this.grito('temblor',X,Y,28,q);break;
        case'marea':x.strokeStyle='#8fd4f5';x.lineWidth=5;for(let k=0;k<3;k++){x.beginPath();x.arc(X,Y,R*q+k*24,0,7);x.stroke()}break;
        case'peste':case'borron':x.fillStyle=f.k==='peste'?'#a8d84a':'#120b26';for(let k=0;k<9;k++){x.beginPath();x.arc(X+(az(k)*2-1)*R*.8,Y+(az(k+7)*2-1)*R*.8,4+q*10*az(k+2)+2,0,7);x.fill()}break;
        case'fuego':x.fillStyle='#ff7a3c';for(let k=0;k<8;k++)x.fillRect(X+(az(k)*2-1)*R*.8,Y+(az(k+7)*2-1)*R*.6-q*20,4,6);break;
        default:x.fillStyle='rgba(235,228,214,.8)';for(let k=0;k<7;k++){x.beginPath();x.arc(X+(az(k)*2-1)*R*.8,Y+(az(k+7)*2-1)*R*.8-q*6,3+4*az(k+4),0,7);x.fill()}
      }x.globalAlpha=1;return 1});x.globalAlpha=1}
  grito(k,X,Y,s,q){const t=this.gritos?.[k];if(!t)return;const x=this.x;x.save();x.translate(X,Y);x.rotate(-.12);const z=q<.15?q/.15*1.15:1;x.scale(z,z);x.lineWidth=s*.32;this.letrero(t,0,0,s,'#ffd44d');x.restore()}
}

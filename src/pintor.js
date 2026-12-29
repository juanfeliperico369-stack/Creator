// El pintor: un solo acercamiento continuo, del cosmos a la casilla. La esfera se desenrolla y se vuelve mapa.
import{huella,lim}from'./azar.js';
import{AN,AL,NC,ix,cy,dx,TIPOS,B,O,CAPV,agua}from'./mundo.js';
import{donde}from'./persona.js';
import{dibujoDe}from'./suelo.js';
import{atlas,letras,criaturaImg,genteImg,barcoImg,PALREI,colRei,DECO}from'./dibujos.js';
import{ESTILOS,AROS,CIELOS}from'./historia.js';
import{vivos,ATIENDE}from'./pueblos.js';
import*as Z from'./luz.js';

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
float rv(vec2 t){vec4 v=ta(t);return abs(v.r*255.-1.)<.4||v.a*255.<2.5?1.:0.;}
vec4 deco(float k,vec2 q){return texture2D(tD,(vec2(mod(k,16.)*16.,floor(k/16.)*24.)+q)/vec2(256.,192.));}
#if NIV>0
${Z.LUZ}${Z.COMUN}
#define SAL(c) enc(pow(max(c,0.),vec3(2.2)))
#else
#define SAL(c) (c)
#endif
#ifdef TRES
varying vec2 vT;varying vec3 vP;varying float vW;uniform float uFoc,uRf,uPl;uniform sampler2D tE;
#define h3n n3
${Z.NIEBLA}
#endif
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
#ifdef TRES
  float r=0.,ptx=uFoc/vW;vec4 ar=vec4(0.);vec3 q=vec3(0.,0.,1.);vec2 ll=vec2(0.);vec2 t=vec2(fract(vT.x/256.)*256.,clamp(vT.y,0.,127.99));
  if(uRf<0.){if(vP.z<.03)discard;vec4 c=tc(t);vec4 z=texture2D(tL,t/DM);gl_FragColor=vec4(enc(niebla(pow(c.rgb,vec3(2.2))*(uLz*mix(.3,.95,z.r)+uAm),vP,normalize(uCam-vP),vW)),1.);return;}
#else
  vec2 p=(gl_FragCoord.xy-uC)/uR;float r=length(p);float ptx=uR*2.*PI/256.;
  vec4 ar=uM<.01?aro(p,r):vec4(0.);
  if(uM<1.&&r>1.){float g=(r-1.)*uR;vec4 s=vec4(0.);if(g<max(1.5,uR*.03))s=vec4(.07,.055,.13,1.);else{float a=(1.-smoothstep(1.,1.16,r))*.75;float d=length(fract(gl_FragCoord.xy/5.)-.5);s=vec4(uAtm,step(d,a*.72-.05));}
    if(ar.a>0.)s=mix(s,vec4(ar.rgb,1.),ar.a);if(uE==4&&g>=uR*.03)s=vec4(uAtm*1.2,(1.-smoothstep(1.,1.12,r))*.8);if(s.a<.01)discard;gl_FragColor=vec4(SAL(s.rgb)*s.a,s.a);return;}
  vec3 n=vec3(p,sqrt(max(0.,1.-min(1.,r*r))));float cl=cos(uLat),sl=sin(uLat);
  vec3 q=vec3(n.x,n.y*cl+n.z*sl,n.z*cl-n.y*sl);
  vec2 ll=uM<1.?mix(vec2(uLon+atan(q.x,q.z),asin(clamp(q.y,-1.,1.))),vec2(uLon+p.x,uLat+p.y),uM):vec2(uLon+p.x,uLat+p.y);
  if(abs(ll.y)>PI*.5){float d=length(fract(gl_FragCoord.xy/7.)-.5);vec3 k=mix(vec3(.07,.055,.13),uAtm*.35,step(d,.2));gl_FragColor=vec4(SAL(k),uM<1.?1.:0.);return;}
  vec2 t=vec2(fract(ll.x/(2.*PI))*256.,(.5-ll.y/PI)*128.);
#endif
  float kd=0.;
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
    float an=.2+.04*sin(t.x*5.+t.y*4.);
    // donde el río se junta hay un lago: su orilla sigue una curva, no la casilla
    {vec4 r=vec4(rv(t+vec2(1,0)),rv(t-vec2(1,0)),rv(t+vec2(0,1)),rv(t-vec2(0,1))),g4=vec4(rv(t+vec2(1,1)),rv(t+vec2(-1,1)),rv(t+vec2(1,-1)),rv(t+vec2(-1,-1)));vec4 ll4=vec4(r.x*r.z*g4.x,r.y*r.z*g4.y,r.x*r.w*g4.z,r.y*r.w*g4.w);nv=max(max(ll4.x,ll4.y),max(ll4.z,ll4.w))>.5?3.:0.;
      if(nv>2.5){vec2 h=f;f=fract(t)-.5+w*.2;float ax=f.x>0.?r.x:r.y,ay=f.y>0.?r.z:r.w,ad=f.y>0.?(f.x>0.?g4.x:g4.y):(f.x>0.?g4.z:g4.w);vec2 b=min(abs(f),1.);d=min(d-an,.68-mix(mix(1.,ax,b.x),mix(ay,ad,b.x),b.y));an=0.;f=h;}}
    if(d<an)col=d>an-max(.05,1.2/ptx)?ink:mix(som,vec3(1.),nv>2.5?.4*step(.92,fract(t.y*.7+sin(t.x*1.5+uT*.3)*.16))*step(.25,sin(t.x*.9+floor(t.y*.7)*2.+uT*.1)):.5*step(.86,fract((t.x+t.y)*1.5-uT*.5)));}}
  // caminos: tierra pisada que une casillas vecinas
  if(ptx>1.2&&uE!=6&&abs(a.r*255.-8.)<.4){vec2 f=fract(t)-.5+w*.4;float d=length(f)-.06;
    for(int i=0;i<8;i++){vec2 o=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):i==3?vec2(0,-1):i==4?vec2(1,1):i==5?vec2(-1,1):i==6?vec2(1,-1):vec2(-1,-1);if(abs(ta(t+o).r*255.-8.)<.4)d=min(d,length(f-o*clamp(dot(f,o)/dot(o,o),0.,.7)));}
    float an=.21+.05*sin(t.x*7.+t.y*5.);if(d<an)col=mix(col,(d>an-max(.05,1./ptx)?vec3(.55,.43,.30):vec3(.80,.68,.49)-.07*step(.8,fract(sin(dot(floor(t*5.),vec2(12.9,78.2)))*43.7))),.9);}
  // dibujo de la casilla
  float luz=a.b;
  if(det>.01&&uE!=6){float mn=uE==5?23.5:1.5;vec2 f=fract(t);vec4 me=ta(t);float k=floor(me.r*255.+.5);if(k==8.)k=0.;
#ifdef TRES
    if(!(k<5.5||(k>7.5&&k<10.5)||k==21.||k==23.||k==50.||k==51.||k==53.||k==55.||k==60.))k=0.;
#endif
    if(k>mn){float yy=8.+f.y*16.;if(k>20.5&&k<22.5)yy=clamp(yy+floor(sin(uT*1.6+floor(t.x)+floor(t.y)*2.)*1.5),8.,23.9);vec4 d=deco(k,vec2(f.x*16.,yy));float al=k>20.5&&k<21.5?.4:1.;col=mix(col,d.rgb,step(.5,d.a)*det*al);if(d.a>.5)kd=k;}
#ifndef TRES
    if(f.y>.5&&t.y<127.){float k2=floor(ta(t+vec2(0,1)).r*255.+.5);if(k2>mn&&k2!=8.){vec4 d=deco(k2,vec2(f.x*16.,(f.y-.5)*16.));col=mix(col,d.rgb,step(.5,d.a)*det);if(d.a>.5)kd=k2;}}
#endif
  }
  // luz de la esfera
  float sh=1.;
#ifndef TRES
  if(uM<1.){vec3 L=normalize(vec3(uSol,mix(1.05,.6,smoothstep(120.,320.,uR))));float df=dot(n,L);float nz=n3(q*3.2+vec3(uT*.02,0.,uLon))*.6+n3(q*7.+vec3(0.,uT*.03,uLon))*.4;
    vec3 nq=vec3(sin(ll.x)*cos(ll.y),sin(ll.y),cos(ll.x)*cos(ll.y));float cu=n3(nq*2.6+vec3(uT*.03,0.,0.))*.62+n3(nq*6.3+vec3(0.,uT*.02,3.))*.38;float na=uNub*(1.-uM);
#if NIV>0
    vec3 Lq=vec3(L.x,L.y*cl+L.z*sl,L.z*cl-L.y*sl);float cs=cos(uLon),sn=sin(uLon);Lq=vec3(Lq.x*cs+Lq.z*sn,Lq.y,Lq.z*cs-Lq.x*sn);
    if(uVol>.5){vec3 es=vec3(cos(ll.x),0.,-sin(ll.x)),su=cross(es,nq);vec2 gr=vec2(texture2D(tL,(t+vec2(1.,0.))/DM).a-texture2D(tL,(t-vec2(1.,0.))/DM).a,texture2D(tL,(t+vec2(0.,1.))/DM).a-texture2D(tL,(t-vec2(0.,1.))/DM).a)*(ag2?.4:7.);
      df+=dot(-es*gr.x-su*gr.y,Lq)*.35;vec4 lz=texture2D(tL,t/DM);col*=mix(1.,.72+.28*lz.g,.8);
      if(uE<3&&na>.02){float cu3=n3((nq-Lq*.0+Lq*.09)*2.6+vec3(uT*.03,0.,0.))*.62+n3((nq+Lq*.09)*6.3+vec3(0.,uT*.02,3.))*.38;if(cu3>.62)col*=mix(1.,.66,na);}}
#endif

    if(uE!=3){float ch=1.-smoothstep(120.,320.,uR);col=mix(col*(1.+.25*ch),uAtm,ag2?.34*ch:0.);}if(uE<3&&na>.02){float th=.62;if(cu>th){
#if NIV>0
      float cl2=n3((nq+Lq*.07)*2.6+vec3(uT*.03,0.,0.))*.62+n3((nq+Lq*.07)*6.3+vec3(0.,uT*.02,3.))*.38;float lc=clamp(.62+(cu-cl2)*7.,0.,1.);lc=mix(lc,floor(lc*3.+.5)/3.,.7);
      col=mix(col,mix(mix(vec3(.62,.6,.86),uAtm,.25),vec3(1.),uVol>.5?lc:1.),na*(uVol>.5?min(.95,.55+(cu-th)*7.):.92));
#else
      col=mix(col,vec3(1.),na*.92);
#endif
      }else if(cu>th-.018)col=mix(col,ink,na*.55);}
    float d=length(fract(mat2(.707,.707,-.707,.707)*gl_FragCoord.xy/max(3.,min(6.,uR*.035)))-.5);float osc=smoothstep(.42,-.12,df);
    if(uE!=4&&uE!=6)sh=mix(1.,.3,(1.-uM)*step(d,osc*.82));else sh=mix(1.,.35+.65*smoothstep(-.1,.35,df),1.-uM);
    if(luz>.02&&df<.12)col=mix(col,vec3(1.,.86,.4),(1.-uM)*min(1.,luz*2.2)),sh=max(sh,.95);
#if NIV>0
    // el aire del planeta: claro en el borde de día, naranja donde se pone el sol, filo fresco en la noche
    if(uVol>.5){float lb=pow(r,5.)*(1.-uM);col+=uAtm*lb*.42*smoothstep(-.1,.7,df);col+=vec3(1.,.42,.16)*lb*.55*smoothstep(.3,.0,abs(df-.08));col+=vec3(.25,.5,.9)*pow(r,14.)*(1.-uM)*.5*smoothstep(.1,-.5,df);}
#endif
  }
#endif
  float l=lum(col);
  if(uE==2){vec3 pa=vec3(.93,.83,.63);float ra=ag2&&dm>-24.?step(.62,fract(t.y*(ptx>6.?2.:1.)))*.16*(1.+dm/24.):0.;float mm=ag2?.96:mix(.62,1.05,smoothstep(.15,.8,l));vec3 ti=mix(pa,col,.2);col=ti*mm-ra;col=mix(col,vec3(.34,.2,.12),lin);col*=.94+.1*hs(floor(gl_FragCoord.xy*.5));}
  else if(uE==3){float li=l*(ag2?1.1:.95)*sh;sh=1.;float fr=pow(2.,floor(log2(ptx/4.5)));float s=abs(fract((t.y+sin(t.x*.6)*.25+t.x*(ag2?0.:.35))*fr)-.5)*2.;float v=step(s,li*1.15);col=mix(ink,vec3(.95,.95,.92),v);if(lin>.5)col=ink;}
  else if(uE==4){float cn=abs(fract(h*(ag2?18.:26.))-.5);float w2=.07+.35/max(ptx,1.);float v=1.-smoothstep(w2*.4,w2,cn);vec3 lz=ag2?vec3(.1,.42,.95):mix(vec3(.1,1.,.75),vec3(1.,.25,.7),clamp(dm/90.,0.,1.));vec3 b=vec3(.02,.015,.07)+col*.13;col=b+lz*v*.85+lz*lin*.8;if(det>.01){float k=floor(ta(t).r*255.+.5);if((k>23.5&&k<46.5||k>54.5))col+=l*vec3(1.,.8,.3)*.8;}if(g>0.)col+=texture2D(tP,vec2((g+.5)/64.,.5)).rgb*.16;}
  else if(uE==5){float bd=floor(dm/9.);vec2 b=t+w*.6-.5-vec2(.3,.42);vec2 f=fract(b);float hh=mix(mix(tc(b).a,tc(b+vec2(1,0)).a,f.x),mix(tc(b+vec2(0,1)).a,tc(b+vec2(1,1)).a,f.x),f.y);
    float b2=floor((hh-uMar)*255./9.);float k=floor(ta(t).r*255.+.5);if(!(det>.01&&(k>23.5&&k<46.5||k>54.5))){col=mix(vec3(lum(col)),col,1.25)*(ag2?1.+max(bd,-9.)*.035:.9+min(bd,9.)*.035);if(b2>bd)col*=.72;}}
  else if(uE==6){float k=max(1.,ceil(9./ptx));vec2 ce=floor(t/k)*k;vec2 f=fract(t/k);vec4 cc=tc(ce),aa=ta(ce);float gl=floor(aa.a*255.+.5),dk=floor(aa.r*255.+.5);if((dk>23.5&&dk<46.5||dk>54.5))gl=dk>30.5&&dk<31.5?20.:19.;if(dk>52.5&&dk<53.5)gl=22.;float gg=floor(aa.g*255.+.5);vec3 co=cc.rgb;co=co*1.05/max(.3,max(co.r,max(co.g,co.b)));if(gl>18.5&&gg>0.)co=mix(texture2D(tP,vec2((gg+.5)/64.,.5)).rgb,vec3(1.),.35);float m=texture2D(tG,vec2((gl*32.+f.x*32.)/1024.,f.y)).a;col=mix(vec3(.035,.03,.07)+cc.rgb*.1,co,m);if(gg>0.&&gl<18.5)col+=texture2D(tP,vec2((gg+.5)/64.,.5)).rgb*.18;}
  col*=mix(vec3(.42,.36,.72),vec3(1.),sh);
  if(ar.a>0.)col=mix(col,ar.rgb,ar.a);
  if(uVivo<1.){float gr=n3(q*4.);col=mix(vec3(1.,.55,.2),col,step(gr*.9,uVivo));if(uVivo<.2&&gr>.4)discard;}
#if NIV>0
  vec3 lii=pow(max(col,0.),vec3(2.2));float em=0.;
  if(uE==4)em=smoothstep(.35,1.,max(col.r,max(col.g,col.b)))*.7;
#ifndef TRES
  if(uVol>.5&&uM>.01)
#else
  if(uVol>.5)
#endif
  {
    vec2 u=uE==1?(floor(t*8.)+.5)/8.:t;vec4 lz=texture2D(tL,u/DM);bool de=kd>10.5&&kd<20.5||kd>23.5;
    vec2 gr=vec2(texture2D(tL,(u+vec2(.7,0.))/DM).a-texture2D(tL,(u-vec2(.7,0.))/DM).a,texture2D(tL,(u+vec2(0.,.7))/DM).a-texture2D(tL,(u-vec2(0.,.7))/DM).a);
    bool roca=bio==12.||bio==13.||bio==15.||bio==16.||bio==18.||bio==10.;vec4 mt=roca?texture2D(tR,u*.31):texture2D(tN,u*.23);
    float ru=clamp(mt.b*(roca?.85:1.05),.2,1.);if(bio==11.||bio==17.)ru*=.35;if(bio==13.)ru*=.6;if(bio==14.)ru*=.55;
#ifdef TRES
    vec3 V=normalize(uCam-vP);vec3 tp=vP;float fg=uFoc/vW;
#else
    vec3 V=vec3(0.,0.,1.),tp=vec3(0.);float fg=ptx;
#endif
    vec3 N=vec3(-gr*(ag2?0.:9.),1.);float md=smoothstep(3.,12.,fg);
    if(ag2){vec2 w1=texture2D(tN,t*.11+uT*vec2(.011,.007)).xy-.5,w2=texture2D(tN,t*.19-uT*vec2(.009,.013)).xy-.5;N.xy+=(w1+w2)*(.55*md+.12);ru=.09;}else N.xy+=(mt.xy-.5)*(roca?1.5:.75)*md;
    N=normalize(N);if(de)N=vec3(0.,0.,1.);
    // sombra de las nubes que pasan
    float nb=n3(vec3(t*.055+uT*vec2(.02,.008),1.7))*.65+n3(vec3(t*.14+uT*vec2(.02,.008),4.))*.35;float cs=mix(1.,.62,smoothstep(.56,.64,nb)*uNub);
    float so=lz.r*cs,nl=dot(N,uS3)/max(.42,uS3.z);if(de)nl=.95;
    float li=tintas(max(0.,nl)*mix(.3,1.,so),gl_FragCoord.xy);float ao=mix(1.,lz.g,.85)*(ag2||de?1.:mix(1.,mt.a,.5*md));
    vec3 alb=lii;
    if(ag2){float z=clamp(-dm/40.,0.,1.);alb*=mix(1.12,.62,z);
      // cáustica: la red de luz que dibuja el agua en el fondo bajo
      if(dm>-26.&&fg>5.){float a1=n3(vec3(t*1.15+uT*vec2(.05,.03),uT*.22)),a3=n3(vec3(t*1.7-uT*vec2(.04,.05),uT*.19+7.));float c=pow(1.-min(1.,abs(a1+a3-1.)*1.9),7.);alb+=vec3(.55,.85,.75)*c*.30*(1.+dm/26.)*so*(1.-uNoc*.8);}}
    vec3 l=alb*(uLz*li+uAm*ao*(.75+.25*N.z));
    // dispersión bajo la superficie: hielo, nieve, cristal, arena y hojas
    if(!ag2&&(bio==11.||bio==13.||bio==17.||bio==3.)){vec3 ts=bio==3.?vec3(1.,.55,.3):vec3(.3,.75,1.);l+=alb*ts*uLz*(1.-li)*smoothstep(-.6,.6,nl)*.55;}
    if((kd>10.5&&kd<17.5)||kd==48.||kd==54.)l+=alb*vec3(.9,.8,.15)*uLz*.22*smoothstep(.0,.3,lum(col));
    // brillo según lo pulido del material
    vec3 H=normalize(uS3+V);float nh=max(0.,dot(N,H)),a2=ru*ru*ru*ru,dg=a2/max(1e-4,3.1416*pow(nh*nh*(a2-1.)+1.,2.));float nv=max(.0,dot(N,V)),fr=.03+.97*pow(1.-nv,5.);
    if(!de)l+=uLz*so*min(dg,4.)*(ag2?.028:.05)*(ag2?1.:step(ru,.6));
    if(ag2||(bio==11.&&!de)){vec3 R=reflect(-V,N);R.z=abs(R.z);vec3 en=dec(texture2D(tH,pano(normalize(R))).rgb);float f=ag2?fr:.12+fr*.5;
#ifdef TRES
      if(uPl>.5&&ag2){vec4 e=texture2D(tE,gl_FragCoord.xy/uDim+N.xy*vec2(.05,.09));en=mix(en,dec(e.rgb),step(.5,e.a));f=min(1.,f+.10);}
#endif
      l=mix(l,en,clamp(f*(ag2?1.:.5),0.,.85));float ch=smoothstep(.9968,.9992,nh);if(ag2)l+=uLz*ch*so*.9;em=max(em,ag2?ch*so*.3:0.);}
    // lo que da luz propia
    l+=(alb*2.+.06)*vec3(1.35,.72,.26)*lz.b*uNoc*.8;
    if(bio==15.||kd==2.||kd==52.){l=max(l,alb*(1.5+.4*sin(uT*3.+t.x)));em=.75;}
    if((kd>23.5&&kd<46.5||kd>54.5)&&col.r>.85&&col.g>.68&&col.b<.55){l=mix(l,vec3(1.9,1.15,.35),uNoc);em=uNoc*.9;}
    if(kd==7.||bio==17.&&!ag2)em=max(em,.16+.2*uNoc);
#ifdef TRES
    l=niebla(l,vP,V,vW);
#else
    // niebla del amanecer: se queda en lo bajo y en lo húmedo
    if(uAlba>.02){float bj=ag2?.55:1.-smoothstep(4.,34.,dm);float nn=smoothstep(.42,.75,n3(vec3(t*.16+uT*vec2(.05,.01),uT*.04))*.6+n3(vec3(t*.4+uT*vec2(.07,.02),2.))*.4);l=mix(l,uHo*.75+.12,nn*bj*uAlba*.42);}
    l=mix(lii,l,smoothstep(0.,1.,uM));
#endif
    lii=l;}
#ifndef TRES
  if(uM<1.)em=1.;
#endif
  gl_FragColor=vec4(enc(lii),em);
#else
  gl_FragColor=vec4(col,1.);
#endif
}`;
const FF=`precision highp float;uniform vec2 uDim,uS;uniform float uT,uEsc,uPx;uniform int uK;
${Z.COMUN}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 g=gl_FragCoord.xy;vec2 p=(g-uDim*.5)/uPx;vec2 pq=p+uS*.0;
  float em=0.;vec3 a=vec3(.075,.06,.16),b=vec3(.16,.11,.33),e=vec3(1.);float f=n2(p*.006+3.)*.6+n2(p*.015+9.)*.4;
  if(uK==1){a=vec3(.03,.09,.17);b=vec3(.05,.42,.42);}if(uK==2){a=vec3(.16,.04,.1);b=vec3(.62,.18,.16);}if(uK==3){a=vec3(.17,.2,.31);b=vec3(.42,.47,.62);}if(uK==4){a=vec3(.9,.89,.95);b=vec3(.8,.79,.9);e=vec3(.12,.1,.2);}if(uK==5){a=vec3(0.);b=vec3(0.);}
  float d=length(fract(mat2(.8,.6,-.6,.8)*p/6.)-.5);vec3 c=mix(a,b,step(d,smoothstep(.42,.85,f)*.62));
  for(int i=0;i<2;i++){float z=34.+float(i)*46.;vec2 q=(p+uS*(.05+.06*float(i)))/z;vec2 k=floor(q);float r=hs(k+float(i)*7.);if(r>.62){vec2 o=(fract(q)-.5-(vec2(hs(k+3.),hs(k+5.))-.5)*.6)*z;float s=(.7+r*1.5)*(.75+.25*sin(uT*(1.+r)+r*40.));float st=abs(o.x)*abs(o.y);if((st<s*.35&&abs(o.x)+abs(o.y)<s*4.2)||length(o)<s*.9){c=e;em=uK==4?0.:.3;}}}
  vec2 s=(g-uDim*.5)/uPx-uS;float R=uEsc*.62,l=length(s),an=atan(s.y,s.x);
  if(uK!=9&&R>1.){float ra=R*(1.42+.2*sin(an*12.+uT*.5)+.1*sin(an*7.-uT*.3));vec3 so=vec3(1.,.83,.3);if(l<ra+max(2.,R*.05))c=vec3(.09,.07,.16);if(l<ra){float dd=length(fract(s/5.)-.5);c=mix(vec3(1.,.45,.25),so,step(dd,1.1-(l-R)/(ra-R+.01)));}if(l<R+max(1.5,R*.04))c=vec3(.09,.07,.16);if(l<R)c=so;if(l<R*.8&&s.x<s.y)c=vec3(1.,.95,.72);if(l<ra)em=l<R?.55:.4;}
#if NIV>0
  gl_FragColor=vec4(enc(pow(c,vec3(2.2))),em);
#else
  gl_FragColor=vec4(c,1.);
#endif
}`;

const hx=s=>[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4),16)];
// color del suelo vivo y del suelo pelado por bioma
const VIVO=['1d3a78','2a5fa8','4aa3cf','f0dba0','8ccb5e','4fa05a','2f8a55','cfc05a','e8c987','4d9480','a9b79a','e6f2fb','9a90ab','eef3ff','5f9468','ff6a2b','7a6f7c','9adfe6','a59db3'].map(hx);
const SECO=['1b346d','28589c','4597c4','ecd5a0','c9ad76','a98f66','a3835a','d0ab6a','e8c987','a89f98','b7b3b6','e6f2fb','8d849e','eef3ff','8b8064','d9481e','6b606c','86c9d4','a59db3'].map(hx);
function girar(c,g){if(!g)return c;const[r,gg,b]=c.map(v=>v/255),M=Math.max(r,gg,b),m=Math.min(r,gg,b),d=M-m,l=(M+m)/2;let h=0;if(d){h=M===r?(gg-b)/d%6:M===gg?(b-r)/d+2:(r-gg)/d+4}const s=d?d/(1-Math.abs(2*l-1)):0;h=(h*60+g+720)%360;const C=(1-Math.abs(2*l-1))*s,X=C*(1-Math.abs(h/60%2-1)),o=l-C/2,k=h/60|0;return[[C,X,0],[X,C,0],[0,C,X],[0,X,C],[X,0,C],[C,0,X]][k].map(v=>Math.round((v+o)*255))}
const pal=new Map();
const paleta=t=>{let p=pal.get(t);if(!p){const g=TIPOS[t].tono,f=(l,q)=>l.map((c,i)=>i===11||i===13||i===15||i===3?c:girar(c,i<3?g*.22*q:g*q));p={v:f(VIVO,1),s:f(SECO,.7)};pal.set(t,p)}return p};

// alto de cada dibujo (en puntos de altura) y cuánta luz da
const ALTO=new Uint8Array(64),EMI=new Float32Array(64);for(const[k,h]of[[11,22],[12,20],[13,26],[14,24],[15,20],[16,14],[48,26],[54,28],[47,8],[18,26],[19,30],[49,20],[20,8],[7,16],[22,14],[61,14],[62,20],[63,8]])ALTO[k]=h;for(let k=24;k<47;k++){ALTO[k]=k===28||k>33&&k<38?30:k===30||k===31||k===39||k===41?26:18;EMI[k]=k===34||k===35||k===31?.8:k===45||k===46||k===42?.1:.5}ALTO[56]=16;ALTO[57]=30;ALTO[58]=ALTO[59]=30;EMI[57]=.45;EMI[59]=1.6;EMI[52]=1.3;EMI[2]=1.3;EMI[7]=.25;
const DEPIE=k=>k&&!(k<6||k>7&&k<11||k===21||k===23||k===50||k===51||k===53||k===55||k===60);

// postura de cada persona: [paso, armada, carga, herramienta, niñez, mira a la izquierda]
const HERR=[0,2,1,2,0,3,6,4,0,0,0,7,0,0,0,0,0,0,2];
// quien va por el agua va en barco
const flota=(w,b,v)=>(b.k===21&&b.ya||b.eje&&w.esp[v.esp].g[4]<.7)&&agua(w,ix(Math.floor(b.x),cy(Math.floor(b.y))));
function gesto(w,b,T){const an=Math.abs(b.x-b.px)+Math.abs(b.y-b.py)>.015,q=b.ya||b.gol,h=b.ya||b.k===6||b.k===11?HERR[b.k]||0:0;if(Math.abs(b.x-b.px)>.01)b.mi=b.x<b.px?1:0;
  return[an||q?(T*(q?6:5)+b.id|0)&1:0,b.eje||b.k===14||b.o===8?b.arm?2:1:0,b.c||0,h,w.anio-b.nac<14?1:0,b.mi||0]}
export class Pintor{
  constructor(cg,c2){this.cg=cg;this.c2=c2;this.x=c2.getContext('2d');this.cam={x:0,y:0,e:30,lon:0,lat:.25};this.est='tinta';this.cielo='noche';this.cal=1.5;this.lente=0;this.quieto=false;this.t=0;this.fx=[];this.tex=new Map();this.nubes=1;this.luz=0;this.tres=0;this.inc=0;this.giro=0;this.ciclo=1;this.hr=.12;this.pz=0;this.sube=0;
    const g=this.g=cg.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)throw Error('webgl');
    cg.addEventListener('webglcontextlost',e=>{e.preventDefault();this.perdido=1});cg.addEventListener('webglcontextrestored',()=>{this.perdido=0;this.tex.clear();this.armar()});this.armar()}
  armar(){const g=this.g,mk=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'b');g.linkProgram(p);p.u=n=>p[n]??(p[n]=g.getUniformLocation(p,n));return p};
    const N=`#define NIV ${this.luz}\n`;this.mk=mk;this.N=N;this.P=mk(VS,N+FS);this.F=mk(VS,N+FF);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);this.tri=b;g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    g.pixelStorei(g.UNPACK_ALIGNMENT,1);const ti=(u,s,f)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,s);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,f],[g.TEXTURE_MAG_FILTER,f]])g.texParameteri(g.TEXTURE_2D,k,v)};
    ti(2,this.atl||(this.atl=atlas()),g.NEAREST);ti(4,letras(),g.LINEAR);const p=document.createElement('canvas');p.width=64;p.height=1;const x=p.getContext('2d'),d=x.createImageData(64,1);PALREI.forEach((c,i)=>d.data.set([...c,255],i*4));x.putImageData(d,0,0);ti(3,p,g.NEAREST);this.v=null;if(this.luz)this.armarLuz()}
  // la luz se arma aparte: si algo falla, el juego sigue con el dibujo clásico
  armarLuz(){const g=this.g,N=this.N,mk=this.mk,v={};
    v.zt=!!g.getExtension('WEBGL_depth_texture');v.B=mk(VS,Z.FSB);v.G=mk(VS,Z.FSG);v.E=mk(VS,N+Z.FSF);v.C=mk(VS,`#define PASOS ${this.luz>1?7:4}\n`+Z.FSC);v.Q=mk(Z.VSP,Z.FSP);
    v.puede3=g.getParameter(g.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0;
    const mat=(u,r)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,128,128,0,g.RGBA,g.UNSIGNED_BYTE,Z.material(r));g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);return t};v.tN=mat(5,0);v.tR=mat(6,1);
    v.H=Z.lienzoGL(g,256,128);g.bindTexture(g.TEXTURE_2D,v.H.t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);
    const n=this.luz>1?220:110,a=new Float32Array(n*4).map(()=>Math.random());v.pb=g.createBuffer();v.pn=n;g.bindBuffer(g.ARRAY_BUFFER,v.pb);g.bufferData(g.ARRAY_BUFFER,a,g.STATIC_DRAW);g.bindBuffer(g.ARRAY_BUFFER,this.tri);this.v=v}
  // el relieve en 3D solo se prepara la primera vez que se usa
  armar3(){const g=this.g,v=this.v,N=this.N;v.T=this.mk(Z.VS3,N+'#define TRES\n'+FS);v.D=this.mk(Z.VSD,Z.FSD);v.V=this.mk(Z.VSV,Z.FSV);v.vb=g.createBuffer();v.vn=0;v.vm=new Map();const vt=v.vt=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,vt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,512,512,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,q]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,q);v.m=Z.malla(g,200);v.db=g.createBuffer();v.de=g.createBuffer();const M=14000,i=new Uint16Array(M*6);for(let k=0;k<M;k++)i.set([k*4,k*4+1,k*4+2,k*4+1,k*4+3,k*4+2],k*6);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,v.de);g.bufferData(g.ELEMENT_ARRAY_BUFFER,i,g.STATIC_DRAW);v.dn=0;v.dt=0}
  // cambia de nivel de luz rehaciendo los sombreadores; true si quedó como se pidió
  ponerLuz(n){const g=this.g;if(g.getParameter(g.MAX_TEXTURE_IMAGE_UNITS)<12||g.getParameter(g.MAX_COMBINED_TEXTURE_IMAGE_UNITS)<14)n=0;if(n===this.luz)return true;const o=this.v;for(const k of['S','R','b1','b2','H'])if(o)Z.soltarGL(g,o[k]);this.luz=n;for(const id of[...this.tex.keys()])this.soltar(id);
    try{this.armar();return true}catch(e){console.warn('luz',e.message);this.luz=0;this.v=null;this.tres=0;this.armar();return false}}
  lienzos(){const g=this.g,v=this.v,W=this.cg.width,H=this.cg.height;if(v.S&&v.S.w===W&&v.S.h===H)return v.S.ok;for(const k of['S','R','b1','b2'])Z.soltarGL(g,v[k]);v.S=Z.lienzoGL(g,W,H,1,v.zt);if(!v.S.ok&&v.zt){Z.soltarGL(g,v.S);v.zt=false;v.S=Z.lienzoGL(g,W,H,1,false)}v.R=this.luz>1?Z.lienzoGL(g,W>>1,H>>1,1,false):null;const a=Math.max(8,W>>2),b=Math.max(8,H>>2);v.b1=Z.lienzoGL(g,a,b);v.b2=Z.lienzoGL(g,a,b);return v.S.ok}
  medir(w,h){const d=Math.min(window.devicePixelRatio||1,this.cal);this.w=w;this.h=h;this.d=d;const W=Math.round(w*d),H=Math.round(h*d);for(const c of[this.cg,this.c2])if(c.width!==W||c.height!==H){c.width=W;c.height=H}}
  // cada mundo tiene dos texturas que se repintan por pedazos
  textura(w){let t=this.tex.get(w.id);if(t)return t;const g=this.g,mk=u=>{const o=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,o);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,AN,AL,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);return o};
    t={c:mk(0),a:mk(1),k:0,d:new Uint8Array(NC)};if(this.luz){t.l=mk(8);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.LINEAR)}this.tex.set(w.id,t);if(this.luz){for(let y=0;y<AL;y++)for(let x=0;x<AN;x++){const i=y*AN+x;t.d[i]=dibujoDe(w,i,x,y)}}for(let k=0;k<8;k++)this.repintar(w,t);return t}
  repintar(w,t=this.textura(w)){const H=16,y0=t.k*H;t.k=(t.k+1)%8;const c=this.bc||(this.bc=new Uint8Array(AN*H*4)),a=this.ba||(this.ba=new Uint8Array(AN*H*4)),P=paleta(w.tipo),L=this.lente,ml=1/255;
    for(let y=y0;y<y0+H;y++)for(let x=0;x<AN;x++){const i=y*AN+x,q=((y-y0)*AN+x)*4,b=w.bio[i],v=Math.min(1,w.veg[i]/Math.max(60,CAPV[b])),A=P.v[b],S=P.s[b],mar=w.alt[i]<w.mar;
      let s=mar?1-Math.min(.22,(w.mar-w.alt[i])*.0022):lim(1+(w.alt[i]-w.alt[ix(x-1,cy(y-1))])*.016,.72,1.22);if(w.tin[i])s*=1-Math.min(.92,w.tin[i]/190);
      let R=(S[0]+(A[0]-S[0])*v)*s,G=(S[1]+(A[1]-S[1])*v)*s,Z=(S[2]+(A[2]-S[2])*v)*s;
      if(L===2){const T=lim((w.tem+w.cal+45*Math.cos((.5-(y+.5)/AL)*Math.PI)-32-Math.max(0,w.alt[i]-w.mar)*.2+w.dt[i]+25)/65,0,1);R=255*Math.min(1,T*1.9);G=255*(1-Math.abs(T-.5)*1.7);Z=255*Math.min(1,(1-T)*1.7)}
      else if(L===3){const h=lim((w.hu[i]+w.hum)/255,0,1);R=230-200*h;G=205-70*h;Z=140+115*h}
      c[q]=lim(R,0,255);c[q+1]=lim(G,0,255);c[q+2]=lim(Z,0,255);c[q+3]=w.alt[i];
      const o=w.ob[i];t.d[i]=a[q]=dibujoDe(w,i,x,y);a[q+1]=w.due[i];a[q+2]=o===O.FARO||o===O.SANTUARIO?255:o>=26&&o<=46?(o>=33?255:120):w.fue[i]?255:0;a[q+3]=w.tin[i]>90?0:b}
    const g=this.g;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t.c);g.texSubImage2D(g.TEXTURE_2D,0,0,y0,AN,H,g.RGBA,g.UNSIGNED_BYTE,c);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t.a);g.texSubImage2D(g.TEXTURE_2D,0,0,y0,AN,H,g.RGBA,g.UNSIGNED_BYTE,a);if(t.l)this.alumbrar(w,t,y0,H)}
  // sombra suave del sol, oclusión, resplandor de las casas y altura: una textura pequeña que se rehace por franjas
  alumbrar(w,t,y0,H){const b=this.bl||(this.bl=new Uint8Array(AN*H*4)),A=w.alt,D=t.d,mar=w.mar,S=this.Hh?.s||[.4,-.6,.7],n=Math.hypot(S[0],S[1])||1,ux=S[0]/n,uy=S[1]/n,su=S[2]/n*20,h=i=>(A[i]>mar?A[i]:mar)+ALTO[D[i]];
    for(let y=y0;y<y0+H;y++)for(let x=0;x<AN;x++){const i=y*AN+x,q=((y-y0)*AN+x)*4,a=A[i]>mar?A[i]:mar;let oc=0;
      for(let k=1;k<9;k++){const e=k<4?k*.8:k*1.35-1.9,Y=Math.round(y+uy*e);if(Y<0||Y>=AL)break;const j=ix(Math.round(x+ux*e),Y);if(j===i)continue;const o=(h(j)-a-e*su)*(1-k*.05);if(o>oc)oc=o}
      let ao=0,gl=EMI[D[i]]*2;for(let c=-2;c<3;c++){const Y=cy(y+c)*AN;for(let d=-2;d<3;d++){if(!c&&!d)continue;const j=Y+((x+d+AN)&255),e=EMI[D[j]];if(e)gl+=e/(1+c*c+d*d);if((c*c+d*d)<4){const o=h(j)-a-3;if(o>0)ao+=o>26?26:o}}}
      const m=(k,l)=>A[cy(y+l)*AN+((x+k+AN)&255)];
      b[q]=255*(1-Math.min(1,oc/13));b[q+1]=255*(1-Math.min(.62,ao*.0055));b[q+2]=Math.min(255,gl*62);b[q+3]=(A[i]*4+m(1,0)+m(-1,0)+m(0,1)+m(0,-1))/8}
    const g=this.g;g.activeTexture(g.TEXTURE8);g.bindTexture(g.TEXTURE_2D,t.l);g.texSubImage2D(g.TEXTURE_2D,0,0,y0,AN,H,g.RGBA,g.UNSIGNED_BYTE,b)}
  soltar(id){const t=this.tex.get(id);if(t){if(t.l)this.g.deleteTexture(t.l);this.g.deleteTexture(t.c);this.g.deleteTexture(t.a);this.tex.delete(id)}}
  // ── cámara ──
  minE(){return Math.min(this.w,this.h)/2/8.2}
  maxE(){return 46*AN/6.28318}
  radio(){return this.cam.e}
  medio(){return Math.hypot(this.w,this.h)/2}
  aplanado(){return lim((this.cam.e/this.medio()-1.04)/.5,0,1)}
  fijado(){return lim((this.cam.e-Math.min(this.w,this.h)*.24)/(Math.min(this.w,this.h)*.16),0,1)}
  casilla(){return this.cam.e*6.28318/AN}
  // ── cámara inclinada: la misma casilla en el centro, vista desde un lado ──
  puede3(){return!!(this.v&&this.v.puede3)}
  alzaDe(x,y){const w=this.w3,X=x-.5,Y=y-.5,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,h=(i,j)=>Math.max(0,w.alt[ix(a+i,cy(b+j))]-w.mar);return((h(0,0)*(1-u)+h(1,0)*u)*(1-v)+(h(0,1)*(1-u)+h(1,1)*u)*v)*Z.ALZA*this.zs}
  camara3(w,dt,m){const c=this.cam,q=lim((c.e/this.medio()-1.56)/.5,0,1),me=(this.tres===1?.96:this.tres===2?1.36:0)*q*q*(3-2*q);this.inc+=(me-this.inc)*(this.quieto?1:1-Math.exp(-dt*5));if(!this.tres&&this.inc<.02)this.inc=0;
    this.w3=w;let p=this.inc;const s=this.casilla(),tg=.4142,D=this.h/2/tg/s,tx=((c.lon/6.28318*AN)%AN+AN)%AN,ty=(.5-c.lat/Math.PI)*AL,g=this.giro,fx=Math.sin(g),fy=-Math.cos(g),rx=Math.cos(g),ry=Math.sin(g);this.zs=lim(p*2.5,0,1);const be=.0032*this.zs;
    const zt=this.alzaDe(tx,lim(ty,1,AL-1));this.pz+=(zt-this.pz)*(1-Math.exp(-dt*4));const z0=this.pz;
    // si un monte se atraviesa, la cámara se levanta
    const libre=p=>{const S=Math.sin(p),K=Math.cos(p);for(const q of[.16,.3,.45,.65,.85,1]){const X=-fx*S*D*q,Y=-fy*S*D*q;if(z0+K*D*q+.3+q<this.alzaDe(tx+X,lim(ty+Y,0,AL-1))-(X*X+Y*Y)*be)return 0}return 1};
    let l=p;for(let k=0;k<30&&l>.35&&!libre(l);k++)l-=.04;this.sube+=(p-l-this.sube)*(this.quieto?1:1-Math.exp(-dt*4));p-=this.sube;
    const S=Math.sin(p),K=Math.cos(p),d=[fx*S,fy*S,-K],u=[fx*K,fy*K,S],r=[rx,ry,0];
    return{p,D,tx,ty,d,u,r,be,s,cam:[-d[0]*D,-d[1]*D,z0-d[2]*D],F:this.h/2/tg}}
  a3(x,y,vis){const C=this.C3,X=dx(C.tx,x),Y=y-C.ty,z=this.alzaDe(x,y),Q=-(X*X+Y*Y)*C.be,a=X-C.cam[0],b=Y-C.cam[1],e=z+Q-C.cam[2],w=a*C.d[0]+b*C.d[1]+e*C.d[2];if(w<1)return[-9999,-9999,1];
    if(vis){if(w>C.D*2.6+20)return[-9999,-9999,1];for(let k=1;k<7;k++){const f=k*.09,px=X-a*f,py=Y-b*f;if(Math.abs(px)>120)break;if(z+Q+.45-e*f<this.alzaDe(C.tx+px,lim(C.ty+py,0,AL-1))-(px*px+py*py)*C.be)return[-9999,-9999,1]}}
    return[this.w/2+(a*C.r[0]+b*C.r[1])/w*C.F,this.h/2-(a*C.u[0]+b*C.u[1]+e*C.u[2])/w*C.F,C.D/w]}
  m3(px,py){const C=this.C3,a=(px-this.w/2)/C.F,b=-(py-this.h/2)/C.F,v=[0,1,2].map(i=>C.d[i]+C.r[i]*a+C.u[i]*b);let t0=1,t=1;const z=t=>{const X=C.cam[0]+v[0]*t,Y=C.cam[1]+v[1]*t,W=C.ty+Y;return C.cam[2]+v[2]*t-(W<0||W>AL?-99:this.alzaDe(C.tx+X,W)-(X*X+Y*Y)*C.be)};
    for(let k=0;k<220&&t<C.D*3+60;k++){if(z(t)<0){let A=t0,B=t;for(let i=0;i<9;i++){const M=(A+B)/2;z(M)<0?B=M:A=M}const X=C.tx+C.cam[0]+v[0]*B,Y=C.ty+C.cam[1]+v[1]*B;return Y<0||Y>AL?null:[((X%AN)+AN)%AN,Y]}t0=t;t+=.3+t*.012}return null}
  // arrastrar el suelo, también cuando está girado o inclinado
  arrastrar(dX,dY){const c=this.cam;if(!this.C3){c.lon-=dX/c.e;c.lat+=dY/c.e;return}const C=this.C3,a=-dX/C.s,b=dY/C.s/Math.max(.4,Math.cos(C.p)),f=1/Math.max(.05,Math.hypot(C.d[0],C.d[1])),X=C.r[0]*a+C.d[0]*f*b,Y=C.r[1]*a+C.d[1]*f*b;c.lon+=X/AN*6.28318;c.lat-=Y/AL*Math.PI}
  aPantalla(x,y,vis){if(this.C3)return this.a3(x,y,vis);const c=this.cam;let d=x/AN*6.28318-c.lon;d-=Math.round(d/6.28318)*6.28318;const la=(.5-y/AL)*Math.PI;return[this.w/2+d*c.e,this.h/2-(la-c.lat)*c.e,1]}
  // de la pantalla a la casilla del mundo enfocado (o null si es el cielo)
  aMundo(px,py){if(this.C3)return this.m3(px,py);const c=this.cam,m=this.aplanado(),p=[(px-this.w/2)/c.e,-(py-this.h/2)/c.e],r=Math.hypot(...p);let lo=c.lon+p[0],la=c.lat+p[1];
    if(m<1){if(r>1)return null;const z=Math.sqrt(1-r*r),C=Math.cos(c.lat),S=Math.sin(c.lat),y=p[1]*C+z*S,Z=z*C-p[1]*S;lo=lo*m+(c.lon+Math.atan2(p[0],Z))*(1-m);la=la*m+Math.asin(lim(y,-1,1))*(1-m)}
    if(Math.abs(la)>Math.PI/2)return null;return[((lo/6.28318*AN)%AN+AN)%AN,(.5-la/Math.PI)*AL]}
  pintar(U,dt,cursor){
    const g=this.g,c=this.cam,D=this.d;if(this.perdido)return;this.t+=this.quieto?dt*.15:dt;const T=this.t,f=this.fijado(),m=this.aplanado(),foco=U.mundos[U.foco];
    if(foco&&f>0){const k=1-Math.pow(1-f,dt*14);c.x+=(foco.pos[0]-c.x)*k;c.y+=(foco.pos[1]-c.y)*k}
    if(foco&&m<.02&&!this.agarrado)c.lon+=dt*.05*(this.quieto?.2:1);
    c.lat=lim(c.lat,-1.45,1.45);
    if(foco)this.repintar(foco);if(m<1&&U.mundos.length>1){this.r=((this.r||0)+1)%U.mundos.length;const o=U.mundos[this.r];if(o!==foco)this.repintar(o)}
    const V=this.v&&this.lienzos()?this.v:null,papel=this.est==='pergamino'||this.est==='grabado'||this.est==='texto';
    this.C3=null;if(V&&foco){this.avanzarHora(dt,TIPOS[foco.tipo].atm);const C=this.camara3(foco,dt,m);if(m>=1&&this.inc>.03&&!papel)this.C3=C;V.c=C}
    const c3=this.C3;if(V){if(c3)this.reflejo(U,foco);this.bakeCielo(U);g.bindFramebuffer(g.FRAMEBUFFER,V.S.f)}
    g.viewport(0,0,this.cg.width,this.cg.height);
    if(c3)this.relieve(U,foco,c3,V.S);
    if(m<1){g.disable(g.BLEND);g.useProgram(this.F);const u=this.F.u;g.uniform2f(u('uDim'),this.cg.width,this.cg.height);g.uniform1f(u('uPx'),D);g.uniform2f(u('uS'),-c.x*c.e,-c.y*c.e);g.uniform1f(u('uT'),T);g.uniform1f(u('uEsc'),c.e*(foco?1-f*.0:1));g.uniform1i(u('uK'),CIELOS.indexOf(this.cielo));g.drawArrays(g.TRIANGLES,0,3)}
    g.useProgram(this.P);const u=this.P.u;g.enable(g.BLEND);if(V)g.blendFuncSeparate(g.ONE,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE_MINUS_SRC_ALPHA);else g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);if(m>=1)g.disable(g.BLEND);if(V)this.luces(this.P,1);for(const[n,v]of[['tC',0],['tA',1],['tD',2],['tP',3],['tG',4]])g.uniform1i(u(n),v);
    g.uniform1f(u('uT'),T);g.uniform1i(u('uE'),ESTILOS.indexOf(this.est));g.uniform1f(u('uLente'),this.lente===1?1:0);
    g.enable(g.SCISSOR_TEST);
    for(const w of c3?[]:U.mundos){const es=w===foco;if(!es&&m>=1)continue;let[X,Y]=es&&f>=1?[0,0]:[(w.pos[0]-c.x)*c.e,(w.pos[1]-c.y)*c.e];const a=w.roto?w.roto/40:0;let R=c.e*(1+(w.pal||0)*.06);
      if(!es&&(Math.abs(X)>this.w/2+R*2||Math.abs(Y)>this.h/2+R*2))continue;
      const cx=(this.w/2+X)*D,cyy=(this.h/2+Y)*D,e=(w.aro&&w.aro!=='nada'&&m<.01?2.1:1.2)*R*D;if(es&&m>0)g.scissor(0,0,this.cg.width,this.cg.height);else g.scissor(Math.floor(cx-e),Math.floor(cyy-e),Math.ceil(e*2),Math.ceil(e*2));
      const t=this.textura(w),A=TIPOS[w.tipo].atm;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t.c);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,t.a);if(t.l){g.activeTexture(g.TEXTURE8);g.bindTexture(g.TEXTURE_2D,t.l)}
      g.uniform2f(u('uC'),cx,cyy);g.uniform1f(u('uR'),R*D);g.uniform1f(u('uM'),es?m:0);g.uniform1f(u('uLon'),es?c.lon%6.28318:(T*.05+w.id*1.7)%6.28318);g.uniform1f(u('uLat'),es?c.lat:.25);g.uniform1f(u('uMar'),w.mar/255);
      g.uniform1f(u('uNub'),w.tipo==='roca'?0:this.nubes*(w.tipo==='blanco'&&!(w.m.verde>0)?.75:1));g.uniform1f(u('uBor'),this.lente>1?0:1);g.uniform1f(u('uAro'),AROS.indexOf(w.aro||'nada'));g.uniform1f(u('uVivo'),1-a);g.uniform3f(u('uAtm'),...A);
      const s=es?[lim(-w.pos[0]*.5-.45,-.8,.6),lim(-w.pos[1]*.3+.45,-.4,.7)]:[-w.pos[0]*.3-.2,-w.pos[1]*.3+.2];g.uniform2f(u('uSol'),s[0],s[1]);g.drawArrays(g.TRIANGLES,0,3)}
    g.disable(g.SCISSOR_TEST);if(V){if(m>=1&&!papel&&this.lente<2)this.motas(foco,V.c,V.S);this.acabado(V,c3,m,papel,dt)}
    const x=this.x;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,this.w,this.h);x.imageSmoothingEnabled=false;
    if(foco&&m>=1)this.vida(U,foco,dt,cursor);else{foco&&(foco.fx=null);this.rotulos(U,f);if(cursor&&foco&&f>=.6)this.cursor(cursor)}
    if(U.fx?.length){U.fx=U.fx.filter(q=>(q.t+=dt*.35)<1);if(m<1)for(const q of U.fx){const a=U.mundos.find(w=>w.id===q.de),b=U.mundos.find(w=>w.id===q.a);if(!a||!b)continue;const X=a.pos[0]+(b.pos[0]-a.pos[0])*q.t,Y=a.pos[1]+(b.pos[1]-a.pos[1])*q.t+Math.sin(q.t*3.14)*.5,px=this.w/2+(X-c.x)*c.e,py=this.h/2+(-(Y-c.y))*c.e;x.fillStyle='#17132a';x.beginPath();x.arc(px,py,5,0,7);x.fill();x.fillStyle='#ffd44d';x.beginPath();x.arc(px,py,3,0,7);x.fill()}}
    x.setTransform(1,0,0,1,0,0);
  }
  // ── luz ──
  avanzarHora(dt,atm){if(!this.ciclo||this.quieto)this.hr=.2;else this.hr=(this.hr+dt/110)%1;this.Hh=Z.hora(this.hr,atm)}
  luces(P,suelo){const g=this.g,u=P.u,H=this.Hh,on=this.lente<2&&['tinta','pixel','vector'].includes(this.est);if(!H)return;for(const[n,v]of[['tL',8],['tN',5],['tR',6],['tH',9],['tE',10]])g.uniform1i(u(n),v);g.activeTexture(g.TEXTURE9);g.bindTexture(g.TEXTURE_2D,this.v.H.t);g.uniform3f(u('uS3'),...H.s);g.uniform3f(u('uLz'),...H.lz);g.uniform3f(u('uAm'),...H.am);g.uniform3f(u('uHo'),...H.ho);g.uniform1f(u('uNoc'),H.noc);g.uniform1f(u('uAlba'),H.alba);g.uniform1f(u('uVol'),on?1:0)}
  lente3(P,C,rf){const g=this.g,u=P.u;g.uniform2f(u('uT2'),C.tx,C.ty);g.uniform2f(u('uFo'),2*C.F/this.w,2*C.F/this.h);g.uniform3f(u('uCam'),...C.cam);g.uniform3f(u('uR3'),...C.r);g.uniform3f(u('uU3'),...C.u);g.uniform3f(u('uD3'),...C.d);g.uniform1f(u('uZs'),this.zs);g.uniform1f(u('uBe'),C.be);g.uniform1f(u('uRf'),rf);g.uniform1f(u('uT0'),this.t%3600);g.uniform1f(u('uNi'),C.D+6);g.uniform1f(u('uMar'),this.w3.mar/255);g.uniform1i(u('tL'),8)}
  triangulo(){const g=this.g;g.bindBuffer(g.ARRAY_BUFFER,this.tri);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)}
  cieloU(U,P){const g=this.g,u=P.u,H=this.Hh,w=U.mundos[U.foco];g.uniform3f(u('uS3'),...H.sc);g.uniform3f(u('uLz'),...H.lz);g.uniform3f(u('uCe'),...H.ce);g.uniform3f(u('uHo'),...H.ho);g.uniform3f(u('uSu'),...H.su);g.uniform1f(u('uNoc'),H.noc);g.uniform1f(u('uT0'),this.t%3600);g.uniform1f(u('uCub'),w?.tipo==='roca'?2:lim(.5-((w?.hum||0)/900),.42,.6));
    // tus otros mundos se ven en el cielo de este
    const o=[],c=[];let k=0;for(const q of U.mundos){if(q===w||k>2)continue;const a=[-1.15,-2.35,.5][k];o.push(Math.cos(a),Math.sin(a),[.30,.46,.36][k],[.10,.065,.13][k]);c.push(...TIPOS[q.tipo].atm.map(v=>v*v*.9));k++}while(k++<3){o.push(0,0,1,0);c.push(0,0,0)}g.uniform4fv(u('uOt[0]'),o);g.uniform3fv(u('uOc[0]'),c)}
  // el cielo entero en una panorámica: de ahí salen los reflejos del agua y del hielo
  bakeCielo(U){const v=this.v,g=this.g;if(!this.Hh||(v.hk=(v.hk||0)+1)%10!==1)return;g.bindFramebuffer(g.FRAMEBUFFER,v.H.f);g.viewport(0,0,256,128);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.useProgram(v.C);this.triangulo();this.cieloU(U,v.C);g.uniform2f(v.C.u('uDim'),256,128);g.uniform1f(v.C.u('uPan'),1);g.drawArrays(g.TRIANGLES,0,3)}
  texturas(w){const g=this.g,t=this.textura(w);for(const[k,q]of[[0,t.c],[1,t.a],[8,t.l]]){g.activeTexture(g.TEXTURE0+k);g.bindTexture(g.TEXTURE_2D,q)}return t}
  // los dibujos de pie que caben en la ventana
  dePie(w,C){const v=this.v,g=this.g,t=this.textura(w),X0=Math.floor(C.tx),Y0=Math.floor(C.ty);if(v.dw===w.id&&Math.abs(dx(v.dx,X0))<4&&Math.abs(v.dy-Y0)<4&&this.t-v.dt<.5&&this.t>=v.dt)return;v.dw=w.id;v.dx=X0;v.dy=Y0;v.dt=this.t;const R=Math.min(74,Math.round(C.D*1.5+16)),M=14000,a=this.bd||(this.bd=new Float32Array(M*16));let n=0;
    for(let r=0;r<=R&&n<M;r++)for(let k=-r;k<=r&&n<M;k++)for(let l=0;l<(r?4:1)&&n<M;l++){if(r&&l>1&&(k===-r||k===r))continue;const X=X0+(l<2?k:l===2?-r:r),Y=Y0+(l<2?(l?r:-r):k);if(Y<0||Y>=AL||(X-C.tx)**2+(Y-C.ty)**2>R*R)continue;const d=t.d[ix(X,Y)];if(!DEPIE(d))continue;for(let q=0;q<4;q++){const o=(n*4+q)*4;a[o]=X;a[o+1]=Y;a[o+2]=q;a[o+3]=d}n++}
    v.dn=n;g.bindBuffer(g.ARRAY_BUFFER,v.db);g.bufferData(g.ARRAY_BUFFER,a.subarray(0,n*16),g.DYNAMIC_DRAW)}
  // los habitantes que se ven, con su dibujo en una lámina de 256 cupos
  gentio(w,C){const v=this.v,g=this.g,T=this.t,s=C.s,M=1800,a=this.bv||(this.bv=new Float32Array(M*32)),R=(C.D*1.5+16)**2;let n=0;
    const cupo=im=>{let i=v.vm.get(im);if(i!=null)return i;if(v.vm.size>255)v.vm.clear();i=v.vm.size;v.vm.set(im,i);const c=this.lam||(this.lam=document.createElement('canvas'));c.width=c.height=32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0,32,32);g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,v.vt);g.texSubImage2D(g.TEXTURE_2D,0,i%16*32,(i>>4)*32,g.RGBA,g.UNSIGNED_BYTE,c);return i};
    const pon=(x,y,im,W,H,z,f)=>{const X=dx(C.tx,x),Y=y-C.ty;if(n>=M||X*X+Y*Y>R||y<0||y>AL)return;const i=cupo(im);for(let q=0;q<4;q++)a.set([C.tx+X,y,q,i,W,H,z,f?1:0],(n*4+q)*8);n++};
    for(let q=0;q<w.cri.length;q++){const c=w.cri[q];if(c.x0)continue;const e=w.esp[c.s],ph=((w.tick-q)%5+5)%5,k=lim((ph+(this.frac||0))/4,0,1),t=1.2*(.62+c.g[0]*.95);pon(c.px+dx(c.px,c.x)*k+.5,c.py+(c.y-c.py)*k+.5,criaturaImg(e,((T*3+q)|0)&1,c.d?1:0),t,t,e.f===3||e.f===9?.6-Math.sin(T*3+q)*.12:-t*.12,c.v)}
    const f=this.frac||0;for(const b of w.gen){if(b.x0||Math.abs(dx(C.tx,b.x))>70)continue;const v=w._V?.get(b.v);if(!v)continue;const r=w.rei[v.r],q=gesto(w,b,T);if(flota(w,b,v)){pon(b.px+dx(b.px,b.x)*f,b.py+(b.y-b.py)*f,barcoImg(w.esp[v.esp],colRei(r.c),r.ep,b.c,((T*2+b.id)|0)&1),1.25,1.25,-.12,q[5]);continue}pon(b.px+dx(b.px,b.x)*f,b.py+(b.y-b.py)*f,genteImg(w.esp[v.esp],colRei(r.c),r.ep,q[0],q[1],q[2],q[3],q[4]),.66,.77,-.05,q[5])}
    v.vn=n;g.bindBuffer(g.ARRAY_BUFFER,v.vb);g.bufferData(g.ARRAY_BUFFER,a.subarray(0,n*32),g.DYNAMIC_DRAW)}
  escena3(w,C,rf,W,H){const g=this.g,v=this.v,m=v.m;this.texturas(w);
    g.useProgram(v.T);this.luces(v.T);this.lente3(v.T,C,rf);const u=v.T.u;for(const[n,q]of[['tC',0],['tA',1],['tD',2],['tP',3],['tG',4]])g.uniform1i(u(n),q);const st=C.s<36?1:.5;g.uniform2f(u('uO'),Math.floor(C.tx),Math.floor(C.ty));g.uniform1f(u('uSt'),st);g.uniform1f(u('uFoc'),C.F*this.d);g.uniform2f(u('uDim'),W,H);g.uniform1f(u('uT'),this.t);g.uniform1i(u('uE'),ESTILOS.indexOf(this.est));g.uniform1f(u('uLente'),this.lente===1?1:0);g.uniform1f(u('uBor'),this.lente>1?0:1);g.uniform1f(u('uVivo'),1);g.uniform1f(u('uM'),1);g.uniform1f(u('uNub'),w.tipo==='roca'?0:1);g.uniform3f(u('uAtm'),...TIPOS[w.tipo].atm);g.uniform1f(u('uPl'),rf>0&&v.R?1:0);
    g.bindBuffer(g.ARRAY_BUFFER,m.b);g.vertexAttribPointer(0,2,g.SHORT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.e);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0);
    if(v.vn){const P=v.V,q=P.u;g.useProgram(P);this.luces(P);this.lente3(P,C,rf);g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,v.vt);g.uniform1i(q('tV'),7);g.uniform1f(q('uLe'),lim(1.12-C.p*.72,.2,1));g.bindBuffer(g.ARRAY_BUFFER,v.vb);g.enableVertexAttribArray(1);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,v.de);
      if(rf>0){g.uniform1f(q('uSo'),1);g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);g.depthMask(false);g.drawElements(g.TRIANGLES,v.vn*6,g.UNSIGNED_SHORT,0);g.depthMask(true);g.disable(g.BLEND)}
      g.uniform1f(q('uSo'),0);g.drawElements(g.TRIANGLES,v.vn*6,g.UNSIGNED_SHORT,0);g.disableVertexAttribArray(1)}
    if(!v.dn)return;const D=v.D,e=D.u;g.useProgram(D);this.luces(D);this.lente3(D,C,rf);g.uniform1i(e('tD'),2);g.uniform2f(e('uDim'),W,H);g.uniform1f(e('uLe'),lim(1.12-C.p*.72,.2,1));g.bindBuffer(g.ARRAY_BUFFER,v.db);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,v.de);
    if(rf>0){g.uniform1f(e('uSo'),1);g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);g.depthMask(false);g.drawElements(g.TRIANGLES,v.dn*6,g.UNSIGNED_SHORT,0);g.depthMask(true);g.disable(g.BLEND)}
    g.uniform1f(e('uSo'),0);g.drawElements(g.TRIANGLES,v.dn*6,g.UNSIGNED_SHORT,0)}
  // reflejo planar: la escena al revés, a media resolución, que luego ondula el agua
  reflejo(U,w){const v=this.v,g=this.g,C=this.C3;if(!v.T)this.armar3();this.dePie(w,C);this.gentio(w,C);if(!v.R)return;g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,v.R.f);g.viewport(0,0,v.R.w,v.R.h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);this.escena3(w,C,-1,v.R.w,v.R.h);g.disable(g.DEPTH_TEST);this.triangulo()}
  relieve(U,w,C,S){const v=this.v,g=this.g;g.disable(g.BLEND);g.clearDepth(1);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.DEPTH_TEST);g.useProgram(v.C);this.triangulo();this.cieloU(U,v.C);const u=v.C.u;g.uniform2f(u('uDim'),S.w,S.h);g.uniform1f(u('uPan'),0);g.uniform2f(u('uFo'),2*C.F/this.w,2*C.F/this.h);g.uniform3f(u('uR3'),...C.r);g.uniform3f(u('uU3'),...C.u);g.uniform3f(u('uD3'),...C.d);g.drawArrays(g.TRIANGLES,0,3);
    if(v.R){g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,v.R.t)}g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);this.escena3(w,C,1,S.w,S.h);g.disable(g.DEPTH_TEST);this.triangulo()}
  motas(w,C){if(this.quieto||C.s<9)return;const g=this.g,v=this.v,H=this.Hh,i=ix(Math.floor(C.tx),lim(Math.floor(C.ty),0,AL-1)),b=w.bio[i],T=w.tem+w.cal;
    const k=b===B.LAVA||b===B.CENIZA||w.tipo==='volcan'?3:b===B.HIELO||b===B.TUNDRA||b===B.CUMBRE||b===B.TAIGA&&T<8||w.tipo==='hielo'?2:b===B.CRISTAL||w.tipo==='cristal'?5:H.noc>.5&&b>3&&b<8||H.noc>.5&&b===B.PANTANO?1:b<3||w.tipo==='roca'?-1:0;if(k<0)return;
    const P=v.Q,u=P.u;g.useProgram(P);this.lente3(P,C,1);g.uniform1f(u('uK'),k);g.uniform3f(u('uCaja'),900/C.s,900/C.s,k===2?9:6);g.uniform1f(u('uTam'),C.F*this.d*[.10,.42,.13,.30,0,.34][k]*Math.min(1,26/C.s));g.uniform1f(u('uEm'),k===1||k===3||k===5?1:0);const l=H.lz.map((c,j)=>c+H.am[j]);g.uniform3f(u('uCp'),...(k===1?[1.5,1.5,.35]:k===3?[2,.75,.2]:k===5?[.8,1.6,1.9]:k===2?l:[l[0]*1.05,l[1]*.85,l[2]*.35]));
    g.enable(g.BLEND);g.blendFuncSeparate(g.ONE,g.ONE_MINUS_SRC_ALPHA,k===1||k===3||k===5?g.ONE:g.ZERO,g.ONE_MINUS_SRC_ALPHA);if(this.C3){g.enable(g.DEPTH_TEST);g.depthMask(false)}g.bindBuffer(g.ARRAY_BUFFER,v.pb);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.drawArrays(g.POINTS,0,v.pn);g.depthMask(true);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);this.triangulo()}
  acabado(v,C,m,papel,dt){const g=this.g,H=this.Hh,c=this.cam;g.disable(g.BLEND);const pasa=(P,o,src)=>{g.bindFramebuffer(g.FRAMEBUFFER,o?o.f:null);const W=o?o.w:this.cg.width,h=o?o.h:this.cg.height;g.viewport(0,0,W,h);g.useProgram(P);g.uniform2f(P.u('uDim'),W,h);g.activeTexture(g.TEXTURE11);g.bindTexture(g.TEXTURE_2D,src.t);g.uniform1i(P.u('tS'),11);return P.u},ya=()=>g.drawArrays(g.TRIANGLES,0,3);
    g.activeTexture(g.TEXTURE12);g.bindTexture(g.TEXTURE_2D,null);let u=pasa(v.B,v.b1,v.S);g.uniform1f(u('uEsf'),papel?0:1-m);ya();u=pasa(v.G,v.b2,v.b1);g.uniform2f(u('uDir'),1.3/v.b1.w,0);ya();u=pasa(v.G,v.b1,v.b2);g.uniform2f(u('uDir'),0,1.3/v.b1.h);ya();
    u=pasa(v.E,null,v.S);g.activeTexture(g.TEXTURE12);g.bindTexture(g.TEXTURE_2D,v.b1.t);g.uniform1i(u('tB'),12);g.activeTexture(g.TEXTURE13);g.bindTexture(g.TEXTURE_2D,v.S.z||null);g.uniform1i(u('tZ'),13);
    // cuánto corrió la cámara desde el cuadro anterior
    const a=v.an,f=!a||this.quieto||dt>.05?0:Math.min(1,.016/Math.max(.004,dt))*.55;let X=0,Y=0,E=0;if(f){const l=this.fijado();X=lim(((c.lon-a.lon)*c.e*l+(c.x-a.x)*c.e*(1-l))/this.w*f,-.05,.05);Y=lim(((c.lat-a.lat)*c.e*l+(c.y-a.y)*c.e*(1-l))/this.h*f,-.05,.05);if(C)Y*=Math.cos(C.p);E=lim(Math.log(c.e/a.e)*f*1.2,-.12,.12);if(m<.02&&Math.abs(X)<.004)X=0}v.an={...c};g.uniform3f(u('uMb'),X,Y,E);
    const vol=!papel&&this.lente<2;let sp=[0,0,0];if(C&&H){const s=H.sc,z=s[0]*C.d[0]+s[1]*C.d[1]+s[2]*C.d[2];if(z>.2){const k=C.F/z;sp=[.5+(s[0]*C.r[0]+s[1]*C.r[1])*k/this.w,.5+(s[0]*C.u[0]+s[1]*C.u[1]+s[2]*C.u[2])*k/this.h,0];const q=Math.max(Math.abs(sp[0]-.5),Math.abs(sp[1]-.5));sp[2]=(1-lim((q-.5)/.5,0,1))*(H.noc>.5?.45:1)}}g.uniform4f(u('uSp'),...sp,0);
    const n=H?(1-m):0,mz=(k)=>H&&vol?H[k].map(q=>1+(q-1)*m):[1,1,1];g.uniform3f(u('uGs'),...mz('gs'));g.uniform3f(u('uGl'),...mz('gl'));g.uniform3f(u('uLz'),...(H?H.lz:[0,0,0]));g.uniform1f(u('uHaz'),H&&vol&&!C&&H.dia?H.alba*.16*m:0);g.uniform1f(u('uAc'),vol&&this.est!=='neon'?1:0);g.uniform1f(u('uSat'),1.0);g.uniform1f(u('uHay'),C&&v.S.z?1:0);g.uniform1f(u('uT0'),this.t%3600);g.uniform1f(u('uVi'),.30);g.uniform1f(u('uPx'),Math.max(1,this.d));ya()}
  rotulos(U,f){if(f>.3||this.sinRotulos)return;const x=this.x,c=this.cam;x.textAlign='center';x.globalAlpha=1-f/.3;for(const w of U.mundos){const X=this.w/2+(w.pos[0]-c.x)*c.e,Y=this.h/2-(w.pos[1]-c.y)*c.e+c.e*1.12+15;if(X<-60||X>this.w+60||Y<0||Y>this.h+20)continue;this.letrero(w.n,X,Y,14,w===U.mundos[U.foco]?'#ffd44d':'#fff')}x.globalAlpha=1}
  letrero(t,X,Y,s,col='#fff'){const x=this.x;x.font=`900 ${s}px Londrina,Andika,system-ui,sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=Math.max(3,s*.3);x.strokeStyle='#17132a';x.strokeText(t,X,Y);x.fillStyle=col;x.fillText(t,X,Y)}
  vida(U,w,dt,cursor){
    const c3=this.C3,cola=[],sol=this.Hh&&this.lente<2&&['tinta','pixel','vector'].includes(this.est)?this.Hh:null;const x=this.x,s=this.casilla(),T=this.t,fase=(w.tick%5+(this.frac||0))/5,W=this.w,H=this.h,ve=(X,Y,m=40)=>X>-m&&X<W+m&&Y>-m&&Y<H+m,texto=this.est==='texto';
    if(s>4.5&&!texto&&!c3){const z=Math.max(9,s*1.15);
      for(let q=0;q<w.cri.length;q++){const c=w.cri[q];if(c.x0)continue;const e=w.esp[c.s],ph=((w.tick-q)%5+5)%5,k=lim((ph+(this.frac||0))/4,0,1),dX=dx(c.px,c.x);const[X,Y,pr]=this.aPantalla(c.px+dX*k+.5,c.py+(c.y-c.py)*k+.5,1);if(!ve(X,Y))continue;
        const t=pr*z*(.62+c.g[0]*.95),im=criaturaImg(e,((T*3+q)|0)&1,c.d?1:0),br=e.f===3||e.f===9?(Math.sin(T*3+q)*s*.12-s*.35)*pr:0;if(t>5)cola.push([pr,im,X,Y,t,t,.7,br,c.v])}
      // cada quien, donde de verdad está y con lo que lleva
      if(s>7){const f=this.frac||0;for(const b of w.gen){if(b.x0)continue;const[X,Y,pr]=this.aPantalla(b.px+dx(b.px,b.x)*f,b.py+(b.y-b.py)*f);if(!ve(X,Y))continue;const v=w._V?.get(b.v);if(!v)continue;const r=w.rei[v.r],q=gesto(w,b,T),g=s*.66*pr,im=genteImg(w.esp[v.esp],colRei(r.c),r.ep,q[0],q[1],q[2],q[3],q[4]);
        if(flota(w,b,v)){const z=s*1.3*pr;cola.push([pr,barcoImg(w.esp[v.esp],colRei(r.c),r.ep,b.c,((T*2+b.id)|0)&1),X,Y,z,z,.8,0,q[5]]);continue}
        cola.push([pr,im,X,Y,g,g*1.16,.862,0,q[5]])}}
    }
    this.seres(cola,sol);
    for(const n of w.nav){const[X,Y,pr]=this.aPantalla(n.x+.5,n.y+.5,1);if(!ve(X,Y))continue;const g=Math.max(7,s*.8*pr);if(n.pie){const r=w.rei[n.r],e=w.esp[r.esp];for(let k=0;k<4;k++)x.drawImage(genteImg(e,colRei(r.c),r.ep,(T*5+k|0)&1,0,k&1?6:0,0,k===3?1:0),X+(k%2-.5)*g*.9-g*.5,Y+(k>>1)*g*.5-g*1.1,g*.8,g*.93);continue}x.fillStyle='#17132a';x.fillRect(X-g*.55,Y-g*.12,g*1.1,g*.36);x.fillStyle='#8a5a3a';x.fillRect(X-g*.45,Y-g*.05,g*.9,g*.2);x.fillStyle='#17132a';x.beginPath();x.moveTo(X-g*.1,Y-g*.95);x.lineTo(X+g*.55,Y-g*.12);x.lineTo(X-g*.1,Y-g*.12);x.fill();x.fillStyle=colRei(w.rei[n.r].c);x.beginPath();x.moveTo(X-g*.02,Y-g*.75);x.lineTo(X+g*.38,Y-g*.2);x.lineTo(X-g*.02,Y-g*.2);x.fill()}
    for(const e of w.eje){const[X,Y,pr]=this.aPantalla(e.x+.5,e.y+.5,1);if(!ve(X,Y))continue;const r=w.rei[e.r],g=Math.max(8,s*.7*pr);x.fillStyle='#17132a';x.fillRect(X-1,Y-g*2.1,2,g*1.2);x.fillStyle=colRei(r.c);x.fillRect(X+1,Y-g*2.1,g*.7,g*.45)}
    if(U.sigo&&!U.sigo.fin&&U.sigo.w===w.id&&s>4&&this.nombres!==false){const q=donde(U.sigo,w,this.frac||0);if(q){const[X,Y,pr]=this.aPantalla(q[0],q[1]);if(ve(X,Y,s*3)){const r=w.rei[U.sigo.r],g=Math.max(20,s*.95*pr);x.fillStyle='#ffd44d';x.strokeStyle='#17132a';x.lineWidth=2.5;x.beginPath();x.ellipse(X,Y,g*.62,g*.26,0,0,7);x.lineWidth=6;x.strokeStyle='#17132a';x.stroke();x.lineWidth=2.5;x.strokeStyle='#ffd44d';x.stroke();this.letrero(U.sigo.n.split(' ')[0],X,Y-g*1.16,14,'#ffd44d')}}}
    // nombres y plegarias
    if(s>5&&this.nombres!==false){const o=[];for(const v of w.vil)if(s>11||w.rei[v.r].cap===v.id){const[X,Y,pr]=this.aPantalla(v.x+.5,v.y+.5,1);if(ve(X,Y)&&pr>.42)o.push([X,Y,v])}o.sort((a,b)=>b[2].p-a[2].p);const oc=[];for(const[X,Y,v]of o){const L=v.n.length*4+16,yy=Y+s*1.2+10;if(oc.some(p=>Math.abs(p[0]-X)<p[2]+L&&Math.abs(p[1]-yy)<15))continue;oc.push([X,yy,L]);const cap=w.rei[v.r].cap===v.id;this.letrero((cap?'★ ':'')+v.n,X,yy,cap?14:12,v.pes?'#b9f06a':v.sig?'#dcb8ff':'#fff')}
      if(s>11)for(const q of w.obr||[])if(q.n){const[X,Y,pr]=this.aPantalla(q.x+.5,q.y+.5,1),yy=Y+s*.7+8;if(ve(X,Y)&&pr>.42&&!oc.some(p=>Math.abs(p[0]-X)<p[2]+30&&Math.abs(p[1]-yy)<15)){oc.push([X,yy,q.n.length*4+12]);this.letrero(q.n,X,yy,11,'#ffd44d')}}}
    for(const p of w.ple){const v=w.vil.find(v=>v.id===p.v);if(!v)continue;const[X,Y0]=this.aPantalla(v.x+.5,v.y);if(!ve(X,Y0,60))continue;const Y=Y0-s*.7-(this.quieto?0:Math.abs(Math.sin(T*2.4))*4),r=17;x.fillStyle='#17132a';x.beginPath();x.ellipse(X,Y-r,r+3,r+1,0,0,7);x.moveTo(X-8,Y-6);x.lineTo(X+1,Y+8);x.lineTo(X+9,Y-7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(X,Y-r,r,r-2,0,0,7);x.moveTo(X-5,Y-6);x.lineTo(X+1,Y+3);x.lineTo(X+6,Y-7);x.fill();this.icono?.(x,p.k==='mana'?'mana':p.k,X,Y-r,20)}
    if(w.fx){for(const f of w.fx)this.fx.push({...f,t:0});w.fx=null}
    this.efectos(dt,s);
    if(cursor)this.cursor(cursor,w)
  }
  // sombra suave a los pies y encima el color de la hora
  seres(l,sol){const x=this.x;if(!l.length)return;let sb=null,ox=0,an=1;if(sol){sb=this.sb;if(!sb){sb=this.sb=document.createElement('canvas');sb.width=32;sb.height=16;const q=sb.getContext('2d'),g=q.createRadialGradient(16,16,1,16,16,15);g.addColorStop(0,'rgba(12,8,30,.62)');g.addColorStop(.55,'rgba(12,8,30,.4)');g.addColorStop(1,'rgba(12,8,30,0)');q.scale(1,.5);q.fillStyle=g;q.fillRect(0,0,32,32)}
      const s=sol.s,q=s[0];ox=-q*.34;an=1+.5*(1-s[2])}
    for(const[,im,X,Y,w,h,k,br,v]of l){if(sb){const W=w*.8*an;x.drawImage(sb,X-W/2+ox*w,Y+h*(1-k)-W*.27,W,W*.42)}if(v){x.save();x.translate(X,Y+br);x.scale(-1,1);x.drawImage(im,-w/2,-h*k,w,h);x.restore()}else x.drawImage(im,X-w/2,Y+br-h*k,w,h)}
    if(sol){const n=sol.noc,o=sol.alba*(sol.dia?1:0);x.globalCompositeOperation='source-atop';if(n>.04){x.globalAlpha=n*.52;x.fillStyle='#141a52';x.fillRect(0,0,this.w,this.h)}if(o>.05){x.globalAlpha=o*.16;x.fillStyle='#ff8a3c';x.fillRect(0,0,this.w,this.h)}x.globalAlpha=1;x.globalCompositeOperation='source-over'}}
  cursor(c){const x=this.x,s=this.casilla(),r=Math.max(9,(c.r||.6)*s);x.lineWidth=5;x.strokeStyle='#17132a';x.beginPath();x.arc(c.x,c.y,r,0,7);x.stroke();x.lineWidth=2;x.strokeStyle=c.no?'#ff5a5a':'#ffd44d';x.setLineDash([7,5]);x.beginPath();x.arc(c.x,c.y,r,0,7);x.stroke();x.setLineDash([])
    if(c.tec){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(c.x-7,c.y);x.lineTo(c.x+7,c.y);x.moveTo(c.x,c.y-7);x.lineTo(c.x,c.y+7);x.stroke()}}
  efectos(dt,s){
    const x=this.x,DUR={lluvia:.7,sol:.6,calor:.6,frio:.7,rayo:.55,bum:1.3,meteoro:1.05,senal:1.6,golpe:.35,agua:.5,otra:1.7,gracias:1.2,chispa:1,verde:.7,temblor:.9,marea:1.2,choque:.7,luz:.8,peste:1,polvo:.5,fuego:.5,subir:.3,bajar:.3,borron:1};
    if(this.fx.length>70)this.fx.splice(0,this.fx.length-70);
    this.fx=this.fx.filter(f=>{f.t+=dt;const d=DUR[f.k]||.6,q=f.t/d;if(q>=1)return 0;const[X,Y,pr]=this.aPantalla(f.x+.5,f.y+.5),R=(f.r||3)*s*pr;if(X<-R-300||X>this.w+R+300||Y<-R-300||Y>this.h+R+300)return 1;x.globalAlpha=q>.6?(1-q)/.4:1;
      const az=k=>huella(k*31+(f.x*7|0),k+(f.y*3|0));
      switch(f.k){
        case'lluvia':x.strokeStyle='#17132a';for(let l=0;l<2;l++){x.lineWidth=l?2:4.5;x.strokeStyle=l?'#7fd0ff':'#17132a';x.beginPath();for(let k=0;k<12;k++){const a=X+(az(k)*2-1)*R*.8,b=Y+(az(k+20)*2-1)*R*.7+((q*2+az(k+9))%1)*22-20;x.moveTo(a,b);x.lineTo(a-3,b+10)}x.stroke()}break;
        case'sol':case'calor':x.strokeStyle=f.k==='sol'?'#ffd44d':'#ff7a4d';x.lineWidth=3;for(let k=0;k<10;k++){const a=k*.628+q,b=R*(.5+q*.5);x.beginPath();x.moveTo(X+Math.cos(a)*b*.7,Y+Math.sin(a)*b*.7);x.lineTo(X+Math.cos(a)*b,Y+Math.sin(a)*b);x.stroke()}break;
        case'frio':x.fillStyle='#fff';for(let k=0;k<14;k++)x.fillRect(X+(az(k)*2-1)*R*.8,Y+(az(k+30)*2-1)*R*.8+q*10,3,3);break;
        case'rayo':{for(let l=0;l<2;l++){x.lineWidth=l?4:10;x.strokeStyle=l?'#fff6b0':'#17132a';x.beginPath();x.moveTo(X+(az(1)-.5)*60,Y-this.h*.7);for(let k=1;k<7;k++)x.lineTo(X+(az(k)-.5)*50*(1-k/6),Y-this.h*.7*(1-k/6));x.stroke()}this.grito('rayo',X+34,Y-26,24,q);break}
        case'meteoro':{const k=q*q,a=X+(1-k)*this.w*.5,b=Y-(1-k)*this.h*.8;x.strokeStyle='#ff7a3c';x.lineWidth=R*.5;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(a+80*(1-k)+20,b-130*(1-k)-30);x.stroke();x.fillStyle='#17132a';x.beginPath();x.arc(a,b,R*.42+4,0,7);x.fill();x.fillStyle='#ffd44d';x.beginPath();x.arc(a,b,R*.38,0,7);x.fill();x.lineCap='butt';break}
        case'bum':{const g=R*(1.1+q*1.6);for(let l=0;l<3;l++){x.fillStyle=['#17132a','#ff5a3c','#ffd44d'][l];const h=g*[1.1,1,.62][l];x.beginPath();for(let k=0;k<22;k++){const a=k*.2856,b=h*(k&1?.66:1+az(k)*.25);x.lineTo(X+Math.cos(a)*b,Y+Math.sin(a)*b)}x.fill()}this.grito('bum',X,Y+10,Math.max(26,Math.min(64,R*.9)),q);break}
        case'senal':case'luz':{for(let k=0;k<5;k++){x.strokeStyle=['#ff5a6e','#ffb23c','#fff08a','#59d6a8','#6aa8ff'][k];x.lineWidth=Math.max(3,s*.3);x.beginPath();x.arc(X,Y+R*.3,R*(1-k*.09),Math.PI,Math.PI+Math.PI*Math.min(1,q*2.4));x.stroke()}break}
        case'otra':{x.lineWidth=Math.max(3,s*.22);for(let k=0;k<3;k++){const z=(q*1.3+k*.33)%1;x.globalAlpha=1-z;x.strokeStyle=k%2?'#59d6d0':'#c58cff';x.beginPath();for(let a=0;a<=28;a++){const g=a/28*6.2832,l=R*z*(1.2+.16*Math.sin(g*7+k));x[a?'lineTo':'moveTo'](X+Math.cos(g)*l,Y+Math.sin(g)*l*.8)}x.stroke()}x.globalAlpha=1;break}
        case'golpe':{x.strokeStyle='#17132a';for(let l=0;l<2;l++){x.lineWidth=l?2:5;x.strokeStyle=l?'#ffd44d':'#17132a';x.beginPath();for(let k=0;k<5;k++){const a=k*1.2566+.4;x.moveTo(X+Math.cos(a)*s*.12,Y+Math.sin(a)*s*.12);x.lineTo(X+Math.cos(a)*s*(.2+q*.25),Y+Math.sin(a)*s*(.2+q*.25))}x.stroke()}break}
        case'agua':x.fillStyle='#7fd0ff';for(let k=0;k<7;k++)x.fillRect(X+(az(k)*2-1)*s*.5,Y+(az(k+7)-.7)*s*.6+q*8,3,4);break;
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

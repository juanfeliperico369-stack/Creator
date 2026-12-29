// Luz y volumen: materiales, cielo, relieve 3D y acabado final. La línea de cómic manda; la luz solo la acompaña.
// Todo se calcula en el equipo: ni una imagen de fuera.
export const ALZA=.05; // cuánto sube el relieve: casillas por punto de altura

// ── trozos de sombreador compartidos ──
export const COMUN=`
vec3 enc(vec3 l){return pow(clamp(l*.5,0.,1.),vec3(.4545));}
vec3 dec(vec3 c){return pow(c,vec3(2.2))*2.;}
`;
const RUIDO=`
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.55+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.17;}
`;
// uniformes y funciones que usan el suelo, los dibujos de pie y el planeta
export const LUZ=`
uniform sampler2D tL,tN,tR,tH;uniform vec3 uS3,uLz,uAm,uHo;uniform float uNoc,uVol,uAlba;
const vec2 DM=vec2(256.,128.);
vec2 pano(vec3 d){return vec2(atan(d.y,d.x)/6.28318+.5,acos(clamp(d.z,-1.,1.))/3.14159);}
float tramaL(vec2 f){return length(fract(mat2(.707,.707,-.707,.707)*f/5.)-.5);}
// tres tintas de luz y una franja de puntos entre ellas
float tintas(float l,vec2 f){float d=(tramaL(f)-.36)*.3;float a=smoothstep(.34,.4,l+d),b=smoothstep(.72,.78,l+d),c=smoothstep(1.16,1.24,l+d);return mix(.12+a*.45+b*.43+c*.22,l,.3);}
`;
// proyección propia: x al este, y al sur, z arriba
const PROY=`
uniform vec2 uT2,uFo;uniform vec3 uCam,uR3,uU3,uD3;uniform float uZs,uBe,uRf,uMar;uniform sampler2D tL;
float alz(vec2 t){return max(0.,(texture2D(tL,t/vec2(256.,128.)).a-uMar)*12.75)*uZs;}
vec4 proy(vec3 p){vec3 v=p-uCam;float w=dot(v,uD3);return vec4(dot(v,uR3)*uFo.x,dot(v,uU3)*uFo.y,(w*400.5-400.)/399.5,w);}
float curva(vec2 p){return -dot(p,p)*uBe;}
`;
export const NIEBLA=`
uniform vec3 uCam;uniform float uT0,uNi;
vec3 niebla(vec3 l,vec3 p,vec3 v,float d){float al=exp(-max(p.z,0.)*.55);float f=1.-exp(-max(0.,d-uNi)*(.0035+.0095*al*(1.+uAlba*.9)));
  vec3 q=p*.22+vec3(uT0*.05,0.,0.);f=clamp(f*(.75+.5*h3n(q)),0.,.93);vec3 c=uHo+uLz*.35*pow(max(0.,dot(-v,uS3)),6.);return mix(l,c,f);}
`;
export const VS3=`attribute vec2 a;uniform vec2 uO;uniform float uSt;varying vec2 vT;varying vec3 vP;varying float vW;${PROY}
void main(){vec2 w=uO+a*uSt;w.y=clamp(w.y,.5,127.5);vT=w;vec2 p=w-uT2;float z=alz(w);vP=vec3(p,z);gl_Position=proy(vec3(p,z*uRf+curva(p)));vW=gl_Position.w;}`;

// ── dibujos de pie: árboles, casas y rocas miran a la cámara ──
export const VSD=`attribute vec4 a;uniform float uLe,uSo;uniform vec3 uS3;varying vec3 vQ;varying vec2 vB;varying vec3 vP;varying float vW;${PROY}
float ha(vec2 p){p=fract(p*vec2(.1234,.4562));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){float k=a.w,cx=mod(a.z,2.),cy=floor(a.z*.5);bool pl=k<23.5||k>46.5&&k<54.5;vec2 b=a.xy+vec2(.5,.82);float r=ha(a.xy);if(pl)b+=vec2(r-.5,ha(a.yx)-.7)*.5;float s=pl?1.05+r*.4:1.18;
  vec2 p=b-uT2;vB=b;vec3 q;vec3 lado=uR3*(cx-.5)*s;
  if(uSo>.5){vec2 h=-uS3.xy/max(.55,uS3.z)*1.05*s*cy;vec2 l=vec2(uS3.y,-uS3.x);l=normalize(l)*(cx-.5)*s;l*=sign(dot(l,uR3.xy)*(cx-.5)+1e-4);p+=h+l;q=vec3(p,alz(b+h+l)+.04+curva(p));}
  else{vec3 up=normalize(mix(vec3(0.,0.,1.),uU3,uLe));float z=alz(b);q=vec3(p,0.)+lado+up*cy*1.5*s;q.z=(q.z+z-.05)*uRf+curva(p);if(uRf<0.)q.z=-(up.z*cy*1.5*s+z)+curva(p);}
  vQ=vec3(cx,1.-cy,k);vP=vec3(p,alz(b)+cy*(1.-uSo));gl_Position=proy(q);vW=gl_Position.w;if(uSo>.5)gl_Position.z-=.002*vW;}`;
export const FSD=`precision highp float;varying vec3 vQ,vP;varying vec2 vB;varying float vW;uniform sampler2D tD;uniform vec2 uDim;uniform float uSo,uRf;uniform vec3 uR3;
${LUZ}${COMUN}${RUIDO}
float h3n(vec3 p){return n2(p.xy+p.z*1.7);}
${NIEBLA}
vec4 de(vec2 u){vec2 q=clamp(floor(u*vec2(16.,24.)),vec2(0.),vec2(15.,23.));float k=floor(vQ.z+.5);return texture2D(tD,(vec2(mod(k,16.)*16.,floor(k/16.)*24.)+q+.5)/vec2(256.,192.));}
void main(){vec2 u=vQ.xy;float k=floor(vQ.z+.5);
  if(uSo>.5){float e=.02+.07*(1.-u.y),s=0.;s+=de(u).a*2.+de(u+vec2(e,0.)).a+de(u-vec2(e,0.)).a+de(u+vec2(0.,e)).a+de(u-vec2(0.,e)).a;s/=6.;s*=step(0.,u.x)*(1.-smoothstep(30.,55.,vW));if(s<.02)discard;gl_FragColor=vec4(0.,0.,0.,s*.27*(1.-uNoc*.45));return;}
  vec4 d=de(u);if(d.a<.5)discard;
  // lo que estorba delante de la cámara se deshace en puntos
  float ce=smoothstep(.52,.30,vW/(uNi-6.));if(ce>0.&&tramaL(gl_FragCoord.xy)>.72-ce*.8)discard;
  vec4 lz=texture2D(tL,vB/DM);vec3 alb=pow(d.rgb,vec3(2.2));float so=dot(uS3,uR3);bool tin=max(d.r,max(d.g,d.b))<.2;
  bool pl=(k>10.5&&k<17.5)||k==47.||k==48.||k==54.,casa=k>23.5&&k<46.5||k>54.5;
  // volumen del dibujo: el lado del sol se aclara, el otro cae a sombra
  float nx=(u.x-.5)*2.;float li=(.82+nx*so*.75+(.5-u.y)*.35)*mix(.35,1.,lz.r);li=tintas(li,gl_FragCoord.xy);
  vec3 l=alb*(uLz*li+uAm*(.55+.45*lz.g)*(1.-u.y*.25));
  vec3 v=normalize(uCam-vP);float tras=pow(max(0.,dot(-v,uS3)),2.);
  if(pl&&!tin)l+=alb*vec3(1.5,1.15,.25)*uLz*tras*1.1*(1.-u.y*.5);                    // la hoja deja pasar la luz
  float bo=1.-de(u+vec2(sign(so)*.0625,-.0417)).a;if(bo>.5)l+=(tin?.3:1.)*mix(vec3(.10,.26,.42),uLz*.5,.45)*(.35+tras)*mix(.4,1.,lz.r);  // filo fresco
  float cal=step(.85,d.r)*step(.7,d.g)*step(d.b,.55),tur=step(d.r,.55)*step(.75,d.g)*step(.7,d.b),em=0.;
  if(casa){l+=alb*vec3(1.6,.8,.3)*lz.b*uNoc*.55*u.y;if(cal>.5){l=mix(l,vec3(1.9,1.15,.35),uNoc);em=uNoc;}if(tur>.5){em=.25+.5*uNoc;l*=1.+uNoc;}}
  if(k==52.||k==2.){l=alb*2.;em=.9;}if(k==7.){em=.22+.3*uNoc;l*=1.2+uNoc*.6;}
  gl_FragColor=vec4(enc(niebla(l,vP,v,vW)),em*(1.-smoothstep(40.,80.,vW)));}`;

// ── habitantes: los mismos dibujos, de pie en el relieve ──
export const VSV=`attribute vec4 a,b;uniform float uLe,uSo;uniform vec3 uS3;varying vec2 vU,vB;varying vec3 vP;varying float vW,vI;${PROY}
void main(){float cx=mod(a.z,2.),cy=floor(a.z*.5);vec2 p=a.xy-uT2;float z=alz(a.xy);vec3 q;if(uSo>.5){vec2 l=(vec2(cx,cy)-.5)*b.x*vec2(1.05,.8);l=uR3.xy*l.x+normalize(uD3.xy+1e-4)*l.y-uS3.xy*b.x*.28;p+=l;q=vec3(p,alz(a.xy+l)+.06+curva(p));}
  else{vec3 up=normalize(mix(vec3(0.,0.,1.),uU3,uLe));float y=cy*b.y+b.z;q=vec3(p,0.)+uR3*(cx-.5)*b.x+up*y;q.z=uRf<0.?-(up.z*y+z)+curva(p):q.z+z+curva(p);}
  vU=vec2(b.w>.5?1.-cx:cx,1.-cy);vI=a.w;vB=a.xy;vP=vec3(p,z+cy*b.y);gl_Position=proy(q);vW=gl_Position.w;gl_Position.z-=(uSo>.5?.0015:.0006)*vW;}`;
export const FSV=`precision highp float;varying vec2 vU,vB;varying vec3 vP;varying float vW,vI;uniform sampler2D tV;uniform vec2 uDim;uniform float uSo;uniform vec3 uR3;
${LUZ}${COMUN}${RUIDO}
float h3n(vec3 p){return n2(p.xy+p.z*1.7);}
${NIEBLA}
void main(){if(uSo>.5){float s=smoothstep(.5,.12,length(vU-.5));gl_FragColor=vec4(0.,0.,0.,s*.32*(1.-uNoc*.4));return;}
  float i=floor(vI+.5);vec2 u=clamp(vU,.004,.996);vec4 d=texture2D(tV,(vec2(mod(i,16.),floor(i/16.))+u)/16.);if(d.a<.5)discard;float ce=smoothstep(.52,.30,vW/(uNi-6.));if(ce>0.&&tramaL(gl_FragCoord.xy)>.72-ce*.8)discard;
  vec4 lz=texture2D(tL,vB/DM);vec3 alb=pow(d.rgb/max(d.a,.01),vec3(2.2));float li=tintas((.9+(u.x-.5)*2.*dot(uS3,uR3)*.7+(.5-u.y)*.3)*mix(.4,1.,lz.r),gl_FragCoord.xy);
  vec3 l=alb*(uLz*li+uAm*(.6+.4*lz.g)+vec3(1.4,.7,.28)*lz.b*uNoc*.6);vec3 v=normalize(uCam-vP);gl_FragColor=vec4(enc(niebla(l,vP,v,vW)),0.);}`;

// ── cielo: dispersión, nubes con volumen, cordillera lejana y los otros mundos ──
export const FSC=`precision highp float;uniform vec2 uDim,uFo;uniform vec3 uR3,uU3,uD3,uS3,uLz,uCe,uHo,uSu;uniform float uNoc,uT0,uPan,uCub;uniform vec4 uOt[3];uniform vec3 uOc[3];
${COMUN}${RUIDO}
float dens(vec2 p,float h){float b=fb(p*1.25+h*.35);return b*1.25-.12-uCub+.19*(1.-abs(h-.35)*1.6);}
void main(){vec3 d;if(uPan>.5){vec2 v=gl_FragCoord.xy/uDim;float a=(v.x-.5)*6.28318,b=v.y*3.14159;d=vec3(cos(a)*sin(b),sin(a)*sin(b),cos(b));}
  else{vec2 v=(gl_FragCoord.xy/uDim*2.-1.)/uFo;d=normalize(uD3+uR3*v.x+uU3*v.y);}
  float z=d.z,up=max(z,0.),sd=dot(d,uS3),tr=length(fract(mat2(.8,.6,-.6,.8)*gl_FragCoord.xy/6.)-.5);
  // el aire es más grueso hacia el horizonte: azul arriba, claro abajo, y el sol lo enciende
  float g=1.-exp(-up*3.2);float gb=(floor(g*7.+(.5-tr)*.9)+.5)/7.;vec3 c=mix(uHo,uCe,clamp(mix(g,gb,.55),0.,1.));
  c+=uLz*(pow(max(sd,0.),5.)*.16+pow(max(sd,0.),48.)*.5)*exp(-up*1.1);
  float em=0.;vec2 az=vec2(atan(d.y,d.x),z);
  if(uNoc>.05&&z>0.){vec2 q=vec2(az.x*cos(z),z)*24.,k=floor(q);float r=hs(k);if(r>.72){vec2 o=fract(q)-.5-(vec2(hs(k+3.),hs(k+5.))-.5)*.6;float s=.03+.07*hs(k+9.)*(.7+.3*sin(uT0*(1.+r)+r*40.));float e=min(abs(o.x)*abs(o.y)*40.,1.)+length(o);if(e<s*3.){c+=vec3(1.,.96,.85)*uNoc*1.3;em=.35*uNoc;}}}
  for(int i=0;i<3;i++){vec4 o=uOt[i];if(o.w<=0.)continue;vec3 k=normalize(o.xyz);float a=acos(clamp(dot(d,k),-1.,1.))/o.w;if(a<1.){vec3 e=d-k;float s=dot(normalize(e+1e-4),uS3)*a;vec3 m=uOc[i]*(s>-.15-tr*.5?1.:.42)*(.45+.55*uNoc+.25);m=mix(m,uHo,.25*(1.-uNoc));c=a>.9?mix(vec3(.01,.007,.03),c,.35):m;em=0.;}}
  // el sol o la luna, redondo y con su borde de tinta
  float sa=acos(clamp(sd,-1.,1.));if(uPan<.5&&sa<.078){c=sa>.07?vec3(.012,.008,.03):uSu;em=sa>.07?0.:1.;if(uNoc>.5&&sa<.07&&hs(floor(d.xy*90.))>.8)c*=.82;}
  // nubes: se atraviesan por capas y cada capa mira cuánta nube tiene hacia el sol
  if(z>.015){float al=0.,lu=0.,bo=0.;vec2 b=d.xy/(z+.10);vec2 vi=vec2(uT0*.012,uT0*.004);
    for(int i=0;i<PASOS;i++){float h=float(i)/float(PASOS);vec2 p=b*(.62+h*.16)+vi;float e=dens(p,h);if(e>0.){float s=dens(p+uS3.xy*.16,h+.12);float a=min(1.,e*9.)*(1.-al);lu+=a*clamp(.95-s*3.4+h*.3,.12,1.15);al+=a;}else if(e>-.018)bo=max(bo,1.-al);}
    if(al>.02){lu/=al;float q=floor(lu*3.+(.5-tr)*.7)/3.;vec3 s=mix(uHo*.55+uCe*.25,uLz*.62+uHo*.42,clamp(mix(lu,q,.6),0.,1.));s+=uLz*pow(max(sd,0.),12.)*(1.-al*.5)*.7;float f=smoothstep(.012,.075,z);c=mix(c,s,al*f);em*=1.-al*f;}
    else if(bo>0.)c=mix(c,c*.55,.5*smoothstep(.1,.3,z));}
  // cordilleras lejanas, pintadas con aire de por medio
  for(int i=0;i<2;i++){float f=float(i);float h=-.012-f*.03+(.10-f*.02)*(fb(vec2(cos(az.x),sin(az.x))*(3.6+f*2.)+f*9.)*.75+abs(fb(vec2(cos(az.x),sin(az.x))*(13.+f*4.))-.5)*.7);if(z<h){vec3 m=mix(uCe*.45+vec3(.03,.02,.07),uHo,.5-f*.22);c=z>h-.003?m*.45:m*(tr<.25?1.:1.06);c=mix(c,uHo,smoothstep(.0,-.10,z));em=0.;}}
  gl_FragColor=vec4(enc(c),em);}`;

// ── partículas: polen, luciérnagas, nieve, brasas, espuma y chispas ──
export const VSP=`attribute vec4 a;uniform float uT0,uTam,uK;uniform vec3 uCaja;varying float vA;varying float vR;${PROY}
void main(){vec3 vi=uK==2.?vec3(.04,.02,-.09):uK==3.?vec3(.03,-.02,.13):uK==1.?vec3(.012,.008,.0):vec3(.05,.015,-.012);
  vec3 q=fract(a.xyz+vi*uT0*(.6+a.w)-vec3(uT2/uCaja.xy,0.));vec3 p=(q-.5)*uCaja;p.xy+=vec2(sin(uT0*(.6+a.w)+a.x*40.),cos(uT0*.7+a.y*40.))*.5;p.z=q.z*uCaja.z*max(uZs,.15)+.1;
  gl_Position=proy(vec3(p.xy,p.z+curva(p.xy)));vA=min(1.,min(q.z,1.-q.z)*6.)*(uK==1.?.35+.65*max(0.,sin(uT0*2.+a.w*50.)):1.);vR=a.w;gl_PointSize=clamp(uTam*(.6+a.w)/max(1.,gl_Position.w),2.,22.);}`;
export const FSP=`precision mediump float;varying float vA,vR;uniform vec3 uCp;uniform float uEm;${COMUN}
void main(){vec2 p=gl_PointCoord-.5;float d=abs(p.x)+abs(p.y);if(uEm>.5){float r=length(p);if(r>.5)discard;float f=smoothstep(.5,.0,r);gl_FragColor=vec4(enc(uCp*(1.+f)),1.)*vA*(d<.22?1.:f*.45);return;}
  if(d>.5)discard;vec3 c=d>.34?vec3(.09,.07,.16):enc(uCp*(.75+vR*.5));gl_FragColor=vec4(c,1.)*vA*.9;}`;

// ── acabado ──
const CAB=`precision highp float;uniform vec2 uDim;uniform sampler2D tS;${COMUN}`;
export const FSB=`${CAB}uniform float uEsf;void main(){vec2 v=gl_FragCoord.xy/uDim;vec4 s=vec4(0.);vec3 l=vec3(0.);vec2 e=.5/uDim;for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.)*e;vec4 c=texture2D(tS,v+o);vec3 k=dec(c.rgb);float m=max(k.r,max(k.g,k.b)),n=min(k.r,min(k.g,k.b));l+=k*(c.a*1.1+uEsf*max(0.,(m-n)-.62)*.7+max(0.,m-1.25)*.35);}gl_FragColor=vec4(enc(l*.25),1.);}`;
export const FSG=`${CAB}uniform vec2 uDir;void main(){vec2 v=gl_FragCoord.xy/uDim;vec3 c=dec(texture2D(tS,v).rgb)*.227;c+=(dec(texture2D(tS,v+uDir*1.385).rgb)+dec(texture2D(tS,v-uDir*1.385).rgb))*.316;c+=(dec(texture2D(tS,v+uDir*3.231).rgb)+dec(texture2D(tS,v-uDir*3.231).rgb))*.0703;gl_FragColor=vec4(enc(c),1.);}`;
export const FSF=`${CAB}uniform sampler2D tB,tZ;uniform vec3 uMb,uGs,uGl,uLz;uniform vec4 uSp;uniform float uAc,uSat,uHay,uHaz,uT0,uVi,uPx;
${RUIDO}
float pz(vec2 v){float z=texture2D(tZ,v).r*2.-1.;return 400./(400.5-z*399.5);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 v=gl_FragCoord.xy/uDim;vec2 m=uMb.xy+(v-.5)*uMb.z;vec3 c;
  // desenfoque de movimiento: solo cuando la cámara de verdad corre
  if(dot(m,m)>9e-6){c=vec3(0.);float j=hs(gl_FragCoord.xy*.013)-.5;for(int i=0;i<7;i++)c+=dec(texture2D(tS,v+m*((float(i)+j)/6.-.5)).rgb);c/=7.;}else c=dec(texture2D(tS,v).rgb);
  if(uHay>.5){float d=pz(v);if(d<120.){vec2 e=uPx/uDim;
    float a=pz(v+vec2(e.x,0.)),b=pz(v-vec2(e.x,0.)),f=pz(v+vec2(0.,e.y)),g=pz(v-vec2(0.,e.y));float ma=max(max(a,b),max(f,g));
    // el contorno de tinta sale de la profundidad: montes contra montes
    float cu=(a+b-2.*d)+(f+g-2.*d);float bo=smoothstep(.05,.1,(ma-d)/d)*step(.3,cu);c=mix(c,vec3(.012,.008,.03),bo*.85*(1.-smoothstep(28.,75.,d)));
#if NIV>1
    float o=0.;for(int i=0;i<6;i++){float t=float(i)*1.047+hs(gl_FragCoord.xy*.017)*1.;float k=pz(v+vec2(cos(t),sin(t))*uPx*9./uDim*clamp(18./d,.4,2.));float h=d-k;o+=step(.12,h)*(1.-smoothstep(.6,2.2,h));}c*=1.-o/6.*.38*(1.-smoothstep(30.,60.,d));
#endif
  }}
  vec3 bl=dec(texture2D(tB,v).rgb);c+=bl*.85;
  // luz volumétrica: haces desde el sol visible, o a través de las nubes si se mira desde arriba
  if(uSp.z>.01){vec2 s=(uSp.xy-v)/14.;vec3 r=vec3(0.);vec2 q=v+s*hs(gl_FragCoord.xy*.011);float w=1.;for(int i=0;i<13;i++){r+=dec(texture2D(tB,q).rgb)*w;q+=s;w*=.93;}c+=r*.05*uSp.z;}
  if(uHaz>.01){vec2 q=gl_FragCoord.xy/uDim.y;float x=dot(q,vec2(.86,.5));float h=smoothstep(.45,.8,n2(vec2(x*7.+uT0*.03,uT0*.05))*.65+n2(vec2(x*19.-uT0*.04,3.))*.35);c+=uLz*h*uHaz*(.35+.65*v.y);}
  if(uAc>.5){c=aces(c*.82)/.90;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uSat);
    // etalonaje: un tinte para la sombra y otro para la luz, según la hora
    c=c*mix(uGs,uGl,smoothstep(.02,.55,l));vec2 q=(v-.5)*1.15;c*=1.-uVi*dot(q,q);}
  c=pow(clamp(c,0.,1.),vec3(.4545));c+=(hs(gl_FragCoord.xy*.0131)-.5)/170.;gl_FragColor=vec4(c,1.);}`;

// ── materiales: normal (x,y), rugosidad y oclusión, en un mosaico que se repite ──
export function material(roca){const N=128,h=new Float32Array(N*N),s=(roca?91:17),rn=(x,y,k)=>{const v=Math.sin((x*127.1+y*311.7+k*74.7+s)*1.0)*43758.5453;return v-Math.floor(v)};
  const val=(x,y,p,k)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(i,j)=>rn(((X+i)%p+p)%p,((Y+j)%p+p)%p,k);return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=0,m=.5;for(let o=0;o<4;o++){const p=(roca?4:6)<<o;let v=val(x/N*p,y/N*p,p,o);if(roca)v=1-Math.abs(v*2-1);a+=v*m;m*=.5}h[y*N+x]=a}
  const d=new Uint8Array(N*N*4),g=(x,y)=>h[((y+N)%N)*N+(x+N)%N],F=roca?5:3.4,c=v=>v<0?0:v>255?255:v;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=(y*N+x)*4,a=g(x,y),me=(g(x-3,y)+g(x+3,y)+g(x,y-3)+g(x,y+3))/4;d[q]=c(128+(g(x-1,y)-g(x+1,y))*F*127);d[q+1]=c(128+(g(x,y-1)-g(x,y+1))*F*127);d[q+2]=c((roca?.45+a*.5:.6+(1-a)*.4)*255);d[q+3]=c((1-Math.max(0,me-a)*(roca?5:4))*255)}
  return d}

// ── la hora ──
const mez=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),li=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
const DIA={ce:[.035,.19,.72],ho:[.50,.80,1.02],lz:[.86,.80,.68],am:[.30,.34,.44],su:[2,1.55,.42],gs:[.97,.97,1.05],gl:[1.03,1.01,.97]},
  ORO={ce:[.13,.10,.46],ho:[1.45,.46,.20],lz:[1.15,.60,.30],am:[.42,.34,.52],su:[2,1.0,.25],gs:[.95,.90,1.12],gl:[1.09,1.0,.90]},
  NOC={ce:[.016,.018,.075],ho:[.075,.085,.24],lz:[.20,.25,.40],am:[.12,.135,.25],su:[1.5,1.55,1.8],gs:[.88,.92,1.16],gl:[.97,.99,1.06]};
export function hora(f,atm){ // f: 0 amanece, .31 mediodía, .62 anochece
  const dia=f<.62,a=dia?f/.62*Math.PI:(f-.62)/.38*Math.PI,al=Math.sin(a),v=[Math.cos(a),-1.05,.05+1.7*al],n=Math.hypot(...v),sc=v.map(q=>q/n),h=[v[0],v[1],Math.max(v[2],.62)],n2=Math.hypot(...h),s=h.map(q=>q/n2);
  const cr=dia?li(0,.5,al):0,nc=dia?1-li(0,.10,al):li(0,.22,al),r={s,sc};for(const k in DIA)r[k]=dia?mez(ORO[k],DIA[k],cr):mez(ORO[k],NOC[k],nc);
  // al cambiar de sol a luna la luz se apaga un instante para que nada salte
  const pu=li(0,.09,al)*.75+.25;r.lz=r.lz.map(q=>q*pu);r.noc=dia?(1-li(0,.10,al))*.5:.5+.5*li(0,.22,al);r.alba=dia?1-li(.05,.6,al):.35*(1-li(0,.3,al));r.dia=dia;
  const m=atm.map(q=>q*1.05);for(const[k,q]of[['ce',.25],['ho',.20]])r[k]=r[k].map((c,i)=>c*(1-q+q*(.35+m[i])));return r}

// ── herramientas de dibujo ──
export const lienzoGL=(g,w,h,prof,zt)=>{const f=g.createFramebuffer(),t=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);const p=(k,v)=>g.texParameteri(g.TEXTURE_2D,k,v);p(g.TEXTURE_MIN_FILTER,g.LINEAR);p(g.TEXTURE_MAG_FILTER,g.LINEAR);p(g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);p(g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);const o={f,t,w,h};
  if(prof){if(zt){o.z=g.createTexture();g.bindTexture(g.TEXTURE_2D,o.z);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT,w,h,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);p(g.TEXTURE_MIN_FILTER,g.NEAREST);p(g.TEXTURE_MAG_FILTER,g.NEAREST);p(g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);p(g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,o.z,0)}
    else{o.r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,o.r);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,o.r)}}
  o.ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;g.bindFramebuffer(g.FRAMEBUFFER,null);return o};
export const soltarGL=(g,o)=>{if(!o)return;g.deleteFramebuffer(o.f);g.deleteTexture(o.t);if(o.z)g.deleteTexture(o.z);if(o.r)g.deleteRenderbuffer(o.r)};
// malla del relieve: una rejilla que siempre acompaña a la cámara
export function malla(g,n){const v=new Int16Array((n+1)*(n+1)*2),i=new Uint16Array(n*n*6);let k=0;for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){v[k++]=x-n/2;v[k++]=y-n/2}k=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=y*(n+1)+x;i[k++]=a;i[k++]=a+1;i[k++]=a+n+1;i[k++]=a+1;i[k++]=a+n+2;i[k++]=a+n+1}
  const b=g.createBuffer(),e=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,i,g.STATIC_DRAW);return{b,e,n:i.length}}

// Lo que se ve en cada casilla. Lo usan el dibujo y la gente: se tala el árbol que está ahí, no otro.
import{huella}from'./azar.js';
import{O,B}from'./mundo.js';
export const DECO={PASTO:9,PASTO2:10,ARBOL:11,ARBOL2:12,PINO:13,PALMA:14,ACACIA:15,CACTUS:16,JUNCO:17,MONTE:18,CUMBRE:19,ROCA:20,OLA:21,TEMPANO:22,FLOR:23,MATA:47,PINO2:48,MONTE2:49,CORAL:50,GRIETA:51,FUEGO:52,TINTA:53,SELVA:54};
export const ARBOLES=new Set([DECO.ARBOL,DECO.ARBOL2,DECO.PINO,DECO.PINO2,DECO.PALMA,DECO.ACACIA,DECO.SELVA]),ROCAS=new Set([DECO.ROCA,DECO.MONTE,DECO.MONTE2,DECO.CUMBRE,O.CRATER,O.RUINA]);
export function dibujoDe(w,i,x,y){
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

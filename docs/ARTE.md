# Arte y sonido

**Idea:** una página de cómic que se está dibujando sola. El blanco es la nada; el negro del Borrón, el olvido.

- **Línea:** contorno de tinta `#17132A`, grueso y desigual. Tramas de puntos para la sombra.
- **Colores:** noche `#131028`, sol `#FFD44D`, papel `#F3EFFE`, turquesa `#59D6D0`, naranja `#FF7A3C`. El amarillo es para lo que se puede tocar o celebrar.
- **Letras:** Londrina Solid para títulos y Andika para leer (se diseñó para quien aprende a leer). Japonés, chino e hindi usan las del sistema.
- **Paneles:** esquinas cortadas en diagonal, sin sombras difusas ni degradados decorativos.
- **Onomatopeyas** para lo grande, en el idioma del jugador.

| Estilo | Qué cambia |
|---|---|
| Tinta | El principal: color plano, línea y trama |
| Píxel | Casillas y paleta corta |
| Pergamino | Mapa antiguo |
| Grabado | Rayas en blanco y negro |
| Neón | Curvas de nivel encendidas |
| Plano | Vectorial, sin trama |
| Texto | El mundo hecho de letras |

## Luz y volumen (1.2.0)

**Regla:** la línea manda y la luz acompaña. La luz cae en tres tintas con puntos de imprenta entre una y otra, nunca en degradado liso. Todo se calcula en el equipo; no hay fotos ni texturas de fuera.

| Recurso | Cómo se usa aquí | Nivel |
|---|---|---|
| Ruido procedural | Suelo, nubes, niebla, agua y cordilleras | Liviano |
| Mapas de normales y de rugosidad, texturas PBR | Dos materiales (tierra y roca) con normal, rugosidad y oclusión; brillo según lo pulido de cada terreno | Liviano |
| Oclusión ambiental | Por casilla, con árboles y casas; en 3D, además por profundidad | Liviano / Fino |
| Cielo HDRI y paisaje panorámico | El cielo se pinta en una panorámica de 360° que ilumina el agua y el hielo; dos cordilleras y tus otros mundos al fondo | Liviano |
| Sombras direccionales suaves | Siguen al sol y a la luna; las nubes también dan sombra | Liviano |
| Reflejos planares | La escena se dibuja al revés y el agua la ondula (3D) | Fino |
| Dispersión subsuperficial | Aproximada: hojas a contraluz, hielo, nieve, cristal y arena | Liviano |
| Partículas | Polen, luciérnagas, nieve, brasas y chispas, según el lugar y la hora | Liviano |
| Luz volumétrica, día y noche | Haces desde el sol; un día dura 110 segundos | Liviano |
| Desenfoque de movimiento | Solo cuando corre la cámara; se apaga con «Menos movimiento» | Liviano |
| Etalonaje y tonos ACES | Un tinte para la sombra y otro para la luz según la hora | Liviano |
| Geometría procedural | El relieve 3D sale del mapa de alturas y se curva como el planeta | Liviano |
| Dispersión atmosférica | Borde del planeta, terminador naranja y horizonte | Liviano |
| Nubes volumétricas | Por capas, con luz propia hacia el sol y borde de tinta | Liviano (4 capas) / Fino (7) |
| Cáustica | Red de luz en el agua baja | Liviano |
| Luz de borde fresco | Filo azul en árboles, casas y noche del planeta | Liviano |
| Niebla volumétrica | Se queda en los valles; más densa al amanecer | Liviano |
| Resplandor emisivo | Ventanas, lava, fuego, cristal, sol y estrellas | Liviano |

**No se aplica** a Pergamino, Grabado y Texto: son papel, y la luz les quitaría su gracia. Neón solo recibe resplandor.

**Nona:** baja, chal, gafas redondas, libreta. Nunca señala con el dedo.

**Sonido:** todo se genera en el equipo. La música cambia con la época y el ánimo del mundo; cada poder tiene su efecto.

**Origen:** los dibujos, íconos, viñetas y sonidos se hicieron por código para este juego. No hay imágenes ni música de terceros; solo las dos letras, con licencia SIL OFL.

**Por mejorar:** más formas de edificio por especie, animación al caminar de cerca, retratos de líderes y contorno de letra en japonés, chino e hindi.

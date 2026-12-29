# Biblia de God of the Existence

## La idea
Eres un dios recién nacido. Todo lo que haces se vuelve la religión de alguien. El juego no te dice si fuiste bueno: te muestra lo que escribieron. La historia está en `HISTORIA.md`.

## Un minuto de juego
Escoges un poder → tocas el mundo → gastas Aliento → el mundo responde → un pueblo lo interpreta → te pide algo o escribe un mandamiento → decides si contestas.

## Las piezas

| Pieza | Regla |
|---|---|
| **Tiempo** | 10 latidos son 1 año. Se puede pausar y actuar en pausa |
| **Mapa** | 256 × 128 casillas por mundo, unidas de este a oeste. Hasta 9 mundos |
| **Tipos de mundo** | 11: blanco, templado, océano, selva, desierto, violeta, cristal, volcán, roca, hielo, tóxico |
| **Leyes** | Evolución, Fe, Guerra, Magia, Ciencia, Desastres, Hambre, Vejez y Borrón. Cada mundo tiene las suyas |
| **Vida** | 15 especies de partida. Nueve genes: tamaño, velocidad, dieta, temperatura, agua, cría, mente, tono y defensa. Mutan poco a poco y, a veces, un hijo sale muy distinto y abre una rama. Las especies raras crían más y las muy numerosas, menos |
| **Mente** | Una especie con mente alta puede despertar y fundar aldeas; no solo la humana |
| **Pueblos** | Hasta 90 por mundo. Crecen, enferman, se rebelan y se arruinan |
| **Reinos** | Nacen por fundación o rebelión. Guerra, paz, alianza y unión |
| **Épocas** | Fuego, Siembra, Bronce, Hierro, Imprenta, Vapor, Átomo, Red y Estrellas. Con magia: Runas, Torres, Éter, Espejos y Portales |
| **Clima propio** | Desde Vapor, la industria calienta el mundo. Se puede bajar con bosque |
| **Fe** | Temor, gratitud y duda. De ahí salen los mandamientos |
| **Plegarias** | Lluvia, comida, salud, paz o señal. Se atienden usando el poder cerca |
| **Colonias** | Un reino en la última época puede llegar a otro mundo tuyo |
| **Borrón** | Olvido. Solo la Luz lo limpia |
| **Seguir a una persona** | En la ficha de un pueblo, «Conocer a alguien». Una a la vez. Su vida dura de 52 a 89 años y se escribe con lo que pasa y con lo que haces cerca. Al morir se puede seguir a su descendencia |
| **Obras** | Cada reino a menos de 11 casillas decide qué es: la adora (fe), la teme (temor, menos ánimo), la usa (crece), la estudia (inventa) o la quiere tumbar. Depende de su carácter, su época y cómo te ve. La lectura puede cambiar con las generaciones |
| **Tumbar una obra** | Avisan 24 años antes. Un acto tuyo cerca les cambia la idea. Si otro reino la adoraba, se enemistan |
| **Efectos propios** | El puente deja pasar animales y acerca a los reinos que lo comparten. La muralla defiende y frena animales. El faro saca más barcos |
| **Ruinas** | Al tocarlas se lee qué pueblo hubo, de quién y qué lo acabó |
| **Planetas por archivo** | `.planeta`: se guarda desde la ficha del mundo y se abre desde Mundos |
| **Vista 3D** | Botón 3D: desde arriba, inclinada y a ras de horizonte. Los poderes funcionan igual. No está en Pergamino, Grabado ni Texto |
| **Día y noche** | Un día dura 110 segundos. Es solo visual; se apaga en Ajustes |
| **Crónica** | Todo lo importante queda escrito y se exporta como libro |

### La gente (1.4)
Nada de lo que ves es adorno. Cada figura representa a un grupo de personas y vive así:
- **Oficios:** siembra, corta leña, pica piedra, construye, caza, pesca, comercia, vigila y cuida el templo. Cada pueblo reparte los oficios según lo que le falta.
- **Comida:** sale de un campo, un animal o la orilla, y llega cargada al granero. Si el granero se vacía, hay hambre y muere gente.
- **Obras:** primero estacas, luego material cargado a mano, luego martillazos. Sin leña ni piedra no hay casa.
- **Huellas:** quedan tocones donde talaron, campos donde sembraron y caminos donde pasan mucho.
- **Peligros:** el fuego quema cosechas y casas de madera, y los vecinos corren a apagarlo. Las fieras con hambre atacan.
- **Guerra:** van los adultos del pueblo, que dejan de trabajar. Gana quien queda en pie.
- **Tocar a alguien** muestra su nombre, oficio, tarea, carga y salud, y deja seguir su vida.

### Metal, mar y rebaños (1.5)
- **Metal:** sale de vetas en montes y yermos. Cada una tiene una cantidad fija; al acabarse deja un hueco. Volcanes y meteoros traen más.
- **Para qué sirve:** cosechar un poco más, construir más rápido y pelear mejor. Desde el bronce, un reino sin metal riñe más con el vecino que sí lo tiene.
- **Barcos:** un pueblo con costa levanta un muelle. Sus comerciantes llevan lo que sobra y traen lo que falta. Algún barco se hunde; con un faro cerca, no. En un barco también viaja la peste.
- **Rebaños:** los pastores doman animales mansos, los ordeñan y, si hay hambre, se los comen. Con los años se vuelven más mansos y lentos.
- **Fieras y manadas:** las fieras siguen el rastro y las presas huyen.

### Dioses vecinos (1.4)
Otra voz llega a los mundos poblados y hace milagros a su modo: cuida, juzga, juega o enseña. Se le puede saludar, retar, proponer un pacto o despedir.

## Poderes (36)
- **Tierra:** subir, bajar, montaña, subir el mar, bajar el mar, terremoto, volcán.
- **Clima:** lluvia, sol, calor, frío, rayo.
- **Vida:** bosque, siembra, fertilidad, curar, chispa, peste, extinguir.
- **Gente:** señal, maná, inspirar, profeta, valor, paz, discordia, luz.
- **Obras:** puente, muralla, santuario, estatua, faro.
- **Fin:** fuego, diluvio, meteoro, borrón, grieta.

Costos y radios: `src/poderes.js`. En Mundo libre el Aliento es infinito. Un poder que no afecta a nadie no se cobra.

## Avance
Cien niveles en diez temporadas; cada uno entrega algo. Hay 32 hitos. Las cinco obras se aprenden, además del premio normal, en los niveles 27, 34, 38, 44 y 59 (`EXTRA`). Después del 100 las metas se generan. **Ningún nivel empieza ganado:** si tu mundo ya pasó la meta, la meta crece (`CRECE` en `cosmos.js`); si no puede crecer, se cambia por otra, de preferencia estrenar un poder. Los destellos compran cosméticos o adelantan premios. En web y en la versión de pago todo viene abierto.

## El código

| Archivo | Hace |
|---|---|
| `src/azar.js` | Azar con semilla, nombres inventados |
| `src/mundo.js` | Capas del mapa, clima, biomas, ríos |
| `src/vida.js` | Animales, genes y especies |
| `src/pueblos.js` | Aldeas, reinos, épocas, diplomacia y fe |
| `src/poderes.js` | Los 36 poderes |
| `src/gente.js` | Cada persona: oficio, tarea, carga, comida, combate |
| `src/suelo.js` | Qué se ve en cada casilla (árbol, roca, casa) |
| `src/vecino.js` | El dios vecino y su trato contigo |
| `src/obras.js` | Lo que construyes y cómo lo lee cada reino |
| `src/historia.js` | Niveles, hitos y catálogo de premios |
| `src/cosmos.js` | El universo, las metas, guardar y abrir |
| `src/luz.js` | Materiales, cielo, relieve 3D, partículas y acabado |
| `src/persona.js` | La vida de la persona que sigues |
| `src/dibujos.js` · `iconos.js` | Dibujos hechos por código |
| `src/pintor.js` | WebGL, cámara y estilos |
| `src/sonido.js` | Música y efectos generados |
| `src/textos.js` · `src/idiomas/` | Los nueve idiomas |
| `src/app.js` | Pantallas, entrada y ciclo |

**Rendimiento:** la simulación usa como máximo unos 9 ms por cuadro. Si el equipo no alcanza, el tiempo del mundo va más lento, no el dibujo. Hay topes de aldeas y animales. Tres calidades de dibujo.

**Guardado:** IndexedDB `gote`, almacén `p`, clave `partida`, comprimido. No cambies esos nombres. Si agregas un campo, dale un valor al abrir partidas viejas.

**Canales:** `web` y `suelto` (todo abierto, sin anuncios), `gratis` (Android), `premium` (todo abierto, sin anuncios).

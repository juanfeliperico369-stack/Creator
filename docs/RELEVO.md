# Relevo · 29‑dic‑2026 · versión 1.5.0

## Prompt maestro (cópialo en la IA que siga)

> Continúas **God of the Existence**, un juego de dioses del autor OneZero, en el repositorio `Creator`. Eres la directora o el director técnico, de diseño y de publicación. Responde en español de Colombia, corto y sin rodeos.
>
> Lee en orden `PROTOCOLO-AUTOR.md`, este archivo, `docs/PEDIDOS.md`, `docs/PLAN-FASES.md`, `docs/BIBLIA.md` y la skill `creator-desarrollo`. Mira `git log` y la rama con más trabajo antes de tocar nada.
>
> **El juego:** un dios sin nombre, Nona y el Borrón. Todo lo que hace el jugador se vuelve religión. Mantén esa idea al frente de cada función nueva: si un pueblo no puede interpretarla, sobra.
>
> **Reglas que no cambian:** versiones completas, nunca demos; nada copiado; un solo HTML sin internet; los datos son del jugador; un anuncio solo al terminar un nivel; todo lo de pago también se gana jugando; nueve idiomas a la vez; no romper partidas; ninguna llave en git; rama y PR, nunca directo a `main`.
>
> **Trabaja así:** haz el siguiente punto de «Lo que sigue», comprueba con `npm run construir && npm run prueba`, juega lo que tocaste, actualiza `PEDIDOS.md`, `BITACORA.md` y este relevo, y entrega. Investiga antes de diseñar. Di con honestidad lo que no probaste. Si algo depende del autor, déjalo en `PREGUNTAS.md` y sigue con lo demás.

## Dónde quedó
**Cierre de la IA de apoyo: `docs/CIERRE-PARA-IA-CENTRAL.md`.** Empieza por ahí para verificar.

El juego está completo de principio a fin, en nueve idiomas, con página, APK y AAB firmados, y todos los documentos. La 1.4.0 está en `main` (PR 4) y en la página pública. La 1.5.0 está en la rama. El botón de Android lleva a Releases, que sigue vacío: lo debe subir el autor.

**Luz y 3D (1.2.0):** `src/luz.js` tiene los sombreadores y la hora; `src/pintor.js`, la cámara. Tres niveles (`P.luz` 0, 1, 2); con 0 se usa el dibujo clásico y también si un sombreador falla. Si el equipo va lento, baja solo.

**Obras (1.3.0):** `src/obras.js`. `poner` construye, `pulso` corre cada seis años, `leer` decide el significado, `conmover` salva la que iban a tumbar. Cada obra guarda sus casillas y su `ve` (reino → lectura). `sanar` limpia partidas ajenas. Las casillas son 55–60 del atlas.

**Gente (1.4.0):** `src/gente.js`. `w.gen` guarda a cada persona. `vivirGente` da un paso por latido, `censoGente` corre una vez al año (comer, nacer, envejecer, oficio), `decidir` escoge tarea, `paso` la ejecuta. Los pueblos tienen comida (`al`), leña (`ma`), piedra (`pi`) y una obra en curso (`site`). Una figura representa a `v.p / v.gn` personas. **Regla: nada que se vea puede ser solo dibujo.** Todas las personas se crean con `cuerpo(...)`: si le agregas un campo suelto a una, el juego se vuelve el doble de lento. `src/suelo.js` dice qué árbol o roca hay en cada casilla; lo usan el dibujo y la gente.

**Metal, barcos y rebaños (1.5.0):** `w.met` guarda las vetas (casilla → cuánto queda); `vetas` en `mundo.js` las saca a la luz. Pueblos: `me` metal, `vt` veta que explotan, `pto` muelle, `ani` animales. `ruta` busca camino por agua y lo recuerda en `w._rut`; `navega` lleva el viaje entero. Un animal con `c.d` es de ese pueblo. Buscar rutas es lo más caro: no quites la memoria.

**Dioses vecinos (1.4.0):** `src/vecino.js`. Llega solo en mundos con más de 13 pueblos y 250 años; en historia, desde el nivel 55. Sin que hagas nada convence a cerca del 28 % de los pueblos.

**Computador (1.3.1):** `escritorio/` y `tools/escritorio.mjs`. El origen `juego://existence` no se cambia nunca: ahí viven las partidas.

**Comprobado:** 45 pruebas, repartidas entre los núcleos por `pruebas/todas.mjs` (niveles, poderes, mil años en los 11 tipos de mundo, guardar y abrir, idiomas); un recorrido en navegador sin errores; la firma del APK.

**Sin comprobar:** celulares reales, Safari y iPhone, lectores de pantalla, control físico, una partida humana de los cien niveles, y las traducciones con nativos.

## Lo que sigue
1. Instalar el APK en dos celulares, uno modesto. Mirar calor, fluidez, botón atrás, guardar y abrir copia.
2. Subir el APK a Releases (el autor; desde la nube no se permite).
3. Jugar los cien niveles a mano. El jugador automático (`node pruebas/niveles.mjs 1 280 t`) ya llegó al 100 en tres partidas distintas, en 25 a 46 minutos a velocidad ×8 (una persona tardará bastante más).
4. Abrir los ejecutables en Windows y Mac reales; después, Steam (`PUBLICAR.md`).
5. Anuncios y compras, cuando existan las cuentas.
6. La primera propuesta que escoja el autor.

## Trampas conocidas
- `.hoja{opacity:.999}` en `web/estilos.css` evita un cuadro negro de Chromium sobre el mapa. No lo quites.
- `rehacerBiomas(w)` es obligatorio al crear un mundo; sin eso la población sale mal.
- La dirección `https://existence.onezero.app/` en `MainActivity.java` es interna (no existe en internet). Si cambia, se pierden las partidas guardadas en Android.
- `dist/` y los recursos de Android se generan; no se editan.
- El texto que el jugador escribe pasa por `esc()` antes de ir al HTML.

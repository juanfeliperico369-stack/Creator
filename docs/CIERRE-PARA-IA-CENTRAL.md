# Cierre para la IA central · God of the Existence · 29‑dic‑2026

La IA de apoyo de este repositorio paró aquí por pedido del autor. Este archivo dice qué hizo, qué comprobó, qué no, y qué falta. No quedó ningún trabajo a medias ni ningún cambio fuera de git en `Creator`. **No se modificó ningún otro repositorio.**

## 1. Dónde está cada cosa

| Qué | Dónde | Estado |
|---|---|---|
| 1.0.0 a 1.4.0 | `main`, PR 1 a 4 | Unidas; la página pública está en la 1.4.0 |
| 1.5.0 | Rama `claude/eager-johnson-7e9yev`, commit `6cb0335` | **Sin PR y sin unir.** Comprobación de GitHub en verde |
| Este archivo | La misma rama | Solo documentos encima de la 1.5.0 |

**Decisión que falta, del autor:** unir la 1.5.0 a `main`. Al unir, la página se publica sola con esa versión.

Los paquetes no están en git. El autor los recibió por el chat. Para confirmar que son los mismos (SHA‑256):

| Archivo | Huella |
|---|---|
| God-of-the-Existence.html | `5cb28fa2a7a955b3fcf136b440d0ccea611cc6d22a1dfd19dc38361f0f276652` |
| …-1.5.0.apk | `c82ca09002f01115cc934326554fc88052ea6faf571a0f1f5aa1de3887d6c66a` |
| …-1.5.0.aab | `d58edde3546be2c8e7e08336b95fa24524425433f56462aa5b2c90fd0d4094e0` |
| …-1.5.0-Windows.zip | `a24a481054ed893ac9be95c68f52f04b1c0e1fb58ff2eb0325f93f036722db56` |
| …-1.5.0-Mac-AppleSilicon.zip | `3147e99d8d095458003ce8312d91f7fa51444a538b85553f27d4811b4f260448` |
| …-1.5.0-Mac-Intel.zip | `2f1605b81837848ca4ac01e5ce237151043674b0d4666406f60bfd810493dd3e` |
| …-1.5.0-Linux.zip | `8375561519683130958e8bc68399dc5a37db71d7770c05f00a4a401b377c57b3` |

> **Urgente, del autor: la llave de firma de Android.** No está en git, a propósito. Va en `God-of-the-Existence-PRIVADO.zip`. El computador en la nube donde se creó se borra. El autor debe confirmar que tiene ese archivo guardado en dos sitios: sin esa llave no se puede actualizar el juego en los celulares que ya lo tengan. Detalle en `LLAVES.md`.

## 2. Qué se hizo

| Versión | Contenido | Código principal |
|---|---|---|
| 1.0.0 | Juego completo: cien niveles, mundo libre, poderes, pueblos, fe, nueve idiomas, página, Android y documentos | `src/`, `web/`, `android/` |
| 1.1.0 | Seguir a una persona, ruinas con memoria, planetas por archivo | `persona.js`, `cosmos.js` |
| 1.2.0 | Luz, día y noche, vista 3D | `luz.js`, `pintor.js` |
| 1.3.0 | Construir tú: puente, muralla, santuario, estatua y faro | `obras.js` |
| 1.3.1 | Paquetes para Windows, Mac y Linux | `escritorio/`, `tools/escritorio.mjs` |
| 1.4.0 | Gente simulada una por una; dioses vecinos; religiones que se dividen; lagos de orilla curva | `gente.js`, `suelo.js`, `vecino.js` |
| 1.5.0 | Metal en vetas que se acaban, muelles y barcos con carga, rebaños, fieras que rastrean y presas que huyen | `gente.js`, `vida.js`, `mundo.js`, `pueblos.js` |

El funcionamiento está en `BIBLIA.md`; las reglas técnicas, en `RELEVO.md`; la historia, en `BITACORA.md`.

## 3. Qué se comprobó en la 1.5.0

- **Pruebas:** 45 de 45 (`npm run prueba`).
- **Cien niveles, con jugador automático:** las semillas 1, 2 y 9 los ganan con el código final. Las semillas 3 a 8 los ganaron justo antes del último ajuste, que solo bajó la meta de mundo verde de 90 % a 80 % (y el hito, a 85 %).
- **Navegador (Chromium):** 2D, 3D y recorrido corto (`pruebas/paso.mjs`) sin errores. Ficha de pueblo, ficha de persona e hitos en los nueve idiomas a 360 px, sin desbordes.
- **Android:** el APK está firmado con la misma llave de las versiones anteriores. No se instaló en ningún equipo.

## 4. Qué NO se comprobó

- Ningún celular real, iPhone, Safari, Windows ni Mac. Solo se abrió la versión de Linux, y fue la 1.3.1.
- La verificación de la firma de los paquetes de Mac dio un error («CMS error») en la 1.3.1, y no se pudo confirmar en un Mac.
- Fluidez y calor en celular con la gente simulada. En el servidor, un mundo lleno toma menos de un milisegundo por latido; en un celular puede ser mucho más.
- Cuánto pesa la partida guardada con unas 990 personas.
- Traducciones con hablantes nativos, lectores de pantalla, control físico y una partida humana de los cien niveles.

## 5. Puntos débiles que conviene mirar

1. **Equilibrio de la fe.** Se ajustó varias veces porque algunas partidas se atascaban en los niveles 35 a 40. La causa de fondo era que un pueblo con fe menor de 30 no levantaba templo (`obras` en `pueblos.js`). Conviene correr más semillas.
2. **Fieras.** En las últimas mediciones sobrevivieron en cuatro de seis mundos. La prueba automática solo exige uno de tres.
3. **Peste por barco.** Está programada, pero no apareció en ninguna de las partidas medidas. No tiene prueba propia.
4. **Naufragios y faro.** Hubo naufragios en las mediciones; que el faro los evite no tiene prueba propia.
5. **Búsqueda de rutas por mar.** Es lo más caro del juego y depende de una memoria (`w._rut`). No quitarla.

## 6. Documentos por poner al día

- `PEDIDOS.md`: el encabezado dice «versión 1.2.0»; las filas sí llegan a la 1.5.0.
- `PREGUNTAS.md`: la última fila («construir tú») ya se cumplió.
- La skill `creator-desarrollo` llega a la 1.4.0; falta lo de metal, barcos y rebaños, que está en `RELEVO.md`.
- `God-of-the-Existence-TODO.html` y `Documentos.zip` se armaron antes de este archivo. Se rehacen con `npm run todo`.

## 7. Qué falta

**Solo puede hacerlo el autor**
- Probar en un celular y en Windows.
- Subir los archivos a Releases con la etiqueta `v1.5.0`. El botón de Android de la página lleva allá, y estaba vacío.
- Enlace de donación, y cuentas de Google Play, AdMob, Steam y Apple.
- Contestar `PREGUNTAS.md`, incluida la mudanza a un repositorio privado.

**Puede hacerlo la IA central, cuando existan esas cuentas**
- Anuncios reales, compra de US$5, productos de tienda, versión de iPhone y logros de Steam.

**Ideas sin empezar:** estaciones del año, línea del tiempo, modo aula y voz de Nona (`PROPUESTAS.md`).

## 8. Cómo verificarlo

```bash
git fetch origin && git checkout claude/eager-johnson-7e9yev
npm ci && npm run construir && npm run prueba   # alrededor de un minuto
node pruebas/paso.mjs                           # necesita Playwright y Chromium
node pruebas/niveles.mjs 1 110                  # semilla y segundos; no debe salir TOPE
```

Comparar cada pedido de `PEDIDOS.md` con el juego y corregir su estado si no coincide.

**Reglas que siguen:** rama y PR, nunca directo a `main` ni `push --force`; ninguna llave en git; no romper partidas guardadas; todo texto en los nueve idiomas; nada ajeno; un solo HTML sin internet.

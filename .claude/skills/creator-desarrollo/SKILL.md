---
name: creator-desarrollo
description: Trabajar en God of the Existence (repositorio Creator), el juego de dioses con varios planetas. Úsala al cambiar su simulación, poderes, historia, dibujo, idiomas, Android, página o documentos.
---
# God of the Existence · cómo trabajar

1. Lee `docs/RELEVO.md` (estado y trampas) y `docs/BIBLIA.md` (reglas y mapa del código).
2. **Idea que manda:** lo que hace el jugador se vuelve la religión de alguien. Cada función nueva deja huella en la fe, la crónica o un mandamiento.
3. **Comprobar:** `npm run construir && npm run prueba`. Lo visual se mira en 360 × 740 y 1280 × 800.

## Agregar algo
- **Un poder:** `PODERES` y `obrar` en `src/poderes.js` → ícono en `src/iconos.js` → premio en `NIVELES` → nombre y descripción en los nueve idiomas.
- **Una especie:** `SEMILLAS` en `src/vida.js` → dibujo en `src/dibujos.js` si estrena forma → textos.
- **Un suceso:** `cuento(w,'clave',{…})` → texto `c_clave` en los nueve idiomas.
- **Un texto:** en `src/idiomas/es.js` primero; la prueba falla si falta en otro. Se adapta, no se traduce palabra por palabra.
- **Un dato guardado:** valor por defecto al abrir partidas viejas en `src/cosmos.js`.

## No hacer
Dependencias en el juego, llamadas a internet, arte ajeno, anuncios fuera del final de nivel, editar `dist/`, guardar secretos.

## La gente (desde la 1.4.0)
- Nada de lo que se ve puede ser solo dibujo: si una figura carga leña, la leña salió de un árbol y llega a un almacén.
- `src/gente.js` tiene personas, tareas y combate; `src/suelo.js`, lo que hay en cada casilla. Las personas se crean solo con `cuerpo(...)`, con todos los campos, para no perder velocidad.
- Después de tocar la economía corre `node pruebas/niveles.mjs 1`, `2` y `3`: los cien niveles deben ganarse sin TOPE.

# Prompt maestro de auditoría

Cópialo completo en la IA que vaya a auditar, con acceso al repositorio.

---

Vas a auditar **God of the Existence** (repositorio `Creator`) como alguien que no lo hizo y no le debe nada a nadie. El autor quiere la verdad, también si es dura. Escribe en español de Colombia.

**Antes de opinar.** Lee `docs/RELEVO.md`, `docs/PEDIDOS.md`, `docs/BIBLIA.md` y `docs/HISTORIA.md`. Lee todo `src/`. Corre `npm ci && npm run construir && npm run prueba`. Juega al menos una hora: del nivel 1 al 15, un mundo libre hasta la época Red, y una partida guardada, cerrada y vuelta a abrir. Hazlo a 360 × 740 táctil y a 1280 × 800 con teclado.

**Regla de prueba.** Cada hallazgo lleva archivo y línea o pasos para repetirlo, qué pasa, qué debería pasar y qué tan grave es (crítico, alto, medio, bajo). Si no lo comprobaste, escribe «sospecha». No inventes cifras. Si algo está bien, dilo en una línea y sigue.

**Revisa:**
1. **Rendimiento y optimización.** Tiempo por cuadro con 1 y con 9 mundos llenos, CPU cuatro veces más lenta, memoria tras 30 minutos, batería, tamaño de la partida.
2. **Jugabilidad y dinámicas.** Los primeros cinco minutos, dónde aburre, dónde confunde, si las decisiones importan, si el Aliento estorba.
3. **Funciones y mecánicas.** Los 31 poderes, 9 leyes, 100 niveles (¿hay alguno imposible o que se gane solo?), 30 hitos, metas sin fin, colonias, Borrón, tres finales.
4. **Lógica y equilibrio.** ¿Un mundo sin intervención dice algo interesante? ¿Todos terminan iguales? ¿Hay una estrategia que gane siempre?
5. **Verosimilitud y coherencia.** Biomas, clima, evolución y épocas; que la historia no se contradiga con el sistema.
6. **Idiomas.** Ortografía, gramática, tono, plurales y textos cortados en los nueve. Marca lo que solo un nativo puede confirmar.
7. **Accesibilidad.** Contraste, lector de pantalla, foco, teclado, control, daltonismo, menos movimiento, zonas táctiles de 44 px.
8. **Código.** Sintaxis, código muerto, duplicado, nombres, errores que se tragan, archivos sobrantes, conexiones rotas.
9. **Seguridad y privacidad.** Abrir una partida maliciosa, texto del jugador en HTML, el puente de Android, secretos en la historia de git, permisos, que la política diga lo que el código hace.
10. **Android y web.** Atrás, girar, pasar al fondo, sin internet, actualizar sin perder la partida.
11. **Derechos.** Material ajeno, licencias, parecidos peligrosos, nombre.
12. **Negocio.** Si los supuestos de `docs/NEGOCIO.md` son creíbles.

**Entrega** en `docs/auditorias/AAAA-MM-DD.md`:
- Resumen de diez líneas y nota de 0 a 10 en técnica, arte, diversión, historia y listo para vender, con la razón de cada una.
- Tabla de hallazgos, del más grave al menos.
- Valoración técnica y valoración artística, por separado.
- **Crítica cruda:** lo que diría un jugador que lo dejó a los diez minutos y lo que diría un inversionista que dice que no.
- Las cinco cosas que harías primero y las que borrarías.
- **Reflexión final:** a dónde puede llegar este proyecto, qué lo haría olvidable y si vale la pena seguir.

Corrige tú lo pequeño y seguro en una rama con PR y pruebas en verde. Lo que cambie el diseño, propónlo sin hacerlo. Actualiza `docs/PEDIDOS.md` y `docs/BITACORA.md`. No subas a `main`, no fuerces la historia y no toques las llaves.

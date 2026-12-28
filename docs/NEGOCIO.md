# Negocio, lanzamiento y ganancias

## Modelo

| Dónde | Precio | Qué trae |
|---|---|---|
| Web | Gratis | Todo abierto, sin anuncios, donación |
| Android gratis | Gratis | Se abre jugando. Un anuncio al terminar cada nivel, nunca dentro de una partida |
| Desbloquear todo | US$5, una vez | Todo abierto y sin anuncios |
| Cosméticos | US$0,99 a 1,99 | También se ganan jugando |
| Computador | US$4,99 | Todo abierto, sin anuncios |

**El riesgo principal:** la web da gratis lo mismo que se cobra en Steam y en Android. Propuesta: que la versión de pago agregue comodidad (ejecutable, logros, guardado en la nube de la tienda, control) y no quite nada a la web. Es una decisión del autor (`PREGUNTAS.md`).

## Simulación a 12 meses, en dólares

Son tres escenarios inventados para decidir, **no un pronóstico**. No hay jugadores todavía, así que las instalaciones, las ventas y los porcentajes son supuestos. Lo normal en un juego sin publicidad ni comunidad se parece a «Baja».

| | Baja | Media | Alta |
|---|---:|---:|---:|
| Instalaciones en Android (supuesto) | 5.000 | 60.000 | 600.000 |
| Copias de pago en computador (supuesto) | 150 | 2.500 | 20.000 |
| Anuncios | 24 | 1.080 | 25.920 |
| Desbloquear todo, US$5 | 60 | 1.920 | 28.800 |
| Cosméticos | 12 | 432 | 7.200 |
| Copias de pago | 366 | 6.106 | 48.846 |
| Donaciones | 18 | 144 | 1.080 |
| **Ingreso neto** | 480 | 9.682 | 111.846 |
| Gastos | 600 | 2.500 | 15.000 |
| **Queda, antes de impuestos** | -120 | 7.182 | 96.846 |

- Se descuenta 20 % de comisión en compras y donación con 10 %; en computador, descuentos, devoluciones, impuestos de venta y 30 % de la tienda.
- La ganancia por anuncio es prudente frente a los rangos publicados (US$2,5 a 5 por mil en el mundo; Latinoamérica suele pagar menos).
- Para cambiar los números: `tools/negocio.mjs`.
- Los anuncios casi no pagan con poco público. Lo que más mueve la cuenta son las **copias de pago**, y esas dependen de las listas de deseados antes de salir.

## Costos para empezar

| Qué | Cuánto | Certeza |
|---|---|---|
| Google Play | US$25, una vez | Fuentes secundarias |
| Steam | US$100 por juego, recuperables al vender US$1.000 | Fuentes secundarias |
| Apple | US$99 al año | De memoria, por confirmar |
| Marca en Colombia, una clase | Cerca de $1.441.000 COP en 2027, en línea | Prensa; confirmar en la SIC |
| Epic | Sin comisión hasta US$1 millón por producto al año | Página de Epic |

## Lanzamiento

Sin fechas fijas: cada paso empieza cuando el anterior está estable.

1. **Semana 0.** Probar en dos celulares y publicar la web.
2. **Semanas 1 a 3.** Veinte personas desconocidas jugando. Preguntar una sola cosa: dónde dejaron de jugar. Corregir.
3. **Semanas 2 a 5.** Google Play en prueba cerrada. Una cuenta personal nueva necesita **12 personas inscritas 14 días seguidos** antes de publicar. Conviene invitar a 20.
4. **Semana 4.** Página «Próximamente» en Steam, con avance corto y capturas. No poner fecha.
5. **Semanas 6 a 16.** Un clip por semana, itch.io, correo a creadores pequeños de juegos de simulación.
6. **Cuando haya ejecutable y unas 5.000 listas de deseados** (meta propia): salir en Steam. Después Epic, Microsoft Store, GOG y Amazon.
7. **Después:** iOS, si Android funciona.

**Se cancela o se cambia** si, de cien personas que abren la web, menos de veinte llegan al nivel 5. Eso sería un problema de juego, no de publicidad. Como el juego no recoge datos, se mide viendo jugar y preguntando.

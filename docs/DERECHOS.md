# Patentes, derechos de autor y qué hacer si copian

> Orientación general, no asesoría legal. Antes de pagar un trámite o demandar, consulta a un abogado de propiedad intelectual.

## Qué protege cada cosa

| Qué | Protege | Aquí |
|---|---|---|
| Derecho de autor | Código, textos, dibujos, música, personajes | Nace al crear. El registro sirve de prueba |
| Marca | El nombre y el logo | Hay que registrarla |
| Patente | Un invento técnico nuevo | No la recomiendo aquí |
| Nada | Las ideas y las reglas de juego | «Un juego de dioses» es libre para todos, también para este |

## Patentes
- No encontré una patente que cubra este juego, ni patentes concretas de Spore o Electronic Arts sobre pasar del espacio a la superficie. **Fue una búsqueda web, no un estudio legal de libertad de operación.**
- Lo que usa el juego (planetas procedurales, acercamiento continuo, evolución con genes) está publicado desde hace años: por ejemplo, [la charla de Maxis en SIGGRAPH 2007](https://history.siggraph.org/learning/creating-spherical-worlds-by-compton-grieve-goldman-quigley-stratton-et-al). Eso ayuda, pero no descarta una patente.
- Antes de vender en Estados Unidos: buscar en Google Patents «procedural planet level of detail», «god game population simulation» y «seamless zoom planet surface», y pedir concepto a un abogado si la inversión crece.
- **¿Patentar algo propio?** En Colombia y la Comunidad Andina el programa de computador como tal no se patenta. Además, publicarlo quita novedad en muchos países.

## El nombre
No encontré otro juego llamado exactamente «God of the Existence». «God of…» es una fórmula muy usada y hay marcas famosas que empiezan así: conviene una búsqueda de antecedentes en la SIC y en la USPTO antes de invertir en publicidad. Si se rechaza, el nombre solo está en `package.json`, la portada, la página y el icono.

## Registrar en Colombia
1. **Derecho de autor, en la DNDA** ([derechodeautor.gov.co](https://www.derechodeautor.gov.co), Trámites y servicios; cuenta en registroenlinea.gov.co). Como *soporte lógico* (software), con descripción, código y material auxiliar. Aparte: la historia como obra literaria y los dibujos como obra artística. Hasta donde sé es gratuito; confírmalo en la página.
2. **Marca, en la SIC.** Clases 9 (software descargable) y 41 (entretenimiento). Según la prensa, en 2027 cuesta cerca de $1.441.000 COP la primera clase y $720.000 la adicional, en línea ([Valora Analitik](https://www.valoraanalitik.com/registrar-una-marca-sera-mas-costoso-en-colombia-estas-son-las-nuevas-tarifas-de-2027/), [tasas de la SIC](https://sedeelectronica.sic.gov.co/temas/propiedad-industrial/tasas-marcas)). Hay reducciones para algunos solicitantes: pregúntalas.
3. **Otros países:** el Convenio de Berna protege la obra sin registro. En Estados Unidos el registro ayuda si hay que demandar.

**Obra hecha con ayuda de IA.** Al registrar, di la verdad: qué concebiste, escogiste y corregiste tú, y qué se generó. En varios países solo se protege el aporte humano. Guarda tus instrucciones, versiones y decisiones: son tu prueba. Este es el punto legal más débil del proyecto y merece una consulta.

## Pruebas que ya existen
La historia de git con fechas, estos documentos y la firma del APK. No reescribas esa historia. Guarda además un ZIP con su SHA‑256 en dos lugares.

## Si alguien copia
1. **No escribas con rabia.** Guarda capturas con fecha y enlace, descarga la copia y archiva la página en web.archive.org.
2. **Compara.** Idea parecida: no hay reclamo. Mismo código, texto, dibujo o nombre: sí puede haberlo.
3. **Mensaje al responsable**, con siete días de plazo.
4. **Reclamo a la plataforma:** Google Play, Steam, GitHub, itch.io y YouTube tienen formulario de derechos de autor (DMCA). Se firma bajo juramento: un reclamo falso trae consecuencias.
5. **Marca copiada:** formulario de marcas de la tienda, con el número de registro.
6. **Si hay dinero en juego:** abogado, conciliación, y la SIC o un juez.

> Hola. Soy titular de «God of the Existence», publicado el [fecha] en [enlace]. Su publicación [enlace] reproduce [archivo, texto o imagen exactos; ver comparación]. No autoricé ese uso. Le pido retirarlo antes del [fecha] y confirmarlo por este medio. Conservo mis derechos. [Nombre]

## Lo de otros
No se usó material de juegos de referencia. Las letras son SIL OFL; esbuild, MIT, solo compila. Los guiños internos son a proyectos del mismo autor.

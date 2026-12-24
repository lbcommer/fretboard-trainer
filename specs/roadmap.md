# Mapa de especificaciones: Fretboard Trainer

Especificaciones de la app tal como es en la versión 1.4.1, sacadas del código, las pruebas y la
documentación. Siguen las plantillas de [Spec Kit](https://github.com/github/spec-kit), traducidas
al español: mismo orden de apartados y mismos identificadores (`FR-`, `SC-`, `P1`). La app se
reparte en seis partes porque cabe mal en una sola especificación.

Los principios comunes están en [`.specify/memory/constitution.md`](../.specify/memory/constitution.md).
Lo que no cuadra o está por decidir está en [`hallazgos.md`](hallazgos.md).

**Estados**: prevista · en curso · hecha

| ID | Parte | Para qué | Límite | Depende de | Estado | Especificación |
|----|-------|----------|--------|------------|--------|----------------|
| R1 | Practicar las notas | Preguntar, corregir y elegir qué se practica | No decide qué pregunta sale antes (R2) | — | hecha | [001](001-practicar-notas/spec.md) |
| R2 | Aprendizaje adaptativo | Dominio, repaso, dificultad y velocidad | No incluye cómo se muestra (R4) | R1 | hecha | [002](002-aprendizaje-adaptativo/spec.md) |
| R3 | Resultado y fallos | Cerrar la sesión y repetir lo fallado | Solo la sesión; lo acumulado es R4 | R1, R2 | hecha | [003](003-resultado-y-fallos/spec.md) |
| R4 | Progreso y constancia | Mapa de calor, objetivo, racha y datos | No cambia el dominio (R2) | R1, R2 | hecha | [004](004-progreso-y-constancia/spec.md) |
| R5 | Responder con la guitarra | Contestar en Encontrar con el micrófono | Solo Encontrar, nunca Nombrar | R1 | hecha | [005](005-responder-con-guitarra/spec.md) |
| R6 | Pantallas y navegación | Secciones, volver y ajuste al iPhone | No incluye el contenido de cada pantalla | — | hecha | [006](006-pantallas-y-navegacion/spec.md) |

## Dónde está cada parte

El código está en `index.html`. Las pruebas de `tests/e2e.js` se lanzan con `node tests/e2e.js <nombre>`.

| ID | Código | Pruebas | Sin prueba automática |
|----|--------|---------|-----------------------|
| R1 | `nextQ()`, `finish()`, `answerName()`, `answerFind()`, `anchor()`, `drawBoard()`, `renderSetup()` | e2e: `name`, `mix`, `find`, `nav` | Teclado, Estudiar, sonido, referencias, Do Re Mi |
| R2 | `rec()`, `ret()`, `weight()`, `newWeight()`, `slowFor()`, `score()`, `wpick()`, `retry` | Ninguna | Todo |
| R3 | `showResult()`, `drawResult()`, `makeFocus()`, `focusLeft()` | e2e: `result`, `focusfind` | Que un fallo nuevo reinicie la cuenta |
| R4 | `renderProg()`, `renderToday()`, `streak()`, `addPractice()`, `weekHtml()`, `hAdd()`, `hClear()` | e2e: `result` (objetivo), `nav` (borrar), `find` y `mix` (historial) | Racha entre días, cambio de objetivo, datos de versiones anteriores |
| R5 | `pitch()`, `detector()`, `heard()`, `micStart()`, `micWire()`, `micStop()` | `detector.js`, `webkit.py`; e2e: `basic`, `find`, `mix`, `denied`, `background`, `zero`, `race`, `insecure` | Guitarra e iPhone reales |
| R6 | `showTab()`, `goBack()`, `closeTop()`, `fitBoard()`, `reveal()`, `renderBoard()` | `iphone15pro.js`; e2e: `nav`, `fit`, `layout` | Girar a mitad de ejercicio, iPhone real |

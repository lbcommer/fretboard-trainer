# Hallazgos de la ingeniería inversa

Diferencias entre lo que hace la app 1.4.1, lo que dice y lo que documenta. No se ha cambiado nada
de la app.

## Por decidir

Están marcados con `[NEEDS CLARIFICATION]` en su especificación.

1. **¿Cuándo se alarga el intervalo de repaso?** (002, FR-007). `docs/teoria-del-aprendizaje.md` y el
   comentario del código dicen que cuando ya tocaba repasar, y que repetir el mismo día no cuenta. El
   código lo permite desde la mitad del intervalo (`el>=e.iv*.5` en `rec()`): con un intervalo de
   1 día, acertar 13 horas después lo sube a 2,5. Comprobado en la app.
2. **¿Qué borra «Borrar progreso»?** (004, FR-014). El aviso dice «borrarlo todo», pero se conservan
   los minutos, la racha y el récord. Comprobado en la app.
3. **¿Qué pasa al bajar el objetivo del día?** (004, FR-008). Con 5 minutos hechos y el objetivo
   bajado de 10 a 3, el día no se da por cumplido hasta la siguiente respuesta.

## Errores

4. **«Practica -2 min más para mantener tu racha».** Sale en el caso anterior si había racha y no hay
   repasos pendientes. Comprobado en la app. Se arregla junto con la decisión 3, en `renderToday()`.
5. **La prueba `mix` falla a veces** (7 de 14 ejecuciones). En los cinco fallos analizados, tocaban dos preguntas de
   Encontrar seguidas y el detector no reconoció la misma nota repetida unos 0,6 s después. Es el
   límite que ya mide `detector.js` («misma nota otra vez»), no un fallo de Mixto: la prueba usa una
   sola posición, así que depende del azar.

## Por comprobar en un iPhone

6. **El icono de la pantalla de inicio.** La página no tiene manifiesto ni la etiqueta que pide
   abrirla como app. Que yo sepa, antes de iOS 26 un icono así abre Safari, no una app aparte; y
   entonces no habría pantalla completa ni la protección frente al borrado a los 7 días que promete
   el README. No está comprobado.

## Menores

7. Si se quitan todos los trastes y se recarga, la selección vuelve a 0–12 sin avisar.
8. `land-fail.png`, en la raíz, parece una captura de depuración que se subió sin querer
   (`baebb6b`); nada la usa.
9. Las reglas de aprendizaje (002) no tienen ninguna prueba automática, y son las que más costaría
   ver romperse.

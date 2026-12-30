# Fretboard Trainer

App web para aprender las notas del mástil. Toda la app está en `index.html`, sin dependencias ni compilación. Los textos, los comentarios y los commits van en español.

## Prioridad

La experiencia tiene que ser buena sobre todo en **iPhone 15 Pro**: en Safari (393 × 659) y abierta desde el icono (393 × 852, con isla dinámica y barra inferior), en vertical y en apaisado. Diseña y comprueba ahí primero; el resto de tamaños, después.

## Forma de trabajar

1. Haz el cambio en una rama y pasa las pruebas.
2. Si cambia la app, sube el número de versión en `index.html` (`#ver`) y anótalo en `CHANGELOG.md`, donde está el criterio de numeración. Actualiza el README y `docs/` si les afecta.
3. Si cambia lo que se ve, enseña capturas en tamaño iPhone 15 Pro.
4. Fusionar en `main` publica la app en GitHub Pages (https://lbcommer.github.io/fretboard-trainer/). Pide antes el visto bueno y, después, comprueba que el despliegue ha terminado bien.

## Pruebas

- `tests/todo.sh app`: la app y el iPhone 15 Pro. Es lo habitual.
- `tests/todo.sh`: además, el detector de notas. Hace falta si se toca `pitch()`, `detector()` o la parte del micrófono.
- `tests/webkit.py`: Encontrar con guitarra en WebKitGTK, el motor de Safari. Los paquetes que necesita están en su cabecera.

Las capturas y los resultados quedan en `tests/salida/`. Ninguna prueba sustituye a un iPhone real: di qué falta por comprobar en el móvil.

## Decisiones que conviene no deshacer

- `docs/teoria-del-aprendizaje.md` explica por qué la app pregunta y puntúa como lo hace. Léelo antes de cambiar esa parte.
- El micrófono solo responde en Encontrar: en Nombrar bastaría con tocar el punto marcado, sin saber el nombre de la nota.
- En Encontrar, la página no se desplaza sola hasta la respuesta, porque daría una pista.
- El progreso está en el navegador del usuario (`diapason-v1`, `diapason-prog-v1`, `diapason-days-v1` e IndexedDB `diapason`). Un cambio de formato tiene que conservar los datos existentes.

# Fretboard Trainer

Herramienta web de una sola página para aprender las notas del diapasón de la guitarra eléctrica.

- Tres pestañas: **Practicar** (modo y Empezar), **Progreso** (última sesión, mapa de calor y semana) y **Ajustes**.
- En Practicar → **Qué practicar** eliges las notas, las cuerdas y los trastes.
- Modos: Nombrar, Encontrar, Mixto (alterna los dos anteriores), Todas, Octavas, Traste fijo y Estudiar.
- **Todas:** la app pide una nota y hay que tocarla en todos los sitios donde está, en todas las cuerdas y trastes elegidos (en una cuerda puede estar dos veces). En Ajustes eliges si se toca en cualquier orden o de 6ª a 1ª. Cada posición cuenta para el progreso como una respuesta; un toque equivocado en una cuerda cuenta como fallo de lo que falte en esa cuerda. «Mostrar» enseña lo que falta (como fallo) y hay que tocarlo para acabar. En el resultado, «Practicar los fallos» repite las notas falladas.
- **Octavas:** la app marca una nota y hay que tocarla una octava más aguda y una más grave, en las cuerdas y trastes elegidos. Tocar esa nota a la misma altura o a dos octavas cuenta como fallo, y se explica. Tras un fallo, la referencia da la forma de la octava, por ejemplo «desde la 6ª, 2 cuerdas hacia la 1ª y 2 trastes hacia el cuerpo». Funciona igual que Todas: «Mostrar», fallos por cuerda y «Practicar los fallos».
- **Traste fijo:** la app elige un traste y pregunta su nota en cada una de tus cuerdas, de 6ª a 1ª, con el teclado de notas como en Nombrar. Ayuda a ver el mástil en vertical. Un fallo hay que corregirlo antes de pasar a la cuerda siguiente.
- **Práctica adaptativa:** cada posición del mástil guarda lo bien que la dominas (acierto rápido, acierto lento o fallo; el límite de «lento» baja de 2,5 s a 1,5 s a medida que dominas cada posición). Las posiciones flojas y las nuevas salen más a menudo, y un fallo vuelve a preguntarse 2 o 3 preguntas después.
- **Repetición espaciada:** cada posición tiene un intervalo de repaso que crece con cada acierto (1, 2,5, 6, 16… días). Lo que no repasas se va olvidando en el mapa de calor, y lo que toca repasar hoy sale antes.
- **Corrección activa:** tras un fallo hay que dar la respuesta correcta para seguir.
- **Resultado:** al pulsar Terminar ves aciertos, tiempo medio y mejor racha, con los fallos marcados en el mástil. «Practicar los fallos» abre una sesión corta que acaba cuando aciertas cada uno dos veces.
- **Práctica diaria:** objetivo de minutos al día (3, 5, 10 o 15), racha de días seguidos con récord y vista de la última semana.
- **Referencias:** tras un fallo, la app relaciona la nota con referencias conocidas (cuerdas al aire, trastes 3, 5, 7 y 12): por ejemplo, «es la misma nota que la 5ª al aire; 2 trastes antes del traste 7».
- **Dificultad dosificada (regla del 85 %):** si aciertas mucho entran posiciones nuevas; si fallas más de un 25 %, se pausan hasta que consolides las que ya practicas.
- **Mapa de calor:** en Progreso, cada casilla se colorea en rojo, ámbar o verde según tu dominio, con un resumen de la última sesión y las posiciones a repasar. El progreso se guarda en el navegador y se puede borrar.
- **Teclado** (modo Nombrar): letras C D E F G A B; con alteraciones, `#` o `b` justo después. Intro o Espacio pasa a la siguiente pregunta y Esc sale del ejercicio.
- **Responder tocando la guitarra** (opcional, desactivado por defecto): en Encontrar, el micrófono reconoce la nota que tocas y la toma como respuesta. Ver [más abajo](#responder-tocando-la-guitarra).
- **Historial:** cada respuesta se guarda en el navegador (IndexedDB) para poder ajustar más adelante los parámetros del aprendizaje con datos reales.
- Notación C D E o Do Re Mi, notas naturales o con ♯/♭, y sonido opcional.
- Funciona en móvil y en pantalla grande. No tiene dependencias: abre `index.html`.

Los principios de la ciencia del aprendizaje que aplica la app, y los pendientes, están en [docs/teoria-del-aprendizaje.md](docs/teoria-del-aprendizaje.md).

## Responder tocando la guitarra

Actívalo en **Ajustes → Responder tocando la guitarra**. Al pulsar Empezar, el navegador pide permiso para el micrófono. Se puede seguir respondiendo en la pantalla.

- Toca las notas de una en una, con afinación estándar (La = 440 Hz) y mejor con sonido limpio que con distorsión.
- **Volumen:** la app se adapta al ruido de la habitación, así que en silencio oye también una eléctrica sin enchufar o un amplificador algo alejado. Con ruido de fondo, acerca el móvil. Si la barra junto al 🎤 apenas se mueve al tocar, la nota llega demasiado floja.
- **Dónde:** en Encontrar y en las preguntas de ese tipo de Mixto. Las de Nombrar se contestan en la pantalla: con la guitarra bastaría con tocar el punto marcado, sin saber cómo se llama la nota.
- **Qué vale:** la altura de esa cuerda en los trastes elegidos; si aciertas la nota pero en otra octava, la app avisa y no lo cuenta como fallo.
- El micrófono oye la altura, no la cuerda: el La del traste 5 de la 6ª suena igual que la 5ª al aire, y la app no puede distinguirlos.
- El sonido se analiza en tu dispositivo: no se graba ni se envía.
- **Hace falta https:** los navegadores solo dan acceso al micrófono en páginas `https://` (o `localhost`). En iPhone y iPad no funciona abriendo el archivo `index.html` directamente.
- **iPhone y iPad:** iOS 14.5 o posterior. Mientras escucha, la pantalla no se apaga (iOS 16.4 o posterior). Si iOS corta el audio (llamada, Siri, cambio de app), se recupera al volver; si no, basta con tocar la pantalla.

## Versiones

El número de versión aparece en pequeño al final de la pantalla de Ajustes. Los cambios de cada una están en [CHANGELOG.md](CHANGELOG.md).

## Dónde se guardan tus datos

El progreso, la racha y el historial se guardan solo en tu navegador: no se envían a ningún servidor, y cada navegador o dispositivo tiene los suyos.

**En iPhone y iPad:** Safari borra los datos de una web si no la visitas en 7 días. Para evitarlo, abre la app en Safari y elige **Compartir → Añadir a pantalla de inicio**, y úsala siempre desde ese icono: las webs añadidas a la pantalla de inicio no tienen ese borrado.

## Pruebas

`tests/todo.sh` lanza todas las pruebas (Node con Playwright, ffmpeg y curl). Los sonidos de guitarra se descargan la primera vez de [midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts) (FluidR3_GM, CC BY 3.0).

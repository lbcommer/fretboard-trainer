# Fretboard Trainer

Herramienta web de una sola página para aprender las notas del diapasón de la guitarra eléctrica.

- Elige las cuerdas y trastes con los que quieres practicar.
- Modos: Nombrar, Encontrar, Mixto (alterna los dos anteriores), Todas y Estudiar.
- **Todas:** la app pide una nota y hay que tocarla en todos los sitios donde está, en todas las cuerdas y trastes elegidos (en una cuerda puede estar dos veces). Se puede tocar en cualquier orden o de 6ª a 1ª. Cada posición cuenta para el progreso como una respuesta; un toque equivocado en una cuerda cuenta como fallo de lo que falte en esa cuerda. «Mostrar» enseña lo que falta (como fallo) y hay que tocarlo para acabar.
- **Práctica adaptativa:** cada posición del mástil guarda lo bien que la dominas (acierto rápido, acierto lento o fallo; el límite de «lento» baja de 2,5 s a 1,5 s a medida que dominas cada posición). Las posiciones flojas y las nuevas salen más a menudo, y un fallo vuelve a preguntarse 2 o 3 preguntas después.
- **Repetición espaciada:** cada posición tiene un intervalo de repaso que crece con cada acierto (1, 2,5, 6, 16… días). Lo que no repasas se va olvidando en el mapa de calor, y lo que toca repasar hoy sale antes.
- **Corrección activa:** tras un fallo hay que dar la respuesta correcta para seguir.
- **Práctica diaria:** objetivo de minutos al día (3, 5, 10 o 15), racha de días seguidos con récord y vista de la última semana.
- **Referencias:** tras un fallo, la app relaciona la nota con referencias conocidas (cuerdas al aire, trastes 3, 5, 7 y 12): por ejemplo, «es la misma nota que la 5ª al aire; 2 trastes antes del traste 7».
- **Dificultad dosificada (regla del 85 %):** si aciertas mucho entran posiciones nuevas; si fallas más de un 25 %, se pausan hasta que consolides las que ya practicas.
- **Mapa de calor:** en Opciones, cada casilla se colorea en rojo, ámbar o verde según tu dominio, con un resumen de la última sesión y las posiciones a repasar. El progreso se guarda en el navegador y se puede borrar.
- **Teclado** (modo Nombrar): letras C D E F G A B; con alteraciones, `#` o `b` justo después. Intro o Espacio pasa a la siguiente pregunta y Esc vuelve a Ajustes.
- **Historial:** cada respuesta se guarda en el navegador (IndexedDB) para poder ajustar más adelante los parámetros del aprendizaje con datos reales.
- Notación C D E o Do Re Mi, notas naturales o con ♯/♭, y sonido opcional.
- Funciona en móvil y en pantalla grande. No tiene dependencias: abre `index.html`.

Los principios de la ciencia del aprendizaje que aplica la app, y los pendientes, están en [docs/teoria-del-aprendizaje.md](docs/teoria-del-aprendizaje.md).

## Dónde se guardan tus datos

El progreso, la racha y el historial se guardan solo en tu navegador: no se envían a ningún servidor, y cada navegador o dispositivo tiene los suyos.

**En iPhone y iPad:** Safari borra los datos de una web si no la visitas en 7 días. Para evitarlo, abre la app en Safari y elige **Compartir → Añadir a pantalla de inicio**, y úsala siempre desde ese icono: las webs añadidas a la pantalla de inicio no tienen ese borrado.

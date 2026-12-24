# Especificación: Practicar las notas del mástil

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R1**.

## Escenarios de uso y pruebas

### Historia 1 - Nombrar la nota de un punto (Prioridad: P1)

La app marca un punto en el mástil y el guitarrista dice qué nota es.

**Por qué esta prioridad**: es la práctica básica; con ella sola la app ya sirve para aprender.

**Prueba independiente**: elegir Nombrar, pulsar Empezar y contestar varias preguntas.

**Escenarios de aceptación**:

1. **Dado** un punto marcado con «?», **cuando** pulsa la nota correcta con rapidez, **entonces** el punto se pone verde y sale otra pregunta a los 0,4 s, sin mensaje.
2. **Dado** un punto marcado, **cuando** acierta despacio, **entonces** ve «Correcto, pero lento», su tiempo y el tiempo objetivo durante 1,5 s, o hasta que pulsa Siguiente.
3. **Dado** un punto marcado, **cuando** falla, **entonces** ve la nota correcta y una referencia, y la app espera a que la pulse para seguir.

---

### Historia 2 - Encontrar una nota en una cuerda (Prioridad: P1)

La app da una nota y una cuerda, y el guitarrista toca el traste donde está.

**Por qué esta prioridad**: es el recuerdo contrario al de Nombrar, y el que hace falta al tocar.

**Prueba independiente**: elegir Encontrar, pulsar Empezar y tocar trastes en la cuerda indicada.

**Escenarios de aceptación**:

1. **Dado** «Encuentra C en la 5ª», **cuando** toca el traste 3 de esa cuerda, **entonces** es un acierto.
2. **Dada** una nota que está en varios trastes elegidos, **cuando** toca cualquiera de ellos, **entonces** es un acierto.
3. **Dada** una nota que coincide con la cuerda al aire, **cuando** toca la cuerda al aire, **entonces** es un acierto aunque el 0 no esté elegido.
4. **Dado** un fallo, **cuando** se corrige, **entonces** ve en rojo lo que tocó y en verde todas las posiciones válidas, y tiene que tocar una para seguir.

---

### Historia 3 - Elegir qué practicar (Prioridad: P2)

El guitarrista limita la práctica a unas notas, unas cuerdas y unos trastes.

**Por qué esta prioridad**: permite empezar por poco y ampliar, aunque la selección inicial ya sirve.

**Prueba independiente**: elegir una cuerda y un rango, y comprobar que las preguntas no salen de ahí.

**Escenarios de aceptación**:

1. **Dado** el panel «Qué practicar», **cuando** pulsa «5–9» y añade el traste 12, **entonces** el resumen dice «trastes 5–9, 12».
2. **Dado** el panel, **cuando** quita todos los trastes, **entonces** se le pide elegir al menos uno y Empezar queda desactivado.
3. **Dada** una sola cuerda elegida, **cuando** intenta quitarla, **entonces** sigue elegida.
4. **Dada** una selección, **cuando** cierra y vuelve a abrir la app, **entonces** la conserva.

---

### Historia 4 - Mezclar los dos tipos de pregunta (Prioridad: P2)

En Mixto, la app alterna preguntas de Nombrar y de Encontrar.

**Por qué esta prioridad**: mezclar refuerza los dos recuerdos, pero necesita los dos modos anteriores.

**Prueba independiente**: contestar nueve preguntas en Mixto y contar las de cada tipo.

**Escenarios de aceptación**:

1. **Dado** Mixto, **cuando** han salido dos preguntas seguidas del mismo tipo, **entonces** la siguiente es del otro.
2. **Dado** Mixto, **cuando** cambia el tipo de pregunta, **entonces** el mástil mantiene su tamaño.

---

### Historia 5 - Explorar sin preguntas (Prioridad: P3)

En Estudiar, el guitarrista ve las notas elegidas, las oye y filtra una para ver dónde se repite.

**Por qué esta prioridad**: orienta al principio, pero no es práctica de recuperación.

**Prueba independiente**: elegir Estudiar, tocar notas y filtrar una.

**Escenarios de aceptación**:

1. **Dado** Estudiar, **cuando** filtra una nota, **entonces** destaca en todas las cuerdas elegidas y las demás se atenúan.
2. **Dado** Estudiar, **cuando** toca notas y sale, **entonces** no cambian ni el progreso ni los minutos del día.

---

### Historia 6 - Contestar con el teclado (Prioridad: P3)

En un ordenador, el guitarrista contesta en Nombrar con las letras de las notas.

**Por qué esta prioridad**: da más respuestas por minuto, pero solo en ordenador.

**Prueba independiente**: completar una sesión de Nombrar sin usar el ratón.

**Escenarios de aceptación**:

1. **Dadas** solo notas naturales, **cuando** pulsa una letra de C a B, **entonces** cuenta como respuesta al momento.
2. **Dadas** notas con alteraciones, **cuando** pulsa una letra y enseguida `#` o `b`, **entonces** responde con la alterada; si no añade nada en 0,6 s, responde con la natural.
3. **Dado** un fallo sin corregir, **cuando** pulsa Intro o Espacio, **entonces** no avanza.

### Casos límite

- Si los trastes elegidos no tienen ninguna nota natural, se pregunta con las doce notas aunque esté elegido «Naturales».
- Si solo hay una posición posible, la misma pregunta se repite; si hay más, nunca sale dos veces seguidas.
- Si se quitan todos los trastes y se recarga la página, la selección vuelve a los trastes 0 a 12.
- Si el navegador no permite guardar, se puede practicar igual, sin conservar nada.
- Si no hay sonido disponible, se practica igual en silencio.

## Requisitos

### Requisitos funcionales

**Preguntas**

- **FR-001**: La app DEBE ofrecer cuatro modos: Nombrar, Encontrar, Mixto y Estudiar.
- **FR-002**: Las preguntas DEBEN salir solo de las notas, cuerdas y trastes elegidos.
- **FR-003**: En Nombrar, la app DEBE marcar una posición y ofrecer todas las notas posibles: 7 si son naturales, 12 con alteraciones.
- **FR-004**: En Encontrar, la app DEBE aceptar cualquier traste elegido de esa cuerda con la nota pedida, y siempre la cuerda al aire.
- **FR-005**: En Mixto NO DEBEN salir más de dos preguntas seguidas del mismo tipo.
- **FR-006**: Una pregunta NO DEBE repetirse justo después si hay otras posibles.

**Corrección**

- **FR-007**: La app DEBE indicar al momento si la respuesta es correcta.
- **FR-008**: Tras un acierto rápido, DEBE pasar a la siguiente pregunta a los 0,4 s sin mensaje. Tras uno lento, a los 1,5 s, con el tiempo empleado y el objetivo.
- **FR-009**: Tras un fallo, NO DEBE avanzar hasta que se dé la respuesta correcta. La corrección NO DEBE contar en las estadísticas ni en el progreso.
- **FR-010**: Solo tras un fallo, DEBE mostrar una referencia: la relación de la nota con las cuerdas al aire o con los trastes 3, 5, 7 y 12, y el aviso de que no hay nota intermedia entre Mi y Fa ni entre Si y Do cuando viene al caso.

**Selección y ajustes**

- **FR-011**: El usuario DEBE poder elegir naturales, con ♯ o con ♭; de una a seis cuerdas; y cualquier combinación de los trastes 0 a 22.
- **FR-012**: DEBE haber accesos rápidos para Todos, Ninguno, 1–12, 1–5, 5–9 y 12–22. Los que empiezan en 1 DEBEN incluir la cuerda al aire.
- **FR-013**: Sin trastes elegidos, NO DEBE poderse empezar.
- **FR-014**: El usuario DEBE poder ver los nombres como Do Re Mi o C D E, y activar o quitar el sonido.
- **FR-015**: La selección, el modo y los ajustes DEBEN conservarse entre visitas. Al principio son: Nombrar, seis cuerdas, trastes 0 a 12, naturales, C D E y con sonido.

**Durante el ejercicio**

- **FR-016**: DEBEN verse los aciertos sobre el total, la racha de aciertos y el tiempo medio.
- **FR-017**: Con sonido activado, cada respuesta en pantalla DEBE sonar a la altura de su cuerda y su traste. En Encontrar, tras un fallo DEBE sonar también la nota correcta.
- **FR-018**: En Nombrar, DEBE poderse contestar con el teclado (C D E F G A B, con `#` o `b` después), avanzar con Intro o Espacio y salir con Esc. El tiempo DEBE contarse hasta la letra, no hasta la alteración.
- **FR-019**: Estudiar DEBE mostrar las notas elegidas, hacerlas sonar al tocarlas y permitir filtrar una.

### Entidades principales

- **Selección**: notas, cuerdas y trastes sobre los que se pregunta.
- **Pregunta**: tipo (Nombrar o Encontrar), cuerda, nota pedida, traste marcado si es de Nombrar, y tiempo objetivo.
- **Posición**: una cuerda y un traste; tiene una sola nota.

## Criterios de éxito

### Resultados medibles

- **SC-001**: Desde que se abre la app, la primera pregunta está a un toque.
- **SC-002**: El 100 % de las preguntas sale de la selección.
- **SC-003**: Tras un acierto rápido, la siguiente pregunta aparece en menos de medio segundo.
- **SC-004**: Ningún fallo queda sin corregir antes de la siguiente pregunta.

## Supuestos

- La guitarra tiene seis cuerdas, hasta 22 trastes y afinación estándar (Mi La Re Sol Si Mi).
- Fuera de alcance: otras afinaciones, bajo, zurdos, acordes y escalas.
- Encontrar y Estudiar se manejan tocando la pantalla o con el ratón; no hay manejo con teclado.
- Qué pregunta sale antes y cuándo una respuesta es lenta se define en `002-aprendizaje-adaptativo`.

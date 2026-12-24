# Especificación: Responder tocando la guitarra

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R5**.

## Escenarios de uso y pruebas

### Historia 1 - Contestar en Encontrar con la guitarra (Prioridad: P1)

El guitarrista toca la nota pedida en su guitarra y la app la toma como respuesta.

**Por qué esta prioridad**: es la función en sí; practicar en el instrumento es lo que mejor se traslada a tocar.

**Prueba independiente**: activar la opción, empezar Encontrar y tocar la nota pedida.

**Escenarios de aceptación**:

1. **Dado** «Encuentra C en la 5ª», **cuando** toca esa nota, **entonces** es un acierto, y el tiempo cuenta hasta que pulsa la cuerda.
2. **Dada** la misma pregunta, **cuando** toca otra nota, **entonces** es un fallo, y puede corregirlo con la guitarra o en la pantalla.
3. **Dada** la misma pregunta, **cuando** toca un C de otra octava, **entonces** la app avisa y no cuenta fallo.
4. **Dada** una nota que sigue sonando, **cuando** sale la pregunta siguiente, **entonces** esa nota no la contesta.

---

### Historia 2 - Activarlo y entender qué falla (Prioridad: P2)

El guitarrista activa la opción, da permiso y, si algo va mal, sabe qué hacer.

**Por qué esta prioridad**: sin permiso o sin sonido la función parece rota.

**Prueba independiente**: negar el permiso, leer el aviso, concederlo y reintentar.

**Escenarios de aceptación**:

1. **Dada** la opción desactivada, **cuando** practica, **entonces** nunca se le pide el micrófono.
2. **Dado** el permiso denegado, **cuando** empieza, **entonces** ve cómo permitirlo, puede reintentar pulsando el aviso y puede contestar en la pantalla.
3. **Dada** la app abierta sin `https`, **cuando** empieza, **entonces** se le explica por qué no hay micrófono.

---

### Historia 3 - No soltar la guitarra (Prioridad: P3)

La sesión sigue aunque el móvil interrumpa el sonido o la app pase a segundo plano.

**Por qué esta prioridad**: evita reiniciar, pero solo afecta a sesiones interrumpidas.

**Prueba independiente**: cambiar de app a mitad de ejercicio, volver y tocar una nota.

**Escenarios de aceptación**:

1. **Dada** una sesión con micrófono, **cuando** cambia de app, **entonces** el micrófono se suelta; al volver, escucha de nuevo.
2. **Dado** un corte del sistema, **cuando** termina, **entonces** la app se recupera sola o al tocar la pantalla.
3. **Dada** una sesión con micrófono, **cuando** sale del ejercicio, **entonces** el micrófono se apaga.

### Casos límite

- La misma nota en otra cuerda suena igual: la app no puede distinguirla y la da por buena.
- Si suena a más de 0,4 semitonos de una nota, avisa de que se revise la afinación y no cuenta.
- El sonido de la propia app no se toma como respuesta.
- Si sale del ejercicio con el permiso pendiente, el micrófono no se queda abierto.
- Si no llega ningún sonido en 2 s, la app lo reintenta una vez; si sigue igual, avisa sin dejar de escuchar.
- El tiempo que se tarda en dar permiso no cuenta para la primera pregunta.
- Repetir la misma nota enseguida, o con mucha distorsión, puede no detectarse; hay que volver a tocarla.

## Requisitos

### Requisitos funcionales

**Respuesta**

- **FR-001**: La función DEBE ser opcional y estar desactivada al principio.
- **FR-002**: Solo DEBE responder en Encontrar y en las preguntas de ese tipo de Mixto. En Nombrar NO DEBE escucharse: bastaría con tocar el punto marcado. En Mixto DEBE indicarse qué preguntas se contestan en la pantalla.
- **FR-003**: DEBE reconocer notas sueltas de Mi grave al aire al traste 22 de la 1ª, con afinación estándar (La = 440 Hz).
- **FR-004**: Solo una nota tocada después de salir la pregunta DEBE contar.
- **FR-005**: Una nota correcta DEBE estar a la altura de esa cuerda en los trastes elegidos o al aire. En otra octava DEBE avisarse, sin contar fallo.
- **FR-006**: El tiempo DEBE medirse hasta que se toca la nota, no hasta que se reconoce.
- **FR-007**: Con la función activada, DEBE poderse seguir contestando en la pantalla.
- **FR-008**: Al contestar con la guitarra, la app NO DEBE hacer sonar la nota.
- **FR-009**: El volumen mínimo DEBE adaptarse al ruido de la habitación.

**Estado y permisos**

- **FR-010**: El permiso DEBE pedirse al empezar un ejercicio que lo use, una vez por sesión.
- **FR-011**: DEBEN verse el nivel de sonido, la última nota reconocida y, si hay un problema, qué pasa y cómo reintentar.
- **FR-012**: El micrófono DEBE soltarse al salir del ejercicio y al pasar a segundo plano, y recuperarse al volver.
- **FR-013**: Mientras escucha, la pantalla NO DEBE apagarse, si el dispositivo lo permite.
- **FR-014**: El sonido DEBE analizarse en el dispositivo; NO DEBE grabarse ni enviarse.

### Entidades principales

- **Nota tocada**: altura, desafinación y momento en que se toca.
- **Estado del micrófono**: apagado, activando, escuchando o con un problema y su explicación.

## Criterios de éxito

### Resultados medibles

*Medido con notas de tres guitarras grabadas y sonido simulado, en 47 notas (de Mi2 a Re6). Falta medirlo con una guitarra y un iPhone reales.*

- **SC-001**: Reconoce el 100 % de las notas sueltas, también flojas con ruido de fondo.
- **SC-002**: En silencio, reconoce al menos 45 de 47 notas muy flojas. *Medido: 47.*
- **SC-003**: Con otra nota sonando, reconoce al menos 43 de 47. *Medido: de 44 a 46.*
- **SC-004**: Al repetir la misma nota, reconoce al menos 38 de 47. *Medido: de 42 a 44.*
- **SC-005**: Al levantar el dedo o rozar una cuerda, responde por error en 3 casos de 47 como mucho. *Medido: de 0 a 2.*
- **SC-006**: Reconoce una nota suelta en menos de 0,25 s. *Medido: de 0,16 a 0,22 s.*

## Supuestos

- La página se abre con `https`, y en iPhone y iPad con iOS 14.5 o posterior. Que la pantalla no se apague pide iOS 16.4.
- Se toca de una en una y mejor con sonido limpio.
- Fuera de alcance: acordes, otras afinaciones y saber en qué cuerda se ha tocado.
- El tiempo objetivo es el de `002-aprendizaje-adaptativo`, igual que en pantalla.

# Especificación: Aprendizaje adaptativo

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1), con una decisión pendiente (FR-007)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R2**. El porqué de cada regla está en `docs/teoria-del-aprendizaje.md`.

## Escenarios de uso y pruebas

### Historia 1 - Insistir en lo que peor sabe (Prioridad: P1)

La app recuerda lo bien que domina cada posición y pregunta más las flojas.

**Por qué esta prioridad**: es lo que distingue la app de preguntar al azar.

**Prueba independiente**: fallar una posición y acertar otra varias veces, y ver cuál sale más.

**Escenarios de aceptación**:

1. **Dada** una posición nueva, **cuando** la acierta rápido tres veces, **entonces** pasa a dominada.
2. **Dada** una posición floja y otra dominada, **cuando** sigue practicando, **entonces** la floja sale más a menudo.
3. **Dado** un fallo, **cuando** contesta dos o tres preguntas más, **entonces** se le vuelve a preguntar.

---

### Historia 2 - Repasar justo antes de olvidar (Prioridad: P1)

Cada posición tiene un intervalo de repaso que se alarga si la recuerda y vuelve a un día si la falla.

**Por qué esta prioridad**: sin repaso entre días, lo aprendido no dura.

**Prueba independiente**: con una posición ya vencida, contestarla bien o mal y ver su nuevo intervalo.

**Escenarios de aceptación**:

1. **Dada** una posición con intervalo de 1 día que ya toca repasar, **cuando** la acierta rápido, **entonces** el intervalo pasa a 2,5 días.
2. **Dada** una posición con cualquier intervalo, **cuando** la falla, **entonces** vuelve a 1 día.
3. **Dada** una posición recién practicada, **cuando** la acierta otra vez enseguida, **entonces** el intervalo no se alarga.
4. **Dada** una posición dominada, **cuando** pasa mucho tiempo sin repasarla, **entonces** su dominio baja.

---

### Historia 3 - Responder sin pensar (Prioridad: P2)

La velocidad también cuenta, y la exigencia sube al mejorar.

**Por qué esta prioridad**: acertar deduciendo no sirve al tocar, pero antes hay que acertar.

**Prueba independiente**: contestar bien en 2 s una posición floja y una dominada, y comparar.

**Escenarios de aceptación**:

1. **Dada** una posición floja, **cuando** acierta en 2 s, **entonces** cuenta como rápida.
2. **Dada** una posición dominada del todo, **cuando** acierta en 2 s, **entonces** cuenta como lenta.

---

### Historia 4 - Dificultad ajustada (Prioridad: P2)

Las posiciones nuevas entran más deprisa si acierta mucho y se paran si falla demasiado.

**Por qué esta prioridad**: evita aburrirse o atascarse, sobre todo con muchas posiciones elegidas.

**Prueba independiente**: con posiciones vistas y nuevas, fallar tres de ocho preguntas.

**Escenarios de aceptación**:

1. **Dadas** al menos ocho respuestas, **cuando** baja del 75 % de aciertos, **entonces** dejan de entrar nuevas y el marcador dice «nuevas en pausa».
2. **Dada** esa pausa, **cuando** vuelve al 75 % o más, **entonces** entran otra vez.

### Casos límite

- Si las nuevas están en pausa y no hay ninguna ya vista en la selección, se pregunta al azar.
- Un fallo en Encontrar baja el dominio de todas las posiciones válidas de esa nota; un acierto solo cambia la tocada.
- En Mixto, un fallo se repite con su mismo tipo de pregunta si la alternancia lo permite.
- Si el fallo coincide con la pregunta anterior, su repetición espera a la siguiente.

## Requisitos

### Requisitos funcionales

**Dominio**

- **FR-001**: La app DEBE guardar un dominio de 0 a 1 por posición, común a Nombrar, Encontrar y Mixto.
- **FR-002**: Cada respuesta DEBE valer 1 si es rápida, 0,5 si es lenta y 0 si es un fallo, y acercar el dominio a ese valor un 40 %. Una posición nueva parte de 0,3.
- **FR-003**: Una posición es dominada desde 0,8, está en progreso desde 0,45 y por debajo es floja.
- **FR-004**: El dominio DEBE bajar con el tiempo: queda al 90 % al cumplirse el intervalo de repaso y sigue bajando.

**Repaso**

- **FR-005**: El primer intervalo DEBE ser de 1 día; un fallo lo devuelve a 1 día y un acierto lento lo mantiene.
- **FR-006**: Un acierto rápido a su tiempo DEBE multiplicar el intervalo por 2,5, hasta 180 días.
- **FR-007**: Un acierto rápido demasiado pronto NO DEBE alargar el intervalo. Hoy se admite desde la mitad del intervalo (12 horas si es de 1 día). [NEEDS CLARIFICATION: ¿se alarga desde la mitad del intervalo, como hace la app, o solo al cumplirse, como dice `docs/teoria-del-aprendizaje.md`?]

**Elección de la pregunta**

- **FR-008**: La probabilidad de cada posición DEBE seguir su peso: unos 0,2 si está dominada del todo, hasta 3,2 si está floja, y 1,5 más si le toca repaso.
- **FR-009**: Las posiciones nuevas DEBEN pesar según el acierto de las últimas 20 respuestas de la sesión: 3 con el 90 % o más, 1 del 75 % al 90 %, 0 por debajo del 75 % y 2 con menos de 8 respuestas.
- **FR-010**: Si las nuevas están en pausa, la app DEBE indicarlo.
- **FR-011**: Un fallo DEBE volver a preguntarse 2 o 3 preguntas después.

**Velocidad**

- **FR-012**: El tiempo objetivo DEBE ser de 2,5 s con dominio de 0,5 o menos, y bajar en línea recta hasta 1,5 s con 0,95 o más.
- **FR-013**: En Encontrar, si la nota está en varias posiciones, DEBE aplicarse el tiempo más exigente.

### Entidades principales

- **Dominio de una posición**: veces preguntada, nivel de 0 a 1, última práctica e intervalo de repaso en días.
- **Acierto reciente**: últimas 20 respuestas de la sesión; empieza vacío en cada una.
- **Fallos pendientes**: preguntas falladas que deben volver a salir en la sesión.

## Criterios de éxito

### Resultados medibles

- **SC-001**: Una posición nueva acertada rápido queda dominada en 3 aciertos, y ninguna llega a dominada solo con aciertos lentos.
- **SC-002**: Recordando siempre a tiempo, los repasos siguen la serie 1, 2,5, 6, 16, 39 y 98 días, hasta 180.
- **SC-003**: En una sesión larga, el acierto se mantiene cerca del 85 %. *Por medir: no hay datos de uso analizados.*
- **SC-004**: A las cuatro semanas, el usuario conserva como dominadas el 80 % de las posiciones que lo estaban. *Propuesta, por medir.*

## Supuestos

- Los parámetros (40 %, 2,5, 90 %, 180 días, 75 %, 90 %, 2,5 s y 1,5 s) son valores razonables, no ajustados con datos.
- El tiempo objetivo es el mismo en pantalla, con teclado y con guitarra, aunque tocar cueste más.
- Fuera de alcance: ajustar los parámetros a cada persona. El historial de `004-progreso-y-constancia` guarda los datos para hacerlo.

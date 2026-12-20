# Teoría del aprendizaje en Fretboard Trainer

Este documento recoge qué principios de la ciencia del aprendizaje aplica la app, cómo los aplica y cuáles quedan pendientes. Sirve para decidir qué hacer después y para no deshacer sin querer algo que tiene una razón de ser.

El objetivo de la app es doble:

- **Rapidez:** llegar antes a reconocer las notas del mástil.
- **Fortaleza:** que lo aprendido dure semanas y meses, y que salga sin pensar al tocar.

## Resumen

| Principio | Estado | Dónde |
|---|---|---|
| Práctica de recuperación | Aplicado | Modos Nombrar y Encontrar |
| Retroalimentación inmediata | Aplicado | Corrección tras cada respuesta |
| Corrección activa tras un fallo | Aplicado | `fixing()`, `fix()` |
| Repaso a corto plazo de los fallos | Aplicado | Cola `retry` |
| Repetición espaciada entre días y curva del olvido | Aplicado | `rec()`, `ret()`, `isDue()` |
| Práctica adaptativa: insistir en lo flojo | Aplicado | `weight()`, `wpick()` |
| Fluidez: la velocidad también cuenta | Aplicado en parte | `score()`, umbral fijo |
| Codificación múltiple: vista, nombre y sonido | Aplicado | `play()`, marcadores |
| Progreso visible (metacognición) | Aplicado | Mapa de calor, resumen |
| Práctica intercalada | Aplicado | Cuerdas, trastes y tipos de pregunta mezclados |
| Más intentos por minuto | Aplicado | Teclado, espera de 400 ms |
| Dificultad en torno al 85 % de aciertos | Aplicado | `newWeight()` |
| Práctica en los dos sentidos, mezclada | Aplicado | Modo Mixto, `kind()` |
| Umbral de velocidad que se endurece | Pendiente | |
| Anclas y elaboración en la corrección | Pendiente | |
| Sesiones cortas y diarias | Pendiente | |
| Transferencia al instrumento real | Pendiente | |

## Lo que ya aplicamos

### 1. Práctica de recuperación (efecto test)

**Principio:** recuperar algo de memoria lo fortalece mucho más que volver a leerlo. Junto con la repetición espaciada, es la técnica con más respaldo en las revisiones sobre técnicas de estudio (por ejemplo, Dunlosky y colaboradores, 2013).

**En la app:** los modos Nombrar y Encontrar son pura recuperación: la app pregunta y el usuario responde sin ver la solución. El modo Estudiar es exploración pasiva; sirve para orientarse al principio, pero no es donde se aprende.

### 2. Retroalimentación inmediata

**Principio:** saber al momento si la respuesta es correcta evita consolidar errores.

**En la app:** cada respuesta muestra al instante si es correcta, cuál era la nota y dónde estaba (cuerda y traste, incluida la cuerda al aire), y suena la nota. En Encontrar, si fallas, suena también la nota correcta.

### 3. Corrección activa tras un fallo

**Principio:** producir uno mismo la respuesta correcta (efecto de generación) se fija mejor que leerla. Tras un error, dar la respuesta correcta convierte el fallo en un acierto practicado.

**En la app:** tras un fallo no se avanza solo. En Nombrar hay que pulsar la nota correcta, con el ratón o con el teclado. En Encontrar hay que tocarla en la cuerda. Las respuestas equivocadas no avanzan, e Intro tampoco salta la corrección. La corrección no cuenta para las estadísticas ni para el progreso: el fallo ya quedó anotado.

### 4. Repaso a corto plazo de los fallos

**Principio:** un fallo debe volver a practicarse pronto, pero no inmediatamente: dejar unas preguntas en medio obliga a recuperarlo de memoria y no de la vista.

**En la app:** cada fallo vuelve a preguntarse 2 o 3 preguntas después (cola `retry`).

### 5. Repetición espaciada entre días y curva del olvido

**Principio:** lo aprendido se olvida siguiendo una curva (Ebbinghaus). Repasar justo cuando empieza a olvidarse, con intervalos cada vez más largos, fija el recuerdo con el mínimo de práctica. Es la base de sistemas como Leitner, SM-2 (Anki) o FSRS.

**En la app:** cada posición cuerda-traste guarda `m` (dominio), `last` (cuándo se practicó) e `iv` (intervalo de repaso en días):

- **Acierto rápido cuando ya tocaba repasar:** el intervalo se multiplica por 2,5: 1, 2,5, 6, 16, 39, 98… hasta 180 días.
- **Aciertos repetidos el mismo día:** no alargan el intervalo. Solo cuenta haberlo recordado tras un tiempo.
- **Acierto lento:** mantiene el intervalo.
- **Fallo:** el intervalo vuelve a 1 día.
- **Olvido:** el dominio efectivo baja con el tiempo. Queda en el 90 % al cumplirse el intervalo y sigue bajando si no se repasa (`ret()`, `mEff()`).
- **Prioridad:** las posiciones a las que ya les toca repaso pesan más al elegir pregunta, así que salen antes.
- **Visible en Opciones:** el mapa de calor muestra el dominio actual, no el histórico, y aparece «Hoy toca repasar N posiciones».

**Limitación:** el factor de 2,5, el 90 % y los 180 días son valores razonables, no ajustados con datos de usuarios. Ver el pendiente 5.

### 6. Práctica adaptativa: insistir en lo flojo

**Principio:** la práctica deliberada se concentra en lo que aún no se domina. Repetir lo que ya sabes da sensación de avance, pero aporta poco.

**En la app:** la pregunta no se elige al azar sino con peso (`weight()`):

| Tipo de posición | Peso |
|---|---|
| Sin practicar | De 0 a 3, según el acierto reciente (punto 12) |
| Dominada | ≈ 0,3 |
| Floja | hasta 3,2 |
| Le toca repaso | +1,5 |

### 7. Fluidez: la velocidad también cuenta (en parte)

**Principio:** para tocar hace falta que la nota salga sin pensar (automatismo). Acertar deduciendo («Mi, Fa, Fa♯, Sol…») todavía no es saberla.

**En la app:** un acierto en más de 2,5 s cuenta como medio fallo para el dominio (`score()`) y no alarga el intervalo de repaso.

**Falta:** el umbral es fijo. Ver el pendiente 1.

### 8. Codificación múltiple: vista, nombre y sonido

**Principio:** asociar la misma información por varias vías (visual, verbal y auditiva) crea más caminos para recuperarla (codificación dual, aprendizaje multimodal).

**En la app:** cada respuesta une la posición en el mástil, el nombre de la nota y su sonido a la altura real de esa cuerda y ese traste.

### 9. Progreso visible (metacognición)

**Principio:** los aprendices suelen sobrestimar lo que saben. Ver datos objetivos de lo que se domina y lo que no ayuda a decidir qué practicar y mantiene la motivación.

**En la app:** el mapa de calor colorea cada casilla del mástil por dominio. Además se muestra el resumen de la última sesión (aciertos, tiempo medio y mejor racha), las posiciones más flojas y cuántas tocan repaso hoy.

### 10. Práctica intercalada

**Principio:** mezclar tipos de problemas en lugar de practicarlos en bloques cuesta más en el momento, pero mejora la retención y la capacidad de distinguirlos (una de las dificultades deseables de Bjork).

**En la app:** las preguntas mezclan todas las cuerdas y trastes elegidos, en lugar de recorrer una cuerda entera antes de pasar a otra. En el modo Mixto se mezclan además los dos tipos de pregunta (ver el punto 13).

### 11. Más intentos por minuto

**Principio:** con todo lo demás igual, más intentos de recuperación por minuto significa más aprendizaje por minuto.

**En la app:** respuesta con teclado en Nombrar (C–B, con `#` o `b`), Intro o Espacio para seguir, y espera de solo 400 ms tras un acierto.

### 12. Dificultad en torno al 85 % de aciertos

**Principio:** las dificultades deseables y la zona de desarrollo próximo: se aprende más cuando la tarea no es ni demasiado fácil ni demasiado difícil. Un estudio con modelos (Wilson y colaboradores, 2019) situó el punto óptimo en torno al 85 % de aciertos. Viene de simulaciones, no de ensayos con personas: es una orientación, no una cifra exacta.

**En la app:** se dosifica la entrada de posiciones nuevas según el acierto en las últimas 20 respuestas de la sesión (`newWeight()`):

| Acierto reciente | Qué pasa | Peso de las nuevas |
|---|---|---|
| 90 % o más | Va fácil: entran más nuevas | 3 |
| Del 75 % al 90 % | Zona buena: entran poco a poco | 1 |
| Menos del 75 % | Demasiado difícil: se pausan y se consolida lo que ya está en juego | 0 |
| Menos de 8 respuestas | Aún no se regula | 2 |

Cuando las nuevas están en pausa, el marcador de la sesión lo indica («nuevas en pausa»). Si en la selección no queda ninguna posición ya vista, se elige al azar para no bloquear la práctica.

**Limitación:** solo cuenta acierto o fallo; una respuesta lenta cuenta como acierto para esta regla. Los umbrales (90 % y 75 %) son razonables, no ajustados con datos.

### 13. Práctica en los dos sentidos, mezclada

**Principio:** saber qué nota hay en una posición y saber dónde está una nota son dos recuerdos distintos. Practicarlos alternados (recuperación en ambos sentidos, intercalado) los refuerza a los dos.

**En la app:** el modo Mixto alterna al azar preguntas de Nombrar y de Encontrar, sin más de dos seguidas del mismo tipo. Un fallo se repite con su mismo tipo de pregunta cuando la alternancia lo permite. Las dos direcciones comparten el mismo progreso por posición.

## Lo que queda pendiente

Ordenado por la relación entre impacto esperado y esfuerzo.

### 1. Umbral de velocidad que se endurece

**Principio:** el entrenamiento de fluidez (por ejemplo, Precision Teaching) primero busca la exactitud y luego la velocidad, hasta que la respuesta es automática.

**Idea:** que el umbral de «respuesta lenta» baje a medida que se domina una posición, de 2,5 s hacia 1,5 s. Mostrar el tiempo de cada respuesta junto al acierto.

### 2. Anclas y elaboración en la corrección

**Principio:** lo que se conecta con conocimiento previo se recuerda mejor que un dato aislado (elaboración, memoria semántica).

**Idea:** al fallar, relacionar la respuesta con una referencia conocida: «Traste 7 de la 5ª = Mi: la misma nota que la 6ª al aire, una octava más aguda» o «2 trastes por encima del Re del traste 5». Más adelante, un modo de octavas que enseñe las formas de octava del mástil.

### 3. Sesiones cortas y diarias

**Principio:** la práctica distribuida rinde más que la concentrada, y el sueño consolida lo practicado. Diez minutos al día superan a una hora a la semana.

**Idea:** un objetivo diario pequeño (por ejemplo, 5 minutos o terminar los repasos del día) y una racha de días seguidos. Encaja con la repetición espaciada, que ya sabe qué toca repasar hoy.

### 4. Transferencia al instrumento real

**Principio:** el aprendizaje se transfiere mejor cuanto más se parece la práctica a la situación real (procesamiento apropiado para la transferencia).

**Idea:** un modo en el que la app pide una nota y el usuario la toca en su guitarra; el micrófono detecta la altura y comprueba la respuesta.

**Coste:** alto. Además, el micrófono no funciona en la vista previa de Claude, solo al abrir la app directamente.

### 5. Ajustar los parámetros con datos

**Principio:** algoritmos modernos como FSRS ajustan los intervalos a la memoria de cada persona a partir de su historial.

**Idea:** guardar el historial de repasos (fecha, posición y resultado) y, más adelante, ajustar el factor de crecimiento, la retención objetivo y el peso de las respuestas lentas. Por ahora los valores son razonables, no ajustados.

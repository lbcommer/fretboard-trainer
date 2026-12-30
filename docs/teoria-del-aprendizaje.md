# Teoría del aprendizaje en Fretboard Trainer

Este documento recoge qué principios de la ciencia del aprendizaje aplica la app, cómo los aplica y cuáles quedan pendientes. Sirve para decidir qué hacer después y para no deshacer sin querer algo que tiene una razón de ser.

El objetivo de la app es doble:

- **Rapidez:** llegar antes a reconocer las notas del mástil.
- **Fortaleza:** que lo aprendido dure semanas y meses, y que salga sin pensar al tocar.

## Resumen

| Principio | Estado | Dónde |
|---|---|---|
| Práctica de recuperación | Aplicado | Modos Nombrar, Encontrar, Todas, Octavas y Traste fijo |
| Retroalimentación inmediata | Aplicado | Corrección tras cada respuesta |
| Corrección activa tras un fallo | Aplicado | `fixing()`, `fix()` |
| Repaso a corto plazo de los fallos | Aplicado | Cola `retry` |
| Repetición espaciada entre días y curva del olvido | Aplicado | `rec()`, `ret()`, `isDue()` |
| Práctica adaptativa: insistir en lo flojo | Aplicado | `weight()`, `wpick()` |
| Fluidez: la velocidad también cuenta | Aplicado | `score()`, `slowFor()` |
| Codificación múltiple: vista, nombre y sonido | Aplicado | `play()`, marcadores |
| Progreso visible (metacognición) | Aplicado | Mapa de calor, resumen |
| Práctica intercalada | Aplicado | Cuerdas, trastes y tipos de pregunta mezclados |
| Más intentos por minuto | Aplicado | Teclado, espera de 400 ms |
| Dificultad en torno al 85 % de aciertos | Aplicado | `newWeight()` |
| Práctica en los dos sentidos, mezclada | Aplicado | Modo Mixto, `kind()` |
| Anclas y elaboración en la corrección | Aplicado | `anchor()` |
| Sesiones cortas y diarias, con racha | Aplicado | `addPractice()`, `streak()` |
| Transferencia al instrumento real | Aplicado (opcional) | `heard()`, `detector()`, `pitch()` |
| Ajustar los parámetros con datos | Pendiente | |

## Lo que ya aplicamos

### 1. Práctica de recuperación (efecto test)

**Principio:** recuperar algo de memoria lo fortalece mucho más que volver a leerlo. Junto con la repetición espaciada, es la técnica con más respaldo en las revisiones sobre técnicas de estudio (por ejemplo, Dunlosky y colaboradores, 2013).

**En la app:** los modos Nombrar, Encontrar, Todas, Octavas y Traste fijo son pura recuperación: la app pregunta y el usuario responde sin ver la solución. Todas pide además recuperar la misma nota en todo el mástil seguida, y al acabar la muestra en todas sus posiciones a la vez. Octavas enseña a llegar a una nota desde otra que ya conoces, con las formas de octava, que es como se orientan los guitarristas por el mástil. Traste fijo es Nombrar recorriendo un traste de 6ª a 1ª: pierde algo de práctica intercalada (punto 10), porque las preguntas de una ronda van seguidas, a cambio de ver el mástil en vertical. El modo Estudiar es exploración pasiva; sirve para orientarse al principio, pero no es donde se aprende.

### 2. Retroalimentación inmediata

**Principio:** saber al momento si la respuesta es correcta evita consolidar errores.

**En la app:** cada respuesta muestra al instante si es correcta, cuál era la nota y dónde estaba (cuerda y traste, incluida la cuerda al aire), y suena la nota. En Encontrar, si fallas, suena también la nota correcta.

### 3. Corrección activa tras un fallo

**Principio:** producir uno mismo la respuesta correcta (efecto de generación) se fija mejor que leerla. Tras un error, dar la respuesta correcta convierte el fallo en un acierto practicado.

**En la app:** tras un fallo no se avanza solo. En Nombrar hay que pulsar la nota correcta, con el ratón o con el teclado. En Encontrar hay que tocarla en la cuerda. Las respuestas equivocadas no avanzan, e Intro tampoco salta la corrección. La corrección no cuenta para las estadísticas ni para el progreso: el fallo ya quedó anotado.

### 4. Repaso a corto plazo de los fallos

**Principio:** un fallo debe volver a practicarse pronto, pero no inmediatamente: dejar unas preguntas en medio obliga a recuperarlo de memoria y no de la vista.

**En la app:** cada fallo vuelve a preguntarse 2 o 3 preguntas después (cola `retry`). Al terminar, «Practicar los fallos» abre una sesión solo con las notas falladas (`makeFocus()`), que acaba al acertar cada una dos veces; un fallo reinicia su cuenta. Si son menos de cuatro, se intercalan las más flojas de la selección, para que la respuesta no se sepa por la pregunta anterior.

### 5. Repetición espaciada entre días y curva del olvido

**Principio:** lo aprendido se olvida siguiendo una curva (Ebbinghaus). Repasar justo cuando empieza a olvidarse, con intervalos cada vez más largos, fija el recuerdo con el mínimo de práctica. Es la base de sistemas como Leitner, SM-2 (Anki) o FSRS.

**En la app:** cada posición cuerda-traste guarda `m` (dominio), `last` (cuándo se practicó) e `iv` (intervalo de repaso en días):

- **Acierto rápido cuando ya tocaba repasar:** el intervalo se multiplica por 2,5: 1, 2,5, 6, 16, 39, 98… hasta 180 días.
- **Aciertos repetidos el mismo día:** no alargan el intervalo. Solo cuenta haberlo recordado tras un tiempo.
- **Acierto lento:** mantiene el intervalo.
- **Fallo:** el intervalo vuelve a 1 día.
- **Olvido:** el dominio efectivo baja con el tiempo. Queda en el 90 % al cumplirse el intervalo y sigue bajando si no se repasa (`ret()`, `mEff()`).
- **Prioridad:** las posiciones a las que ya les toca repaso pesan más al elegir pregunta, así que salen antes.
- **Visible en Progreso:** el mapa de calor muestra el dominio actual, no el histórico, y aparece «Hoy toca repasar N posiciones».

**Limitación:** el factor de 2,5, el 90 % y los 180 días son valores razonables, no ajustados con datos de usuarios. Ver el pendiente 1.

### 6. Práctica adaptativa: insistir en lo flojo

**Principio:** la práctica deliberada se concentra en lo que aún no se domina. Repetir lo que ya sabes da sensación de avance, pero aporta poco.

**En la app:** la pregunta no se elige al azar sino con peso (`weight()`):

| Tipo de posición | Peso |
|---|---|
| Sin practicar | De 0 a 3, según el acierto reciente (punto 12) |
| Dominada | ≈ 0,3 |
| Floja | hasta 3,2 |
| Le toca repaso | +1,5 |

### 7. Fluidez: la velocidad también cuenta

**Principio:** para tocar hace falta que la nota salga sin pensar (automatismo). Acertar deduciendo («Mi, Fa, Fa♯, Sol…») todavía no es saberla. El entrenamiento de fluidez (por ejemplo, Precision Teaching) busca primero la exactitud y luego la velocidad.

**En la app:**
- **Umbral que se endurece:** una respuesta correcta cuenta como «lenta» si supera un umbral que depende de lo bien que dominas esa posición (`slowFor()`). Es de 2,5 s mientras la posición está floja (dominio de 0,5 o menos) y baja en línea recta hasta 1,5 s al dominarla (0,95 o más). En Encontrar, si la nota está en varios trastes, se usa el umbral más exigente.
- **Efecto:** un acierto lento cuenta como medio fallo para el dominio y no alarga el intervalo de repaso. Así una posición no llega a verde hasta que sale rápido.
- **Visible:** cada respuesta muestra su tiempo. Un acierto lento aparece en ámbar como «Correcto, pero lento», con el objetivo de tiempo, durante 1,5 s.

**Limitación:** los umbrales (2,5 s y 1,5 s) son razonables, no ajustados con datos. En Encontrar, tocar en el móvil es más lento que pulsar una tecla, y el umbral es el mismo.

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

### 14. Anclas y elaboración en la corrección

**Principio:** lo que se conecta con conocimiento previo se recuerda mejor que un dato aislado (elaboración, memoria semántica). Muchos guitarristas aprenden el mástil a partir de unas pocas referencias seguras.

**En la app:** tras un fallo aparece una «Referencia» que relaciona la nota con algo ya conocido (`anchor()`). Las referencias son las cuerdas al aire y los trastes con marca 3, 5, 7 y 12:

- **Cuerda al aire:** recuerda las notas al aire, de 6ª a 1ª.
- **Traste 12:** es la cuerda al aire una octava más aguda.
- **Trastes 13 a 22:** igual que el traste menos 12, una octava más aguda, más la referencia de ese traste.
- **Si la nota coincide con otra cuerda al aire,** lo dice: «es la misma nota que la 5ª al aire».
- **Siempre:** la distancia (1 o 2 trastes) a la referencia más cercana de esa cuerda, con su nota: «2 trastes antes del traste 7 (B)». Si el paso es entre E y F o entre B y C, recuerda que ahí no hay nota intermedia.

**Limitación:** la distancia a la referencia solo ayuda si ya conoces la nota de esa referencia. Lo natural es aprender primero las cuerdas al aire y los trastes 5, 7 y 12.

### 15. Sesiones cortas y diarias, con racha

**Principio:** la práctica distribuida rinde más que la concentrada, y el sueño consolida lo practicado: diez minutos al día superan a una hora a la semana. Un objetivo pequeño y concreto, y ver la racha de días, ayudan a crear el hábito.

**En la app:**
- **Objetivo diario** de minutos de práctica, configurable en Ajustes: 3, 5, 10 o 15 minutos (5 por defecto).
- **Qué cuenta:** el tiempo de respuesta de cada pregunta en todos los modos menos Estudiar (en Todas y Octavas, cada posición encontrada; en Traste fijo, cada cuerda), con un máximo de 20 s por pregunta para no contar pausas. El modo Estudiar no cuenta, porque no es práctica de recuperación.
- **Racha:** días seguidos con el objetivo cumplido, terminando hoy, o ayer si hoy todavía no se ha cumplido. Cada día guarda si se cumplió con el objetivo que había entonces, así que cambiar el objetivo después no rompe la racha. También se guarda el récord.
- **Visible:** en Practicar, la tarjeta «Hoy» muestra los minutos del día y la racha. En Progreso están el récord y los últimos 7 días (verde: cumplido; ocre: algo de práctica). Durante la práctica, una barra fina muestra el progreso del día, y al cumplir el objetivo aparece un aviso que ofrece terminar, sin cortar la práctica.
- **Sesiones cortas:** al cumplir el objetivo, el mensaje invita a parar si quieres. Lo que más cuenta es volver al día siguiente; la repetición espaciada (punto 5) ya sabe qué toca repasar.

**Limitación:** todo se guarda en el navegador. Si practicas en dos dispositivos, cada uno lleva su propia racha.

### 16. Transferencia al instrumento real

**Principio:** el aprendizaje se transfiere mejor cuanto más se parece la práctica a la situación real (procesamiento apropiado para la transferencia).

**En la app:** con la opción «Responder tocando la guitarra» (desactivada por defecto), la nota que tocas es la respuesta en Encontrar y en las preguntas de ese tipo de Mixto, y también sirve para corregir un fallo.

- **Por qué no en Nombrar:** la posición ya está marcada, así que bastaría con tocarla para acertar sin recuperar el nombre, y contaría como dominada. No sería práctica de recuperación.
- **Qué cuenta como respuesta:** solo un ataque nuevo, posterior a la pregunta (`detector()`). La nota anterior, que sigue sonando, no responde a la siguiente, y se descuenta al analizar la nueva.
- **Tiempo:** cuenta el momento del ataque, no el del reconocimiento (unos 170 ms después), para no penalizar la velocidad.
- **Octava equivocada:** avisa y no cuenta como fallo.
- **Sonido:** si respondes con la guitarra, la app no repite la nota.
- **Historial:** esas respuestas llevan `mic: 1`, para poder ajustarlas aparte. Las de Nombrar con `mic: 1` son de las versiones 1.1.x y conviene descartarlas.

**Limitación:** el micrófono oye la altura, no la cuerda ni el traste, así que no distingue la misma nota tocada en otra cuerda. Los umbrales de «lento» son los mismos que al pulsar en la pantalla, aunque tocar cuesta más. Con la nota anterior aún sonando, puede confundirse si la nueva es justo un armónico suyo, y con mucha distorsión puede no detectar algún ataque.

## Lo que queda pendiente

Ordenado por la relación entre impacto esperado y esfuerzo.

### 1. Ajustar los parámetros con datos

**Principio:** algoritmos modernos como FSRS ajustan los intervalos a la memoria de cada persona a partir de su historial.

**Hecho ya:** cada respuesta se guarda en un historial en IndexedDB: fecha, tipo de pregunta, cuerda, traste, nota, acierto, tiempo y umbral de «lento» que tenía.

**Idea:** cuando haya unas semanas de datos, ajustar el factor de crecimiento, la retención objetivo y el peso de las respuestas lentas. Por ahora los valores son razonables, no ajustados. Conviene ajustar también los umbrales de velocidad y los de la regla del 85 %.

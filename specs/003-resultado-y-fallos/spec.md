# Especificación: Resultado y práctica de los fallos

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R3**.

## Escenarios de uso y pruebas

### Historia 1 - Ver cómo ha ido la sesión (Prioridad: P1)

Al terminar, el guitarrista ve sus aciertos, su tiempo medio, su mejor racha y dónde ha fallado.

**Por qué esta prioridad**: cierra la sesión y muestra qué hay que mejorar.

**Prueba independiente**: contestar dos preguntas, fallar una y pulsar Terminar.

**Escenarios de aceptación**:

1. **Dada** una sesión con un acierto y un fallo, **cuando** pulsa Terminar, **entonces** ve «1/2», el tiempo medio, la mejor racha y el fallo en rojo en el mástil.
2. **Dada** una sesión sin fallos pero con aciertos lentos, **cuando** termina, **entonces** esas posiciones salen en ámbar y el mensaje lo explica.
3. **Dada** una sesión sin respuestas, **cuando** pulsa Salir, **entonces** vuelve a Practicar sin pasar por el resultado.

---

### Historia 2 - Practicar solo los fallos (Prioridad: P2)

Desde el resultado, el guitarrista abre una sesión corta con las notas que ha fallado.

**Por qué esta prioridad**: convierte los fallos en aciertos mientras están recientes, pero necesita el resultado.

**Prueba independiente**: fallar una nota, terminar, pulsar «Practicar el fallo» y acertarla dos veces.

**Escenarios de aceptación**:

1. **Dada** una sesión con fallos, **cuando** pulsa «Practicar los fallos», **entonces** empieza una sesión que muestra cuántos lleva superados.
2. **Dado** un fallo pendiente, **cuando** lo acierta dos veces, **entonces** cuenta como superado; si vuelve a fallarlo, su cuenta empieza de nuevo.
3. **Dado** el último fallo pendiente, **cuando** lo supera, **entonces** la sesión acaba sola con «¡Fallos superados!».
4. **Dado** un solo fallo, **cuando** empieza la sesión, **entonces** se intercalan otras notas para que no sepa la respuesta por la pregunta anterior.

---

### Historia 3 - Decidir qué hacer después (Prioridad: P3)

El guitarrista repite la sesión, mira su progreso o vuelve al inicio.

**Por qué esta prioridad**: ahorra pasos; se puede llegar a lo mismo desde el inicio.

**Prueba independiente**: pulsar cada botón del resultado y ver a dónde lleva.

**Escenarios de aceptación**:

1. **Dado** el resultado, **cuando** pulsa «Otra vez», **entonces** empieza una sesión normal con la misma selección.
2. **Dado** el resultado, **cuando** pulsa «Ver progreso», **entonces** se abre Progreso con el resumen de esa sesión.
3. **Dado** el resultado, **cuando** pulsa Listo, **entonces** vuelve a Practicar.

### Casos límite

- Si una posición sale varias veces, se marca con la peor respuesta.
- Un fallo en Encontrar marca en rojo todas las posiciones válidas de esa nota.
- Si se sale con un fallo sin corregir, el fallo cuenta igual.
- Si la selección tiene menos de cuatro notas, la sesión de fallos usa las que haya.
- Los fallos nuevos en notas intercaladas no alargan la sesión, pero salen en su resultado.

## Requisitos

### Requisitos funcionales

- **FR-001**: Al terminar una sesión con al menos una respuesta, la app DEBE mostrar los aciertos sobre el total, el tiempo medio y la mejor racha.
- **FR-002**: El resultado DEBE marcar cada posición practicada en rojo (fallo), ámbar (acierto lento) o verde, con el nombre de su nota, y explicar los colores que aparecen.
- **FR-003**: «Practicar los fallos» DEBE ofrecerse solo si ha habido alguno.
- **FR-004**: Esa sesión DEBE acabar cuando cada nota fallada se haya acertado dos veces; un fallo DEBE poner su cuenta a cero.
- **FR-005**: Si hay menos de cuatro notas falladas, DEBEN añadirse las más flojas de la selección hasta llegar a cuatro. Las pendientes DEBEN salir más que las añadidas.
- **FR-006**: Esa sesión DEBE mostrar los fallos superados sobre el total, y contar para el progreso y para los minutos del día.
- **FR-007**: El resultado DEBE permitir repetir, ver el progreso y volver a Practicar. El gesto de volver DEBE llevar a Practicar.

### Entidades principales

- **Resultado de la sesión**: aciertos, total, tiempo, mejor racha, peor respuesta por posición y notas falladas. No se conserva al cerrar la app.
- **Sesión de fallos**: notas falladas, aciertos que le faltan a cada una y notas intercaladas.

## Criterios de éxito

### Resultados medibles

- **SC-001**: Practicar los fallos está a un toque desde el resultado.
- **SC-002**: Con un solo fallo y sin errores nuevos, la sesión acaba en menos de 40 preguntas. *Comprobado: entre 3 y 5 en las pruebas automáticas.*
- **SC-003**: En iPhone 15 Pro en vertical, el resultado cabe entero sin desplazarse.

## Supuestos

- La sesión de fallos usa el modo de la sesión anterior.
- Una nota fallada se identifica por cuerda y nota, no por traste.

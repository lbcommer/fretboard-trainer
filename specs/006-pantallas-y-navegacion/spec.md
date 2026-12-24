# Especificación: Pantallas y navegación

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R6**.

## Escenarios de uso y pruebas

### Historia 1 - Practicar con comodidad en un iPhone 15 Pro (Prioridad: P1)

El guitarrista practica con el pulgar y ve lo que necesita sin desplazarse.

**Por qué esta prioridad**: es el dispositivo principal; si ahí es incómodo, no se usa.

**Prueba independiente**: recorrer inicio, ejercicio y resultado a 393 × 659 y a 393 × 852.

**Escenarios de aceptación**:

1. **Dado** un iPhone 15 Pro en vertical, **cuando** abre la app, **entonces** ve los modos, lo que va a practicar y Empezar sin desplazarse.
2. **Dado** un ejercicio en ese iPhone, **cuando** sale una pregunta, **entonces** la pregunta, el mástil y las respuestas caben en la pantalla.
3. **Dada** la app abierta desde el icono, **cuando** la usa, **entonces** nada importante queda bajo la isla dinámica ni bajo la barra inferior.

---

### Historia 2 - Moverse sin salirse de la app (Prioridad: P1)

El gesto o el botón de volver cierra lo que está abierto, no la app.

**Por qué esta prioridad**: en el móvil es el gesto natural; si sale de la app, se pierde la sesión.

**Prueba independiente**: volver desde un ejercicio, desde el resultado y desde el panel.

**Escenarios de aceptación**:

1. **Dado** un ejercicio con respuestas, **cuando** hace el gesto de volver, **entonces** ve el resultado; si no hay respuestas, vuelve a Practicar.
2. **Dado** el resultado, **cuando** hace el gesto de volver, **entonces** va a Practicar.
3. **Dado** el panel «Qué practicar», **cuando** hace el gesto de volver, **entonces** se cierra y conserva los cambios.

---

### Historia 3 - Usar cualquier pantalla y posición (Prioridad: P2)

La app se adapta al girar el móvil y a pantallas más grandes o más pequeñas.

**Por qué esta prioridad**: amplía el uso, pero no es el caso principal.

**Prueba independiente**: girar el móvil a mitad de ejercicio y abrir la app en un ordenador.

**Escenarios de aceptación**:

1. **Dado** un ejercicio en vertical, **cuando** gira el móvil, **entonces** el mástil pasa a horizontal y la pregunta sigue.
2. **Dadas** muchas posiciones que no caben, **cuando** sale una pregunta de Nombrar, **entonces** la página se desplaza hasta el punto.
3. **Dado** el mismo caso en Encontrar, **cuando** sale la pregunta, **entonces** la página no se mueve, para no dar pistas.

### Casos límite

- Si se recarga la página a mitad de ejercicio, se vuelve a Practicar. Lo contestado queda guardado, pero no hay resultado.
- En apaisado, el resultado y el inicio pueden necesitar un pequeño desplazamiento vertical; nunca horizontal.
- El mástil no cambia de tamaño al contestar, solo al cambiar de pregunta, de tamaño o de posición de la pantalla.
- Si el sistema pide menos movimiento, no hay animaciones.

## Requisitos

### Requisitos funcionales

**Estructura**

- **FR-001**: La app DEBE tener tres secciones: Practicar, Progreso y Ajustes. Practicar es la primera.
- **FR-002**: Las secciones DEBEN estar abajo en el móvil y arriba en pantallas grandes.
- **FR-003**: Empezar DEBE verse siempre en Practicar; en vertical, al alcance del pulgar.
- **FR-004**: Practicar DEBE mostrar un resumen de lo elegido y abrir el panel para cambiarlo.
- **FR-005**: Al final de Ajustes DEBE verse la versión.

**Navegación**

- **FR-006**: El gesto, el botón de volver y Salir o Terminar DEBEN hacer lo mismo, sin salir de la app mientras haya algo abierto.
- **FR-007**: El botón de salida DEBE decir Salir si no hay respuestas y Terminar si las hay.

**Mástil y pantalla**

- **FR-008**: El mástil DEBE ajustarse al hueco disponible, hasta un tamaño mínimo que permita tocarlo.
- **FR-009**: Si el mástil no cabe, en Nombrar la página DEBE desplazarse hasta el punto. En Encontrar NO DEBE desplazarse antes de contestar.
- **FR-010**: El usuario DEBE poder elegir el mástil vertical, horizontal o automático; en automático es vertical en pantallas estrechas.
- **FR-011**: Ningún control DEBE quedar bajo la isla dinámica ni bajo la barra inferior.
- **FR-012**: Fuera del propio mástil, la página NO DEBE desplazarse a lo ancho.

### Entidades principales

- **Sección**: Practicar, Progreso o Ajustes.
- **Pantalla abierta**: ejercicio, resultado o panel «Qué practicar»; volver la cierra.

## Criterios de éxito

### Resultados medibles

- **SC-001**: En iPhone 15 Pro en vertical, inicio, Nombrar, Encontrar y resultado caben sin desplazarse, en Safari y desde el icono. *Comprobado en simulación.*
- **SC-002**: En Nombrar, el punto está a la vista en el 100 % de las preguntas, en cualquier tamaño probado.
- **SC-003**: El 100 % de los gestos de volver con algo abierto se queda en la app.

## Supuestos

- La interfaz está solo en español y solo en oscuro.
- «Pantalla grande» es a partir de 720 puntos de ancho y más de 500 de alto.
- Fuera de alcance: app nativa y tiendas de aplicaciones.

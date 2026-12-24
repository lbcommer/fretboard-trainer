# Especificación: Progreso y constancia

**Rama**: ninguna, ya publicada

**Creada**: 2026-12-24

**Estado**: Implementada (v1.4.1), con dos decisiones pendientes (FR-008 y FR-014)

**Entrada**: Ingeniería inversa de la app. Mapa: `specs/roadmap.md` → entrada **R4**.

## Escenarios de uso y pruebas

### Historia 1 - Ver qué domina (Prioridad: P1)

El guitarrista ve el mástil coloreado según lo que sabe hoy y qué posiciones repasar.

**Por qué esta prioridad**: solemos creer que sabemos más de lo que sabemos; el mapa lo corrige.

**Prueba independiente**: practicar unas posiciones y abrir Progreso.

**Escenarios de aceptación**:

1. **Dadas** posiciones practicadas, **cuando** abre Progreso, **entonces** las ve en rojo, ámbar o verde, también las que están fuera de la selección.
2. **Dadas** posiciones que ya toca repasar, **cuando** abre Progreso, **entonces** ve cuántas son de su selección.
3. **Dado** que no ha practicado nada, **cuando** abre Progreso, **entonces** se le explica cómo se irá coloreando.

---

### Historia 2 - Practicar un poco cada día (Prioridad: P2)

El guitarrista se pone un objetivo de minutos y mantiene una racha de días.

**Por qué esta prioridad**: repartir la práctica rinde más, pero la app sirve sin ello.

**Prueba independiente**: practicar hasta cumplir el objetivo y mirar la racha.

**Escenarios de aceptación**:

1. **Dado** un objetivo de 5 minutos, **cuando** lo alcanza durante un ejercicio, **entonces** un aviso lo celebra y ofrece terminar, sin cortar la práctica.
2. **Dado** que cumplió ayer pero hoy no, **cuando** abre la app, **entonces** conserva la racha y ve cuánto le falta hoy.
3. **Dado** un día cumplido, **cuando** sube el objetivo, **entonces** el día sigue cumplido.
4. **Dado** un día sin cumplir, **cuando** pasa, **entonces** la racha vuelve a cero y el récord se conserva.

---

### Historia 3 - Conservar o borrar sus datos (Prioridad: P2)

Los datos se quedan en el dispositivo del guitarrista, que puede borrarlos.

**Por qué esta prioridad**: sin conservar los datos no hay repaso entre días.

**Prueba independiente**: practicar, recargar, comprobar que todo sigue y borrarlo.

**Escenarios de aceptación**:

1. **Dado** progreso guardado, **cuando** cierra y abre la app, **entonces** sigue ahí.
2. **Dado** progreso guardado, **cuando** pulsa «Borrar progreso» una vez, **entonces** se le pide confirmar; si no confirma en 4 s, no se borra nada.
3. **Dado** un progreso guardado por una versión anterior, **cuando** abre la nueva, **entonces** lo conserva.

### Casos límite

- El tiempo de una pregunta cuenta como mucho 20 s, para no sumar pausas. Estudiar no cuenta.
- Los días cambian a medianoche, hora local.
- Si no se puede guardar el historial, todo lo demás funciona igual.
- Dos navegadores o dispositivos llevan progresos y rachas distintos.
- Safari borra los datos de una web que no se visita en 7 días; la app aconseja en el README añadirla a la pantalla de inicio.

## Requisitos

### Requisitos funcionales

**Progreso**

- **FR-001**: La app DEBE mostrar un mapa del mástil con cada posición practicada en rojo (floja), ámbar (en progreso) o verde (dominada), según el dominio de hoy.
- **FR-002**: El mapa DEBE incluir todo lo practicado, aunque esté fuera de la selección.
- **FR-003**: DEBEN verse las posiciones practicadas, las que toca repasar, hasta cuatro de las más flojas de la selección y las respuestas del historial.
- **FR-004**: DEBE verse el resumen de la última sesión mientras la app siga abierta.

**Objetivo y racha**

- **FR-005**: El usuario DEBE poder elegir un objetivo de 3, 5, 10 o 15 minutos al día; al principio son 5.
- **FR-006**: DEBE sumarse el tiempo de respuesta de Nombrar, Encontrar y Mixto, con un máximo de 20 s por pregunta.
- **FR-007**: Al cumplir el objetivo, la app DEBE avisar una vez y ofrecer terminar. Durante el ejercicio DEBE verse el avance del día.
- **FR-008**: Un día DEBE darse por cumplido al alcanzar el objetivo vigente, y subirlo después NO DEBE quitarlo. Si se baja por debajo de lo ya practicado, hoy el día no se da por cumplido hasta la siguiente respuesta. [NEEDS CLARIFICATION: al bajar el objetivo, ¿se cumple el día en el momento o hace falta una respuesta más?]
- **FR-009**: La racha DEBE contar los días seguidos cumplidos hasta hoy, o hasta ayer si hoy aún no se ha cumplido. DEBE guardarse el récord.
- **FR-010**: DEBEN verse los últimos siete días: cumplidos, con algo de práctica o sin ella.

**Datos**

- **FR-011**: Todo DEBE guardarse solo en el navegador, sin cuentas y sin enviarse a ningún servidor.
- **FR-012**: Cada respuesta DEBE quedar en un historial: fecha, tipo de pregunta, si era Mixto, cuerda, traste, nota pedida, acierto, tiempo, tiempo objetivo y si se usó la guitarra.
- **FR-013**: La app DEBE pedir al navegador que no borre sus datos.
- **FR-014**: Borrar el progreso DEBE pedir confirmación en la propia página, y borrar el dominio y el historial. Hoy conserva los minutos, la racha y el récord, aunque el aviso dice «borrarlo todo». [NEEDS CLARIFICATION: ¿debe borrar también la racha y los minutos, o hay que cambiar el aviso?]
- **FR-015**: Un cambio de formato DEBE conservar los datos existentes.

### Entidades principales

- **Día de práctica**: fecha local, tiempo practicado y si se cumplió el objetivo.
- **Racha**: días seguidos cumplidos y récord.
- **Respuesta del historial**: los datos de FR-012; no cambia después de guardarse.
- **Dominio de una posición**: definido en `002-aprendizaje-adaptativo`.

## Criterios de éxito

### Resultados medibles

- **SC-001**: El usuario sabe cuánto le falta hoy y su racha sin ningún toque al abrir la app.
- **SC-002**: Ningún dato de práctica sale del dispositivo.
- **SC-003**: Al actualizar la app se conserva el 100 % del progreso.
- **SC-004**: Es imposible borrar el progreso con un solo toque.

## Supuestos

- Un usuario por navegador. Fuera de alcance: cuentas, sincronización, exportar y copias de seguridad.
- El historial se guarda para ajustar parámetros más adelante; todavía no se usa para nada más.
- La app se carga de la red; no hay modo sin conexión propio.

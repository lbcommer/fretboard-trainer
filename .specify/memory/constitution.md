# Constitución de Fretboard Trainer

Recoge reglas que el proyecto ya sigue. Salen de `CLAUDE.md`, `README.md`, `CHANGELOG.md` y
`docs/teoria-del-aprendizaje.md`; no añade ninguna nueva.

## Principios

### I. iPhone 15 Pro primero

- Todo cambio de lo que se ve DEBE diseñarse y comprobarse primero en iPhone 15 Pro: en Safari
  (393 × 659) y abierto desde el icono (393 × 852, con isla dinámica y barra inferior), en vertical
  y en apaisado. El resto de tamaños va después.
- Un cambio visible DEBE enseñarse con capturas a ese tamaño antes de publicarse.

**Motivo**: es el dispositivo en el que se usa la app.

### II. Un solo archivo, sin dependencias

- Toda la app DEBE estar en `index.html`, sin dependencias ni compilación.
- Textos, comentarios y commits DEBEN ir en español.

**Motivo**: la app se abre, se publica y se mantiene sin herramientas.

### III. La teoría del aprendizaje manda

- Un cambio en lo que la app pregunta o en cómo puntúa DEBE partir de
  `docs/teoria-del-aprendizaje.md`, y ese documento DEBE quedar al día.
- Solo cuenta como práctica recordar la respuesta. Ninguna función DEBE permitir acertar sin
  recordar, ni dar pistas de la respuesta. Por eso el micrófono no responde en Nombrar y la página
  no se desplaza sola en Encontrar.
- Los parámetros del aprendizaje que no estén ajustados con datos DEBEN documentarse como tales.

**Motivo**: el objetivo es reconocer las notas rápido y que dure, no acumular aciertos.

### IV. Los datos son del usuario

- El progreso, la racha y el historial se guardan solo en su navegador; no DEBEN enviarse a ningún
  servidor. El sonido del micrófono se analiza en el dispositivo y no DEBE grabarse ni enviarse.
- Un cambio de formato DEBE conservar los datos ya guardados.

**Motivo**: no hay copia en ningún otro sitio; lo que se pierde no se recupera.

### V. Probado antes de publicarse

- Todo cambio DEBE pasar `tests/todo.sh app`. Si toca el reconocimiento de notas o el micrófono,
  DEBE pasar `tests/todo.sh` entero.
- Ninguna prueba sustituye a un iPhone real: DEBE decirse qué falta por comprobar en el móvil.

**Motivo**: las pruebas usan Chromium y sonidos simulados; Safari de iOS se comporta distinto.

## Restricciones técnicas

- La app es estática y se publica en GitHub Pages desde `main`.
- El micrófono exige `https` y, en iPhone y iPad, iOS 14.5 o posterior.
- Si falla el almacenamiento, el historial, el sonido o el micrófono, el resto DEBE seguir funcionando.

## Forma de trabajar

1. El cambio se hace en una rama y pasa las pruebas.
2. Si cambia la app, sube la versión de `index.html` y se anota en `CHANGELOG.md`, según su criterio:
   tercer número para arreglos, segundo para funciones nuevas y primero para lo que rompe algo.
   El README y `docs/` se actualizan si les afecta.
3. Fusionar en `main` publica la app: DEBE pedirse antes el visto bueno y comprobarse después el
   despliegue.

## Gobernanza

- `CLAUDE.md` sigue siendo la guía de trabajo diaria. Si esta constitución y `CLAUDE.md` se
  contradicen, vale `CLAUDE.md` hasta que se corrija la que esté mal.
- Una enmienda se hace en una rama, explica su motivo y necesita el visto bueno del responsable.
- Versiones: primer número si se quita o se redefine un principio; segundo si se añade uno; tercero
  si solo se aclara.
- Todo plan DEBE comprobar que cumple los cinco principios y justificar cualquier excepción.

**Versión**: 1.0.0 | **Ratificada**: TODO(RATIFICATION_DATE): pendiente del visto bueno del responsable | **Última enmienda**: 2026-12-24

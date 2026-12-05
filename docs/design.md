# Diseño de Misión 2º ESO

**Quién y cuándo**: Iker, 13 años (TDA), con el móvil, en sesiones cortas de estudio. Edgar mira el progreso desde el PC.
**Tarea principal de cada pantalla**: la pregunta que hay que contestar (o la nota que acaba de sacar).
**Tono**: cercano, claro, animador. No debe parecer un examen serio ni un juego infantil.
**Idea memorable**: la noche estrellada, las estrellas que se ganan y Profe Búho, el tutor IA.
**Densidad**: aireada. Frases cortas, un solo protagonista por pantalla, objetivos táctiles grandes.

## Tokens (`shared/styles.css`)
- Neutros tintados de azul noche, en OKLCH. Modo oscuro por defecto; modo claro automático (`prefers-color-scheme`).
- Un acento por asignatura, cambiando solo el tono `--h` con `html[data-m="…"]`: FyQ 200 (cian), Historia 50 (ocre), Matemáticas 150 (verde), Música 350 (rosa). La portada usa 80 (ámbar, las estrellas).
- `--accent` para rellenos (botones, barras); `--accent-text` para texto con acento (en modo claro es más oscuro para cumplir contraste).
- Tipografía: Bricolage Grotesque (títulos y cifras) + Figtree (texto). Cifras con `tabular-nums`.
- Espaciado de 4 px (`--s1…--s7`), radios `--r1/--r2/--rp`.

## Reglas
- El color nunca es la única señal: el estado de cada apartado va con icono (✔ ◐ ○) y texto.
- Nada de bordes de color a la izquierda como categoría. El estado va en el icono y, si acaso, en el borde completo.
- Las preguntas mandan: las píldoras de teoría son más pequeñas que la pregunta.
- Emojis: son parte de la identidad para Iker. Se usan como ilustración de planetas, opciones y estados, no como único texto.
- Profe Búho: burbuja con avatar y nombre (`PROFE` en `shared/desarrollo.js`). Siempre se dice que es una IA.
- Probar siempre a 375 px, en claro y en oscuro, antes de dar algo por terminado.

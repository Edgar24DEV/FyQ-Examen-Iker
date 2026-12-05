# 🚀 Misión 2º ESO

Entrenador interactivo para preparar exámenes, pensado para chavales con TDA: preguntas cortas de una en una, mini-píldoras de teoría, estrellas, rachas y un **«¡Casi!»** con pista paso a paso cuando se falla.

Es una web estática (sin servidor, sin cuentas). El progreso se guarda en el propio navegador de cada dispositivo.

## Asignaturas

| Carpeta | Contenido |
|---|---|
| `fyq/` | **Física y Química**: laboratorio, método científico, unidades, escalera y factores de conversión, notación científica, errores y gráficas. |
| `historia4/` | **Historia, tema 4**: reinos germánicos, Carlomagno, feudalismo y economía feudal (chuleta en `historia4/resumen.html`, examen de desarrollo con IA en `historia4/desarrollo.html`). |
| `historia/` | **Historia, tema 3**: el islam, los califatos (ortodoxo, omeya y abasí), la sociedad islámica y al-Ándalus (con chuleta en `historia/resumen.html`). |
| `mates/` | **Matemáticas, 2º ESO**: corrección de problemas y fracciones/decimales (tipo de decimal, generatriz, operaciones, comparar, errores, notación científica), con generadores de ejercicios nuevos y chuleta en `mates/resumen.html`. |
| `musica/` | **Música, 2º ESO**: cualidades del sonido, conceptos, notas en clave de sol, figuras, compases, articulación/tempo/dinámica y escalas. Las partituras se dibujan en SVG con `musica/pentagrama.js` (sin librerías). Chuleta en `musica/resumen.html`. |
| `shared/` | El motor del juego (`app.js`) y los estilos (`styles.css`), comunes a las dos. |
| `index.html` | Portada para elegir asignatura. |

Cada asignatura guarda su propio progreso (`mfyq_…` y `mhist_…`). El nombre se pregunta una sola vez.

## Cómo funciona cada misión

- Misiones de 8 preguntas. Dentro de cada una la dificultad sube poco a poco.
- Cada vez que se estrena un tema sale antes una mini-píldora de teoría.
- Preguntas **fijas** (se eligen al azar; las que se fallan salen más) y **generadores** que inventan ejercicios nuevos cada vez (conversiones, fechas, siglos, vocabulario…).
- **Misión galáctica**: 10 preguntas mezcladas, como un examen. **Misión repaso**: aparece sola cuando hay fallos.
- Botón 🔊 para que lea la pregunta en voz alta.

## Probarlo en local

Abre `index.html` con doble clic. (O `python -m http.server` en esta carpeta y entra en `http://localhost:8000`.)

## Publicarlo gratis

**GitHub Pages**: en el repositorio → *Settings → Pages* → *Deploy from a branch* → rama `main`, carpeta `/(root)` → *Save*. En un minuto estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

**Vercel** (necesario para la corrección con IA): *Add New → Project* → importa el repositorio → *Framework Preset: Other* → antes de *Deploy* añade las variables de entorno de la sección siguiente.

## Corrección con IA (Examen de desarrollo)

La web es estática, pero la carpeta `api/` son funciones de Vercel que llaman a Gemini. La clave **nunca** va en el código: solo como variable de entorno en Vercel (*Project → Settings → Environment Variables*).

| Variable | ¿Obligatoria? | Para qué |
|---|---|---|
| `GEMINI_API_KEY` | Sí | Clave de Google AI Studio |
| `ACCESS_CODE` | Recomendada | Código que Iker teclea una vez; evita que cualquiera gaste tu cuota |
| `GEMINI_MODEL` | No | Por defecto `gemini-3.5-flash-lite` (rápido; si está saturado o no existe, prueba `gemini-3.6-flash` o `gemini-flash-latest`) |
| `MAX_POR_HORA` / `MAX_POR_DIA` | No | Límite por IP (40 / 400) |

Tras cambiar variables hay que **redesplegar**. En GitHub Pages la web funciona, pero el examen de desarrollo avisa de que necesita Vercel.

Probar en local con IA real: `GEMINI_API_KEY=tu_clave node tests/dev-server.js` (o `MOCK_GEMINI=1` para una IA simulada). Tests: `npm test`.

Las preguntas, soluciones y rúbricas viven en `api/_banco.js` (el navegador nunca las recibe).

> Ojo: ahora la portada está en la raíz. Física y Química está en `…/fyq/`, Historia en `…/historia/`, Matemáticas en `…/mates/` y Música en `…/musica/`.

## Añadir o cambiar preguntas

Todo está en el `preguntas.js` de cada asignatura. Para añadir una pregunta fija, copia una línea `S(...)`:

```js
S('id-unico', 'planeta', 'Pregunta', 'Respuesta buena', ['Mala 1', 'Mala 2'],
  'Explicación cuando acierta', ['Pista 1', 'Pista 2'], 'clave-de-píldora (opcional)'),
```

Los planetas están al principio del archivo. Un planeta con `enMezcla: false` no entra en la misión galáctica (pero sigue disponible como planeta). El apartado 3.3 (Mujeres) se quitó de Historia porque no entra en el examen; está en el historial de git por si hiciera falta.

## Añadir otra asignatura

1. Copia `historia/` con otro nombre y cambia `preguntas.js`.
2. En su `index.html` cambia `window.MATERIA` (`prefijo` único, `marca`).
3. Añade una tarjeta en el `index.html` de la raíz.

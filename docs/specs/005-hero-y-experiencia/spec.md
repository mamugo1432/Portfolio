# Spec 005 — Distribución de acciones y contacto en el hero, y jerarquía de empresa en Experiencia

> **Estado:** aprobada por Manuel el 21/12/2026 e implementada.
> Complementa la [Spec 002 — Identidad visual](../002-identidad-visual/spec.md)
> y la [Spec 004 — Ajustes de filetes y nota de experiencia](../004-ajustes-filetes-experiencia/spec.md)
> para el hero, y la [Spec 003 — Experiencia unificada por fases](../003-experiencia-por-fases/spec.md)
> para la sección Experiencia. En lo que difiera de ellas, prevalece esta spec.

## Contexto y peticiones de Manuel

1. En escritorio, los botones «Descargar CV» y «Ver proyectos» quedan demasiado
   alejados de los enlaces Email, GitHub y LinkedIn, que aparecen justo debajo.
   Pide una distribución mejor.
2. En Experiencia sobran las etiquetas «Fase 2026» y «Fase 2025»; prefiere
   eliminarlas.
3. «CaixaBank Tech» tiene el mismo tamaño que «Fase 2026» y debe ser más
   grande, porque la empresa es más importante.

## Alcance

- `src/components/Header/Header.tsx` y `Header.css`: agrupar acciones y
  contacto en un mismo bloque flex.
- `src/data/experience.ts`: eliminar `label` de `ExperiencePhase`.
- `src/components/CardExperience/CardExperience.tsx` y `CardExperience.css`:
  quitar las etiquetas de fase, hacer de la empresa el `<h3>` y darle mayor
  tamaño y peso que al puesto; fechas como único metadato de cada fase.
- Sin cambios de textos, fechas, colores, paleta ni dependencias.

## Requisitos

### Hero

- **RF-1 · Bloque único de acciones y contacto:** `.hero__actions` y
  `.hero__contact` se envuelven en `.hero__cta`, con
  `display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 2rem;
  margin-top: clamp(1.75rem, 3vw, 2.25rem)`.
- **RF-2 · Misma fila cuando cabe:** en escritorio, «Descargar CV», «Ver
  proyectos», Email, GitHub y LinkedIn comparten fila, alineados
  verticalmente al centro. Si no caben, el contacto baja justo debajo con un
  `row-gap` de 0.5rem (sin margen adicional ni filete).
- **RF-3 · Orden y accesibilidad:** se mantiene el orden de DOM (acciones y
  después contacto), el `aria-label` de la lista, los `min-height` táctiles
  (48 px en CTA, 44 px en enlaces) y los `target`/`rel` externos.

### Experiencia

- **RF-4 · Sin etiquetas de fase:** se elimina el campo `label` del modelo y
  no se renderiza ningún `<h4>` «Fase 2026» / «Fase 2025». La clave de cada
  fase es `initialDate`.
- **RF-5 · Fechas como metadato:** la columna izquierda de cada fase muestra
  solo el rango de fechas («feb 2026 — may 2026» y «abr 2025 — may 2025») en
  `--muted`, `--text-sm`, peso 500 y `tabular-nums`. Se mantiene el filete de
  1 px `--rule` entre fases.
- **RF-6 · Empresa protagonista:** «CaixaBank Tech» pasa a ser el `<h3>` del
  artículo, en `--text-xl` (22–26 px), peso 700, color `--black`, `line-height`
  1.2. El puesto «Desarrollador de software dual» pasa a `<p>` en `--text-base`
  (17 px), peso 500, `--black`, alineado por línea base con la empresa en
  escritorio. La cabecera mantiene la retícula de 12 columnas: empresa en
  columnas 1–3 y puesto en 4–12; en < 1024 px se apilan.
- **RF-7 · Nota destacada:** «Experiencia laboral remunerada» conserva
  `--signal`, peso 700 y `--text-sm` (Spec 004). Al desaparecer la etiqueta de
  fase, la nota queda como primera línea del cuerpo de la fase 2026.
- **RF-8 · Sin regresiones:** sin scroll horizontal en 320, 390, 768, 1024 y
  1440 px; sin `<hr>`; resto de secciones intactas; `npm run lint` y
  `npm run build` pasan.

## Notas de implementación

- `Header.tsx`: `.hero__actions` y `.hero__contact` se agrupan dentro de
  `.hero__cta`, conservando el orden de DOM (acciones y después contacto).
- `Header.css`: `.hero__cta` es flex con `flex-wrap`, `align-items: center`,
  `gap: 0.5rem 2rem` y el margen superior antes en `.hero__actions`. Se retiran
  el `margin-top` y el `max-width: 32rem` de `.hero__contact` para que acciones
  y contacto quepan en la misma fila cuando hay espacio.
- `experience.ts`: se elimina `label` de `ExperiencePhase` y de los datos; la
  clave de cada fase pasa a ser `initialDate`.
- `CardExperience.tsx`: «CaixaBank Tech» se renderiza como `<h3>` y
  «Desarrollador de software dual» como `<p>`; se elimina el `<h4>` de etiqueta
  de fase. La columna izquierda de cada fase contiene solo las fechas.
- `CardExperience.css`: la cabecera alinea empresa y puesto por línea base en
  escritorio; empresa en `--text-xl` (22–26 px), peso 700, `line-height: 1.2`;
  puesto en `--text-base` (17 px), peso 500. Se elimina
  `.experience-phase__label`. Por debajo de 1024 px la cabecera se apila con
  `align-items: start`.
- Sin desviaciones respecto a los requisitos.

## Verificación realizada (21/12/2026)

- Brave headless (Chrome 159) vía CDP en 320, 390, 768, 1024 y 1440 px:
  sin scroll horizontal; cero `<hr>`.
- Hero: a 1440, 1024 y 768 px los cinco enlaces comparten fila; a 390 y 320 px
  el contacto envuelve debajo de las acciones con separación mínima.
- Experiencia: un `<h3>` «CaixaBank Tech» (22–26 px, peso 700), un `<p>`
  «Desarrollador de software dual» (17 px, peso 500), dos fases sin `<h4>`, con
  fechas y cuatro contribuciones, y nota «Experiencia laboral remunerada» en
  `--signal` peso 700. Filete solo entre fases.
- `npm run lint` y `npm run build` terminan sin errores.

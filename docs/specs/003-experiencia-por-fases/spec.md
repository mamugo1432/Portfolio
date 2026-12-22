# Spec 003 — Experiencia unificada por fases

> **Estado:** aprobada por Manuel el 21/12/2026 e implementada.
> Sustituye, en lo relativo a la sección Experiencia, lo indicado en la
> [Spec 002 — Identidad visual](../002-identidad-visual/spec.md): modelo de
> `src/data/experience.ts`, composición de `Experience`/`CardExperience` y
> textos de experiencia. El resto de la Spec 002 sigue vigente.
>
> **Actualización (21/12/2026):** la
> [Spec 005 — Hero y jerarquía de empresa](../005-hero-y-experiencia/spec.md)
> elimina las etiquetas «Fase 2026» / «Fase 2025» y el campo `label`, deja las
> fechas como único metadato de cada fase y convierte «CaixaBank Tech» en el
> `<h3>` de la entrada (el puesto pasa a `<p>`). Prevalece sobre esta spec en
> esos puntos.

## Contexto y objetivo

Las dos experiencias de Manuel son en la misma empresa, CaixaBank Tech. La
sección actual las presenta como dos filas independientes que repiten empresa
y puesto, y sus descripciones están redactadas en primera persona y con
locuciones largas. Manuel pide:

1. Unificar ambas estancias en una única entrada de empresa con dos fases:
   la de 2025 y la de 2026.
2. Reescribir la descripción de cada fase a partir de la experiencia ya
   descrita, aplicando buenas prácticas de redacción de experiencia
   contrastadas en guías universitarias de carrera profesional.

## Alcance

### En alcance

- `src/data/experience.ts`: nuevo modelo de empresa con fases y textos nuevos.
- `src/components/CardExperience/CardExperience.tsx` y `CardExperience.css`:
  cabecera única de empresa y filas de fase con sus contribuciones.
- `src/components/Experience/Experience.tsx`: clave de lista y renderizado del
  nuevo modelo.
- Documentación: esta spec y nota de sustitución en la Spec 002.

### Fuera de alcance

- Cambiar empresa, puesto, fechas, tecnologías del CV o añadir experiencias.
- Modificar el PDF del CV, `profile.bio`, proyectos, tecnologías o navegación.
- Añadir dependencias, animaciones, hover, iconos o secciones nuevas.
- Cambiar la identidad visual «Hoja de datos» (paleta, tipografía, retícula,
  filetes, movimiento).

## Decisiones de contenido

- **Una empresa, dos fases:** `experience` mantiene una lista de empresas, con
  un único elemento (`CaixaBank Tech`) que contiene dos fases ordenadas de más
  reciente a más antigua: `Fase 2026` y `Fase 2025`. No se muestra un rango
  continuo de fechas porque entre mayo de 2025 y febrero de 2026 no hay
  relación contractual; cada fase conserva sus fechas reales.
- **Sin datos inventados:** se mantienen todos los hechos confirmados en la
  Spec 002, en `src/data/experience.ts` y en el CV. No hay métricas, usuarios,
  porcentajes, tamaño de equipo ni resultados verificables aportados, así que
  no se cuantifica ningún logro.
- **Contribuciones en viñetas:** cada fase expresa sus aportaciones en dos
  viñetas que empiezan por un verbo de acción en pasado, sin pronombres
  personales y sin inventar impacto. Se conserva el tono sobrio y en español.

### Textos aprobados

| Campo | Texto aprobado |
|---|---|
| Empresa (`companyName`) | CaixaBank Tech |
| Puesto (`title`) | Desarrollador de software dual |
| Fase 2026 · etiqueta (`label`) | Fase 2026 |
| Fase 2026 · fechas | feb 2026 — may 2026 (`2026 feb` — `2026 may`) |
| Fase 2026 · nota (`optionalTitle`) | Experiencia laboral remunerada |
| Fase 2026 · contribución 1 | Desarrollé el backend de una API REST con Java y Spring Boot en un proyecto de core bancario, mediante microservicios basados en arquitectura hexagonal y principios de Domain-Driven Design (DDD). |
| Fase 2026 · contribución 2 | Colaboré en la validación funcional de los servicios mediante pruebas manuales con Postman y Bruno para asegurar la calidad y el correcto funcionamiento de la aplicación. |
| Fase 2025 · etiqueta (`label`) | Fase 2025 |
| Fase 2025 · fechas | abr 2025 — may 2025 (`2025 abr` — `2025 may`) |
| Fase 2025 · contribución 1 | Desarrollé una aplicación web full stack: construí la API REST con Java y Spring Boot e implementé la interfaz de usuario con React y TypeScript. |
| Fase 2025 · contribución 2 | Validé los servicios mediante pruebas con Postman y colaboré en el desarrollo de funcionalidades durante todo el ciclo de vida de la aplicación. |

### Trazabilidad con la experiencia ya descrita

Cada afirmación de los textos nuevos procede de la experiencia descrita antes
en `src/data/experience.ts` o en el CV; no se añade ninguna otra:

- **Fase 2026:** proyecto de core bancario; backend de una API REST con Java y
  Spring Boot; microservicios con arquitectura hexagonal y principios de DDD;
  validación funcional de servicios con pruebas manuales en Postman y Bruno;
  contribución a la calidad y al correcto funcionamiento.
- **Fase 2025:** aplicación full stack; API REST con Java y Spring Boot;
  interfaz de usuario con React y TypeScript; validación y pruebas de servicios
  con Postman; colaboración en funcionalidades durante el ciclo de vida de la
  aplicación.

## Fuentes de redacción

Fuentes universitarias de orientación profesional consultadas el 21/12/2026.
Se aplican solo las reglas de redacción transferibles al contexto español y a
una sección de portfolio; no se presentan como recomendaciones estéticas.

| Fuente | Qué es | Qué se toma y cómo se aplica | Límite o tensión |
|---|---|---|---|
| Harvard FAS · Mignone Center for Career Success — *Harvard College Guide to Creating a Strong Resume* (`https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/`) | Guía de currículum del centro de carrera de Harvard FAS. | Lenguaje específico y no general; activo y no pasivo; basado en hechos; sin pronombres personales («I», «we»); sin estilo narrativo ni lenguaje florido; verbos de acción; resultados; fácil de escanear. Se aplica empezando cada viñeta por un verbo de acción en pasado y omitiendo el sujeto explícito («yo», «participé en»). | La guía es para currículum estadounidense; no se traslada formato, foto ni estructura. |
| University of Oxford · Careers Service — *CVs* (`https://www.careers.ox.ac.uk/cvs`) | Guía de CV del servicio de carreras de Oxford. | Los reclutadores escanean en segundos: claridad y facilidad de lectura; concisión y frases cortas; viñetas centradas en una idea; palabras de acción que demuestran responsabilidad; evidencia de la contribución; evitar jerga, generalizaciones y lenguaje inflado; orden cronológico inverso. Se aplica con dos viñetas por fase, verbo inicial y vocabulario técnico concreto. | Recomienda cuantificar logros con cifras; aquí no hay métricas verificables y no se inventan. También propone formato de CV tradicional, que no se adopta en el portfolio. |
| Yale University · Office of Career Strategy — *Writing Impactful Resume Bullets* (`https://ocs.yale.edu/resources/writing-impactful-resume-bullets`) | Guía de declaraciones de logro del servicio de carrera de Yale. | Fórmula Acción + Proyecto + Resultado y variante «Accomplished X as measured by Y by doing Z»; ser específico; no limitarse a listar tareas; verbos potentes; resultado cuando existe. Se aplica nombrando proyecto, stack, arquitectura y propósito de la validación. | La cuantificación no se aplica: no existen cifras confirmadas. |
| Universidad de Sevilla · Biblioteca (Guías de la BUS) — *Cómo elaborar un curriculum vitae* (`https://guiasbus.us.es/curriculum` y `https://guiasbus.us.es/curriculum/elementos`) | Guía de elaboración de CV de la Biblioteca de la Universidad de Sevilla. | Concisión; frases cortas; adaptar la información al puesto; orden cronológico inverso; en experiencia, incluir empresa, duración (mes y año), cargo y funciones para mostrar qué sabe hacer; cuidar ortografía y gramática. Se aplica con fechas por fase, empresa y puesto una sola vez, y funciones concretas. | Es una guía general de CV, no específica de desarrollo de software; no se traslada su formato ni sus ejemplos. |

## Composición y requisitos

- **Empresa única (`CardExperience`):** un `<article>` por empresa. Cabecera en
  retícula de 12 columnas: empresa (peso 700, `--black`) en columnas 1–3 y
  puesto en `<h3>` (`--text-lg`, peso 500) en columnas 4–12.
- **Fases:** `<ol>` dentro del artículo; un `<li>` por fase, separados por
  filete de 1 px `--rule`. Entre la cabecera y la primera fase no hay filete
  (Spec 004); el espaciado reducido las agrupa visualmente. Cada fase usa la
  misma retícula: metadatos en columnas 1–3 (etiqueta de fase en `<h4>` y
  fechas en `--muted` con `tabular-nums`) y cuerpo en columnas 4–12 con la
  nota opcional destacada en `--signal` y peso 700 (Spec 004) y una lista
  `<ul>` de contribuciones.
- **Contribuciones:** viñetas visibles y significativas (lista real), texto en
  `--muted`, máximo 68ch, una idea por viñeta. Sin negritas, iconos ni colores
  adicionales dentro del texto.
- **Móvil (< 1024 px):** cabecera y fases pasan a una columna; metadatos y
  cuerpo se apilan; sin scroll horizontal.
- **Sin interacción:** la fila no es interactiva; sin hover ni elevación.
- **Contenido desde datos:** etiquetas, fechas, notas y contribuciones viven en
  `src/data/experience.ts`; el componente solo formatea fechas (`YYYY mon` →
  `mon YYYY`).

### Modelo de datos

| Tipo | Campos |
|---|---|
| `ExperienceData` | `companyName: string`, `title: string`, `phases: ExperiencePhase[]` |
| `ExperiencePhase` | `label: string`, `initialDate: string`, `finishDate: string`, `optionalTitle?: string`, `contributions: string[]` |

Se elimina el campo `description` del modelo anterior; ninguna otra parte del
código lo consume.

## Requisitos funcionales y criterios de aceptación

- **RF-1 · Una sola entrada de empresa:** con los datos actuales, la sección
  Experiencia muestra un único `<article>` para CaixaBank Tech y una sola
  cabecera con el puesto «Desarrollador de software dual».
  **Criterio:** la empresa y el puesto aparecen una vez en el DOM de la sección.
- **RF-2 · Dos fases ordenadas:** dentro de la empresa se muestran dos fases en
  orden `Fase 2026` y `Fase 2025`, con fechas «feb 2026 — may 2026» y
  «abr 2025 — may 2025».
  **Criterio:** existen dos `<li>` de fase en ese orden con etiqueta y fechas
  visibles; la nota «Experiencia laboral remunerada» aparece solo en 2026.
- **RF-3 · Textos aprobados:** cada fase muestra exactamente las dos
  contribuciones aprobadas, como `<li>` de una `<ul>`.
  **Criterio:** cuatro contribuciones en total; cada una empieza por verbo de
  acción en pasado y no contiene pronombres personales ni cifras inventadas.
- **RF-4 · Datos centralizados:** ningún texto de experiencia está escrito en
  JSX.
  **Criterio:** cambiar un texto en `src/data/experience.ts` se refleja en
  pantalla sin tocar componentes.
- **RF-5 · Extensibilidad:** `experience` sigue siendo un array de empresas y
  admite una segunda empresa o más fases con la misma composición.
  **Criterio:** añadir temporalmente otra empresa produce otro `<article>`
  separado por filete; añadir una fase produce otra fila con filete.
- **RF-6 · Responsive y accesibilidad:** jerarquía `h2` (sección) → `h3`
  (puesto) → `h4` (fase); listas semánticas; sin scroll horizontal en 320, 390,
  768, 1024 y 1440 px.
  **Criterio:** en < 1024 px las columnas se apilan; los textos no desbordan.
- **RF-7 · Build y lint limpios:** `npm run lint` y `npm run build` terminan
  sin errores; sin `any`, `@ts-ignore` ni código muerto.

## Verificación realizada (21/12/2026)

- `npm run lint` y `npm run build` terminan sin errores.
- Comprobación con Brave headless (Chrome 159) vía CDP en 320, 390, 768, 1024
  y 1440 px: sin scroll horizontal (`scrollWidth <= innerWidth`); una sola
  empresa y un solo puesto; dos fases en orden `Fase 2026` y `Fase 2025` con
  las fechas, nota y cuatro contribuciones aprobadas; `<h3>` para el puesto,
  `<h4>` para las fases y `<ul>`/`<li>` para las contribuciones con viñetas
  visibles.
- Retícula: a partir de 1024 px, empresa/puesto y metadatos/cuerpo comparten
  fila en 12 columnas; por debajo de 1024 px se apilan en una columna. Las
  capturas de la sección se revisaron en 320, 768, 1024 y 1440 px.
- No se modificaron ficheros protegidos por `docs/AGENTS.md`.

## Notas de implementación

- `src/data/experience.ts`: `ExperienceData` pasa a `{ companyName, title,
  phases }` y `ExperiencePhase` a `{ label, initialDate, finishDate,
  optionalTitle?, contributions }`. Un único elemento de empresa con las fases
  2026 y 2025.
- `src/components/Experience/Experience.tsx`: la clave de cada empresa usa
  `companyName`.
- `src/components/CardExperience/CardExperience.tsx`: renderiza cabecera de
  empresa y lista ordenada de fases; `formatDate` se conserva. Las viñetas se
  renderizan como `<ul>`/`<li>`.
- `src/components/CardExperience/CardExperience.css`: nueva retícula de
  cabecera y fases, filetes `--rule` solo entre fases, viñetas en `--muted` y
  apilado por debajo de 1024 px. Se retiran `.experience-card__meta`,
  `.experience-card__body`, `.experience-card__date` y
  `.experience-card__description` al no usarse. Según la Spec 004 se elimina el
  filete bajo la cabecera y la nota se muestra en `--signal` con peso 700.
- `docs/specs/002-identidad-visual/spec.md`: nota de sustitución hacia esta
  spec para la sección Experiencia.
- Desviación: no se añadió ningún campo ni texto fuera de los aprobados; la
  etiqueta «Fase 2026»/«Fase 2025» y las fechas se muestran juntas en la
  columna de metadatos de cada fase.

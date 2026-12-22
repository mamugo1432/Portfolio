# Spec 002 — Portfolio «Hoja de datos»: requisitos

> Documento de requisitos. No registra estado de implementación ni historial de
> cambios técnicos. Las notas históricas de implementación se conservan fuera de
> esta spec, en [`notas-implementacion.md`](./notas-implementacion.md).
>
> **Actualización (21/12/2026):** la sección Experiencia se rige por la
> [Spec 003 — Experiencia unificada por fases](../003-experiencia-por-fases/spec.md),
> que sustituye lo indicado en esta spec sobre filas de experiencia, textos y
> modelo de datos de `src/data/experience.ts`, y por la
> [Spec 005 — Hero y jerarquía de empresa](../005-hero-y-experiencia/spec.md),
> que elimina las etiquetas de fase, convierte la empresa en `<h3>` y agrupa
> acciones y contacto del hero. El filete bajo las acciones del hero y el de la
> cabecera de experiencia, y el realce de la nota «Experiencia laboral
> remunerada», se rigen por la
> [Spec 004 — Ajustes de filetes y nota de experiencia](../004-ajustes-filetes-experiencia/spec.md).

## Objetivo y audiencia

El portfolio debe conseguir que un reclutador técnico o un desarrollador que lo
revisa deprisa entienda en menos de un minuto **qué puesto busca Manuel, qué ha
construido, qué hizo él y cómo comprobarlo**. La página trata el contenido como
una ficha técnica de producto: información concreta, evidencia real y cero
relleno.

- **Lector principal**: reclutador técnico o desarrollador que decide en menos
  de un minuto si el perfil merece una lectura, desde escritorio, tablet o móvil.
- **Lectores secundarios**: visitante que quiere ver la demo, las capturas y el
  código; Manuel como mantenedor del contenido y de los datos.
- **Puesto objetivo**: desarrollador full stack junior.
- **Criterio de éxito**: en el hero se leen el puesto, la disponibilidad y la
  ubicación; en Proyectos se ven dos casos con resultado, papel, decisión
  técnica, stack, capturas reales y enlaces verificables; la página se escanea
  en 30–60 s y no contiene afirmaciones sin respaldo.

Las fuentes académicas y de oficio que inspiran el contenido y la estructura se
recogen en «Fuentes». Las decisiones estéticas (paleta, tipografía, retícula,
composición y movimiento) son decisiones propias de Manuel; no se presentan como
recomendaciones universitarias.

## Alcance y fuera de alcance

### En alcance

- Especificar la dirección «Hoja de datos» como requisitos verificables.
- Contenido y orden de secciones: hero, Sobre mí, Proyectos, Experiencia,
  Tecnologías y Contacto.
- Puesto objetivo visible en el hero: «Desarrollador full stack junior»,
  disponibilidad inmediata, ubicación Sevilla y cualquier modalidad.
- Contenido de proyecto con resultado, papel explícito y decisión técnica
  destacada; capturas reales y enlaces verificables.
- Estructura preparada para recibir un tercer proyecto sin inventarlo ni
  publicar un hueco vacío.
- Requisito previo a publicar: demo operativa y visible sin registro (o cuenta
  de prueba pública), incluida la espera de arranque de la API en Render.
- Revisión de los README de los repositorios como tarea paralela, fuera del
  código del portfolio.
- La implementación de estos requisitos se realizará en una tarea posterior;
  esta spec no incluye estado de implementación.

### Fuera de alcance

- Publicar el tercer proyecto mientras Manuel no lo termine y aporte sus datos;
  no se inventa ni se reserva un hueco para él.
- Añadir secciones, funcionalidades, experiencias, tecnologías o proyectos
  nuevos distintos de los datos aprobados aquí.
- Modo oscuro, selector de idioma, blog, formulario de contacto, backend,
  router, librerías de estado o animación y tests en el proyecto del portfolio.
- Sustituir el CV PDF o el retrato.
- Modificar `eslint.config.js`, `tsconfig*.json`, `.gitignore`, `public/` o
  `src/assets/`. El favicon actual no se toca: Manuel lo rehará por su cuenta.
- Añadir dependencias no aprobadas: el único cambio de dependencias es el de
  fuentes indicado en «Detalles técnicos».
- Borrar assets o componentes sin uso más allá de los renombrados indicados en
  «Detalles técnicos».

### Tarea paralela fuera del código del portfolio: README de cada repositorio

Revisar el README de `Analistock-Client`, `api-25-26-mamugo1432` y
`sdd-roadToBronze` (y del tercer proyecto cuando se publique) con esta
estructura mínima, derivada de la guía técnica de Emory:

1. Qué hace el proyecto.
2. Funcionalidades.
3. Tecnologías.
4. Resultado.
5. Cómo ejecutarlo.
6. Qué aprendió Manuel.
7. Capturas o demo.

Observación de partida (17/12/2026): `Analistock-Client` conserva la plantilla
de Vite como README; `api-25-26-mamugo1432` no tiene README en la raíz de `main`;
`sdd-roadToBronze` tiene un README con descripción, stack, instalación y
estructura, pero conviene completarlo con resultado, aprendizaje y demo o
capturas. Esta tarea no modifica el código del portfolio.

## Contenido y orden de secciones, con textos aprobados

### Orden y anclas

| Orden | Sección | Ancla | Contenido |
|---|---|---|---|
| 1 | Hero | `#inicio` | Nombre, puesto, tagline, disponibilidad, acciones, contacto y retrato |
| 2 | Sobre mí | `#sobre-mi` | Bio breve, sin retrato |
| 3 | Proyectos | `#proyectos` | Casos con evidencia: Analistock y Road To Bronze |
| 4 | Experiencia | `#experiencia` | CaixaBank Tech con dos fases (2026 y 2025) según la Spec 003 |
| 5 | Tecnologías | `#tecnologias` | Grupos por contexto, sin numerar |
| 6 | Contacto | `#contacto` (footer) | Email grande, CV, redes y copyright |

La barra de navegación enlaza Sobre mí, Proyectos, Experiencia y Tecnologías, en
ese orden. El hero no figura en la lista de enlaces; la marca enlaza a `#inicio`.

### Reglas de contenido

- **Resultado primero**: cada proyecto abre con una línea de resultado (qué es,
  qué consiguió y qué se puede comprobar). No abre con un eslogan.
- **Papel explícito**: cada proyecto indica qué hizo Manuel exactamente; cada
  experiencia describe su contribución concreta.
- **Decisión técnica visible**: cada proyecto muestra al menos una decisión
  técnica destacada y justificada por Manuel.
- **Solo hechos confirmados**: se publica únicamente lo que consta en esta spec,
  en `src/data/` o es verificable en la demo y los repositorios. No se inventan
  cifras, usuarios, notas, empleadores, reconocimientos ni disponibilidad.
- **Nombres correctos**: TypeScript, Spring Boot, MySQL, Sonar. Se corrigen
  «Typescript», «Springboot», «MYSQL» y «Sonnar» en datos y textos.
- **Sin relleno**: se evitan saludos genéricos, frases de relleno y firmas
  técnicas del tipo «Diseñado y desarrollado con React y TypeScript».
- **Idioma y estilo**: textos en español, sentence case en títulos y etiquetas;
  sin mayúsculas decorativas.

### Textos aprobados

#### Perfil

| Campo | Texto aprobado |
|---|---|
| Nombre | Manuel Muñoz Gómez |
| Puesto (`role`) | Desarrollador full stack junior |
| Tagline (`tagline`) | Construyo aplicaciones web full stack con React, TypeScript, Java y Spring Boot. |
| Disponibilidad | Disponibilidad inmediata. Sevilla. Cualquier modalidad. |
| Bio (`bio`) | Mi proyecto de fin de grado de Desarrollo de Aplicaciones Web (DAW) es Analistock: una aplicación de análisis de inversiones con cliente en React y TypeScript y una API en Java y Spring Boot con arquitectura hexagonal y DDD. En CaixaBank Tech he participado en un core bancario con microservicios y en una aplicación full stack. También he desarrollado Road To Bronze, una web conmemorativa de la selección española femenina de baloncesto en el Mundial de Berlín 2026, con Spec Driven Development y OpenCode. |

La línea de disponibilidad se compone de tres datos aprobados: disposición
inmediata, ubicación en Sevilla y apertura a cualquier modalidad (presencial,
híbrida o remota). Debe leerse en el hero.

#### Proyectos

**Analistock**

| Campo | Texto aprobado |
|---|---|
| Título | Analistock |
| Resultado (`summary`) | Aplicación web de análisis de inversiones: indicadores financieros fundamentales y consejos de inversores, con cliente y API propios desplegados y documentación Swagger. |
| Qué es (`description`) | Aplicación web de análisis de inversiones con indicadores financieros fundamentales y consejos de inversores. El cliente está hecho con React, TypeScript y Bootstrap; la API, con Java, Spring Boot y MySQL, siguiendo arquitectura hexagonal, DDD, principios SOLID y MVC en tres capas: modelos, servicios y controladores. |
| Mi papel (`role`) | Proyecto de fin de grado de Desarrollo de Aplicaciones Web (DAW), individual. Construí el cliente web con React, TypeScript y Bootstrap, la API con Java, Spring Boot y MySQL, y su documentación Swagger. |
| Decisión técnica (`decision`) | [PENDIENTE: confirmar qué decisión técnica destacar. Candidata ya documentada en los datos: arquitectura hexagonal y DDD en la API.] |
| Stack | React, TypeScript, Bootstrap, Java, Spring Boot, MySQL |
| Capturas previstas | «Analistock — listado de valores en el cliente web» y «Analistock API — documentación Swagger». El listado debe verse con datos cargados; la pantalla de acceso no sirve como captura principal. |
| Enlaces | «Ver demo», «Código web», «Código API», «Documentación de la API» |

**Road To Bronze**

| Campo | Texto aprobado |
|---|---|
| Título | Road To Bronze |
| Resultado (`summary`) | Web conmemorativa de la selección española femenina de baloncesto en el Mundial de Berlín 2026: recorrido del torneo y plantilla completa, desplegada y con tests. |
| Qué es (`description`) | Página web del recorrido de la selección española femenina de baloncesto en el Mundial de Berlín 2026 y de la plantilla completa: resultados de cada partido y fichas de las 12 jugadoras. |
| Mi papel (`role`) | Idea original. Redacté mediante prompts la spec, el plan y las tareas, y generé con OpenCode todo el código y los tests. |
| Decisión técnica (`decision`) | Spec Driven Development: declarar especificación, plan y tareas antes de generar el código, con tests de accesibilidad, validación de datos y responsive (Vitest). |
| Stack | React, TypeScript, Vitest, OpenCode |
| Capturas previstas | «Road To Bronze — recorrido de la selección» y «Road To Bronze — plantilla». Ambas en el mismo viewport para compartir tamaño. |
| Enlaces | «Ver demo», «Código» |

Los `alt` de las capturas se redactan después de capturarlas y describen lo que
se ve realmente. Si no hay captura disponible, el pie correspondiente no se
publica.

#### Experiencia, tecnologías y contacto

- **Experiencia**: una entrada de CaixaBank Tech («Desarrollador de software
  dual») con dos fases, 2026 y 2025, según la Spec 003; `optionalTitle`
  («Experiencia laboral remunerada» en 2026) se muestra como nota destacada en
  `--signal` y peso 700 según la Spec 004; cada fase muestra sus contribuciones
  concretas.
- **Tecnologías**: cuatro grupos en texto corrido: Backend (Java, Spring Boot,
  MySQL, Oracle DB, PHP), Frontend (React, Angular, TypeScript, Bootstrap),
  Testing (JUnit, Selenium, Vitest) y Entorno (Linux, OpenCode).
- **Contacto**: footer con `mailto:mamugo1432@gmail.com`, enlaces «CV», «GitHub»
  y «LinkedIn», y la línea «© {año} Manuel Muñoz Gómez».

#### Etiquetas de interfaz

| Elemento | Texto |
|---|---|
| Títulos de sección | «Sobre mí», «Proyectos», «Experiencia», «Tecnologías», «Contacto» |
| Acciones del hero | «Descargar CV», «Ver proyectos» |
| Desplegable móvil | «Secciones» |
| Enlace de salto | «Saltar al contenido» |
| Ficha de proyecto | «Qué es», «Mi papel», «Decisión técnica», «Stack» |
| Enlaces de proyecto | Analistock: «Ver demo», «Código web», «Código API», «Documentación de la API». Road To Bronze: «Ver demo», «Código» |
| Footer | «CV», «GitHub», «LinkedIn», «© {año} Manuel Muñoz Gómez» |

El tercer proyecto, cuando exista, usará los mismos campos, etiquetas y
composición; no se añade ningún texto de «próximamente» ni marcador de hueco.

## Sistema de diseño

Las decisiones de esta sección son de Manuel, no recomendaciones de las fuentes
recogidas en «Fuentes».

### Dirección «Hoja de datos»

Fondo blanco neutro, texto negro, un único acento verde señal (`#0B6E4F`), una
sola familia tipográfica (Archivo), capturas reales del software construido y
retrato de Manuel en el hero. El contenido se organiza como una ficha técnica:
filas y filetes solo donde separan datos reales, sin marcos decorativos.

### Paleta (tokens en `src/index.css`)

| Token | Valor | Uso |
|---|---|---|
| `--white` | `#FFFFFF` | Fondo general y texto sobre negro o señal |
| `--gray-50` | `#F3F4F2` | Bandas alternas, si las hay, y fondo de pies de captura |
| `--black` | `#000000` | Texto, titulares y fondo del footer |
| `--muted` | `#4A4F4D` | Texto secundario, descripciones y notas |
| `--rule` | `#D7DAD6` | Filetes que separan filas reales de listas y tablas |
| `--rule-strong` | `#000000` | Separaciones de jerarquía mayor, solo si son imprescindibles |
| `--signal` | `#0B6E4F` | Único acento: CTA sólido, enlaces, foco y enlace activo |
| `--signal-hover` | `#08543C` | Hover de elementos con señal |
| `--signal-light` | `#6FD3A8` | Enlaces, subrayados y foco sobre fondo negro |
| `--on-black` | `#FFFFFF` | Texto principal sobre negro |
| `--on-black-muted` | `rgba(255, 255, 255, 0.72)` | Texto secundario sobre negro |
| `--on-black-rule` | `rgba(255, 255, 255, 0.24)` | Filetes sobre negro |

Se retiran los tokens de la dirección anterior (`--paper`, `--surface`,
`--stage`, `--ink`, `--ink-soft`, `--accent`, `--accent-hover`,
`--accent-wash`, `--clay`, `--clay-hover`, `--clay-light`, `--line`,
`--line-strong`, `--on-ink`, `--on-ink-line`).

Contraste previsto (verificado con calculadora): `--muted` sobre blanco ≈ 8,3:1;
`--signal` sobre blanco y blanco sobre `--signal` ≈ 6,2:1; `--signal-light`
sobre negro ≈ 11,5:1; `--on-black-muted` sobre negro ≈ 9:1. Todo texto cumple
AA como mínimo (4,5:1).

### Tipografía

| Rol | Fuente | Ajustes |
|---|---|---|
| Display | Archivo Variable | Peso 800, eje `wdth` 115–125, `line-height` 0.98–1.05, `letter-spacing: -0.02em`; nombre del hero y `h2` de sección |
| Títulos de proyecto | Archivo Variable | Peso 700, `wdth` 110, tamaño `--text-xl` |
| Texto | Archivo Variable | Peso 400–500, `line-height` 1.55–1.65, medida 62–68ch |
| Datos y tablas | Archivo Variable | Peso 500–600, `font-variant-numeric: tabular-nums` en fechas y cifras |
| Pies y notas | Archivo Variable | Peso 400–500, `--text-xs`, color `--muted` |

- Una sola familia en todo el sitio: sin serif, sin monoespaciada y sin
  mayúsculas forzadas (`text-transform: none`).
- Sin itálicas decorativas ni palabras acentuadas con color dentro de un título.
- Paquete: `@fontsource-variable/archivo`, con la pila de reserva
  `'Archivo Variable', Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif`.
- Escala fluida:
  - `--text-xs`: 0.8125rem — pies de captura y notas.
  - `--text-sm`: 0.9375rem — navegación y metadatos.
  - `--text-base`: 1.0625rem — cuerpo.
  - `--text-lg`: `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` — tagline, bio y
    resumen de proyecto.
  - `--text-xl`: `clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem)` — título de proyecto.
  - `--text-2xl`: `clamp(2rem, 1.5rem + 2vw, 2.75rem)` — `h2` de sección.
  - `--text-hero`: `clamp(2.75rem, 1rem + 7vw, 5.75rem)` — nombre del hero.
  - `--text-email`: `clamp(1.5rem, 1rem + 2.5vw, 2.75rem)` — email del footer.

### Espaciado, retícula y forma

- Escala de espaciado base 4 px: `--space-1` 4 px hasta `--space-10` 128 px.
- `--container: 75rem` (1200 px); `--gutter: clamp(1.25rem, 5vw, 3rem)`.
- Retícula de 12 columnas con `--grid-gap: clamp(1rem, 2vw, 1.5rem)`.
- Separación vertical entre secciones: `--section-space: clamp(4rem, 8vw, 7.5rem)`.
- Radios: ninguno (`border-radius: 0`); sin sombras (`box-shadow: none`), sin
  degradados, sin glassmorphism y sin rellenos decorativos.
- Filetes de 1 px con `--rule` solo donde separan filas de una lista o tabla
  real (proyectos entre sí, filas de experiencia, grupos de tecnologías). No hay
  filete de cabecera repetido en cada sección ni bordes alrededor de bloques o
  celdas.
- Las secciones se separan por espacio en blanco, no por marcos.

### Movimiento

- **Excepción declarada**: el desplazamiento suave al activar un enlace de
  navegación, la marca o «Ver proyectos» (RF-1) es el único movimiento de
  página permitido.
- Transiciones permitidas: solo `color`, `background-color`,
  `text-decoration-color` y `outline-color`, con duración ≤ 150 ms y
  `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, accionadas por hover o focus.
  Nunca cambian el layout ni transforman cajas.
- Sin animaciones de entrada, sin keyframes, sin `[data-reveal]`, sin
  `scale(1.03)` al hover, sin transiciones sobre `transform` y sin listeners de
  scroll.
- `prefers-reduced-motion: reduce` desactiva tanto las transiciones como el
  desplazamiento suave.

### Composición por sección

#### Barra de navegación (`SiteNav`)

- `<nav aria-label="Navegación principal">` fija arriba, fondo `--white`, borde
  inferior de 1 px `--rule` y **una sola fila** en todos los tamaños
  (`min-height: 3.75rem`).
- Marca: enlace de texto «Manuel Muñoz Gómez» en Archivo 700 a `#inicio`; sin
  monograma.
- A ≥ 768 px: enlaces de texto Sobre mí, Proyectos, Experiencia y Tecnologías en
  sentence case, sin índices numéricos; a la derecha, enlace «CV» subrayado.
- Enlace activo: `aria-current="location"` y subrayado de 2 px `--signal`; el
  resto muestra subrayado transparente que aparece al hover. El cálculo del
  estado activo se detalla en «Detalles técnicos».
- A < 768 px: marca, enlace «CV» y desplegable nativo `<details>` con
  `<summary>` «Secciones»; el panel contiene los cuatro enlaces en columna, cada
  uno con `min-height: 44px`. Sin segunda fila ni scroll horizontal. El
  desplegable se cierra al pulsar un enlace.
- `scroll-padding-top: 5rem` para que la barra no cubra el título destino.

#### Hero (`Header`)

- `<header id="inicio" class="hero">` dentro de `<main>`; un único `h1`.
- Retícula de 12 columnas: introducción en columnas 1–7; retrato de Manuel en
  columnas 8–12.
- Introducción, en este orden:
  1. Puesto (`profile.role`): «Desarrollador full stack junior», en `--signal`,
     peso 700, `--text-base`, sentence case.
  2. `h1` con «Manuel Muñoz Gómez» en Archivo 800 `wdth` 125, sin itálicas ni
     acentos de color; de una a tres líneas según ancho.
  3. Tagline (`profile.tagline`) en `--text-lg`, máximo 32em.
  4. Línea de disponibilidad (`profile.availability`): «Disponibilidad inmediata.
     Sevilla. Cualquier modalidad.», en `--text-base`, peso 500, color
     `--muted`, debajo del tagline.
  5. Acciones: CTA sólido `--signal` con texto blanco «Descargar CV» (radio 0,
     `min-height: 3rem`, padding 0.75rem 1.25rem, hover `--signal-hover`) y
     enlace subrayado «Ver proyectos» a `#proyectos`.
  6. Contacto: fila de enlaces de texto subrayados (Email, GitHub, LinkedIn),
     separada de las acciones solo por espacio vertical, sin filete ni `<hr>`
     (Spec 004); sin iconos ni flechas; `min-height: 44px`; externos con
     `target="_blank"` y `rel="noopener noreferrer"`.
- Retrato (`profile.photo`): `<img>` grande a ancho completo de sus columnas,
  proporción natural sin recorte (1952×2025), borde de 1 px `--rule`, radio 0,
  sin bloque de color detrás, sin hover ni escala y con `alt` descriptivo. No hay
  ninguna captura de software en el hero.
- A < 1024 px: una columna, introducción y después el retrato, con máximo 26rem
  de ancho. Si el retrato falla al cargar, se omite y el hero pasa a una columna
  sin placeholder ni logo.

#### Sobre mí (`AboutMe`)

- `<section id="sobre-mi">` con `h2` «Sobre mí»; va justo después del hero.
- Bio (`profile.bio`) en `--text-lg`, peso 400, `line-height` 1.55, máximo 40em.
- Sin retrato: el retrato vive en el hero y no se repite.

#### Proyectos (`Projects` + `CardProject`)

- `<section id="proyectos">` con `h2` «Proyectos» en Archivo 800 `wdth` 115.
- Un `<article>` por elemento de `projects`, apilados y separados por filete de
  1 px `--rule`; sin tarjetas, sin alternar lados, sin hover sobre la fila.
- Orden interno de cada bloque (DOM y visual):
  1. Cabecera: `<h3>` con el título en `--text-xl` y la línea de resultado
     (`summary`) debajo en `--text-lg`, peso 500, máximo 38em.
  2. Capturas: hasta dos `<figure>` por proyecto (cero si no hay captura
     disponible). Si hay una, ancho completo del bloque; si hay dos, dos
     columnas iguales a ≥ 768 px y apiladas por debajo; si no hay ninguna, el
     bloque pasa de la cabecera a la ficha. Imagen a proporción natural,
     `width: 100%`, `height: auto`, borde de 1 px `--rule`, sin recorte, sin
     padding decorativo, sin sombra y sin hover. Pie `<figcaption>` con
     `--text-xs` y `--muted`.
  3. Ficha de datos: `<dl>` de dos columnas (etiqueta `dt` en peso 600; valor
     `dd` en `--muted`; apiladas a < 640 px) con cuatro filas:
     - «Qué es» → `description`, máximo 68ch.
     - «Mi papel» → `role`.
     - «Decisión técnica» → `decision`, máximo 68ch.
     - «Stack» → `technologies` unidas por comas en texto plano, sin barras,
       badges ni mayúsculas forzadas.
  4. Enlaces: fila de enlaces de texto subrayados (`links`), `min-height: 44px`,
     sin flechas ni iconos; en reposo negro subrayado, en hover `--signal`.
     Analistock muestra «Ver demo», «Código web», «Código API» y «Documentación
     de la API»; Road To Bronze muestra «Ver demo» y «Código». Los externos
     llevan `target="_blank"` y `rel="noopener noreferrer"`.

#### Experiencia (`Experience` + `CardExperience`)

- `<section id="experiencia">` con `h2` «Experiencia».
- Una entrada por empresa con cabecera y fases según la Spec 003: cabecera con
  empresa y puesto, sin filete bajo ella (Spec 004), y fases separadas por
  `--rule`; nota `optionalTitle` destacada en `--signal` y peso 700 (Spec 004).
- Sin raíl, sin nodos, sin etiquetas, sin hover ni elevación (la fila no es
  interactiva).
- A < 1024 px: cabecera, metadatos y cuerpo se apilan.

#### Tecnologías (`Technologies`)

- `<section id="tecnologias">` con `h2` «Tecnologías». La carpeta y el componente
  se llaman `Technologies` (se corrige el nombre `Tecnologies` si existe).
- `<dl>` con cuatro filas (grupos) separadas por `--rule`: etiqueta `dt` en
  columnas 1–3 (peso 700); elementos `dd` en columnas 4–12 como texto corrido
  unido por comas (`--text-base`, peso 500).
- Sin numeración, sin celdas, sin bordes por ítem, sin hover ni fondo de celda,
  sin iconos y sin píldoras.

#### Footer (`Footer`)

- `<footer id="contacto" class="footer">` sobre `--black`, texto `--on-black`,
  como cierre.
- `h2` «Contacto» en Archivo 800 `wdth` 115, blanco.
- Email como enlace grande (`--text-email`, peso 700, blanco, subrayado que
  cambia a `--signal-light` en hover) con `mailto:`.
- Enlaces de texto «CV», «GitHub» y «LinkedIn» en columna o fila, blancos,
  subrayados, hover `--signal-light`, `min-height: 44px`.
- Fila inferior con filete `--on-black-rule`: solo «© {año} Manuel Muñoz Gómez».
  Sin firma técnica y sin «Volver arriba».
- Foco visible en `--signal-light` (`outline: 2px solid`, `outline-offset: 3px`)
  dentro del footer.

### Anti-patrones (prohibiciones verificables)

Ninguno de estos elementos puede aparecer en el resultado:

1. Paleta crema o papel cálido, serif de alto contraste y terracota o arcilla.
2. Tipografía serif de display, monoespaciada para etiquetas o datos, o más de
   una familia tipográfica.
3. Palabra del titular en itálica, negrita o color distinto; signos decorativos
   tras los títulos.
4. Eyebrows, kickers o etiquetas en mayúsculas sobre títulos;
   `text-transform: uppercase` en cualquier texto.
5. Cadenas de metadatos unidas con `·` (por ejemplo, «Portfolio · 2026»).
6. Flechas o glifos (`→ ↗ ↓ ↑`) en enlaces, botones o etiquetas.
7. Numeración decorativa: índices `01`–`04` en secciones o navegación,
   «Proyecto 01» o índices en tecnologías.
8. Puntos, cuadrados, nodos o raíles sin significado; bloques de color
   decorativos detrás de imágenes.
9. Bordes alrededor de cada bloque, tarjeta o celda; rejillas de tarjetas;
   filete de cabecera repetido en todas las secciones.
10. Radios y sombras uniformes; cualquier `box-shadow`; degradados;
    glassmorphism.
11. Reveal por sección, animaciones escalonadas de entrada, hover con elevación
    o escala de imagen; transiciones sobre `transform`.
12. Relleno textual: «¿Hablamos?», «Volver arriba», «Diseñado y desarrollado
    con React y TypeScript», saludos genéricos en la bio.
13. Emojis, iconos decorativos, imágenes generadas por IA, placeholders, logos
    de relleno o huecos reservados para proyectos futuros.
14. Un segundo color de acento.

## Requisitos funcionales (EARS) con criterio de aceptación

- **RF-1 · Navegación con desplazamiento suave (excepción declarada)**
  CUANDO el usuario activa un enlace de navegación, la marca o «Ver proyectos»,
  EL SISTEMA desplaza la página suavemente hasta el destino, actualiza el ancla
  y marca el enlace correspondiente como activo de inmediato.
  **Criterio de aceptación**: cada enlace de escritorio y móvil y «Ver proyectos»
  llevan a su ancla; el título destino queda debajo de la barra; el estado activo
  aparece sin esperar al observer; con movimiento reducido el salto es
  instantáneo.

- **RF-2 · Barra fija en una fila y anclaje visible**
  MIENTRAS la página está desplazada, EL SISTEMA mantiene la barra de navegación
  fija arriba en una sola fila, sin cubrir el título de la sección destino.
  **Criterio de aceptación**: en 320, 390, 768, 1024 y 1440 px la barra ocupa una
  sola fila y permanece visible al hacer scroll; al cargar una URL con hash el
  título destino no queda tapado.

- **RF-3 · Estado activo según la banda central**
  CUANDO una sección cruza la banda central del viewport, EL SISTEMA marca su
  enlace con `aria-current="location"`; si el hero ocupa la banda, EL SISTEMA
  limpia el estado activo; si varias secciones cruzan a la vez, marca la primera
  en orden de lectura.
  **Criterio de aceptación**: al recorrer la página hay como máximo un enlace
  activo y ninguno mientras el hero ocupa la banda; al llegar al final del scroll
  permanece activa la última sección de la navegación (Tecnologías).

- **RF-4 · Movimiento reducido**
  CUANDO `prefers-reduced-motion: reduce` está activo, EL SISTEMA muestra todo el
  contenido sin transiciones ni desplazamiento suave.
  **Criterio de aceptación**: con la preferencia emulada, el contenido es visible
  de inmediato, los clics de ancla saltan sin animación y no hay transiciones
  computadas mayores de 0 ms ni `scroll-behavior: smooth`.

- **RF-5 · Respuesta a hover y foco**
  CUANDO el usuario pasa el ratón o enfoca un enlace o botón, EL SISTEMA responde
  en ≤ 150 ms cambiando solo color, fondo, subrayado u outline, sin alterar el
  layout ni transformar cajas.
  **Criterio de aceptación**: nav, CTA, enlaces de proyecto, contacto y footer
  muestran cambio visible en ≤ 150 ms; no hay cambios de tamaño, posición ni
  `transform`, ni desplazamiento acumulado de layout (CLS).

- **RF-6 · Hero con puesto, disponibilidad y retrato**
  EL SISTEMA muestra en el hero el puesto «Desarrollador full stack junior», el
  nombre, el tagline, la línea «Disponibilidad inmediata. Sevilla. Cualquier
  modalidad.», las acciones «Descargar CV» y «Ver proyectos», los enlaces de
  contacto y el retrato; a ≥ 1024 px, introducción a la izquierda y retrato a la
  derecha; por debajo de 1024 px, introducción primero y retrato después (máximo
  26rem).
  **Criterio de aceptación**: todos los textos aparecen en `#inicio`; en móvil el
  orden del DOM es introducción y luego retrato; no hay scroll horizontal; el
  retrato solo aparece en el hero.

- **RF-7 · Bloques de proyecto completos**
  EL SISTEMA renderiza cada proyecto de `projects` como un `<article>` con
  título, línea de resultado (`summary`), hasta dos capturas reales con pie,
  ficha con «Qué es», «Mi papel», «Decisión técnica» y «Stack», y todos sus
  enlaces.
  **Criterio de aceptación**: con los datos actuales hay exactamente dos
  artículos (Analistock y Road To Bronze); cada uno muestra los cuatro campos de
  la ficha, sus enlaces y sus capturas; ningún texto de contenido está escrito en
  JSX.

- **RF-8 · Capturas a proporción natural**
  EL SISTEMA muestra las capturas de un proyecto a proporción natural, sin
  recorte, con borde de 1 px, pie y `alt`; una captura ocupa el ancho del bloque;
  dos capturas van en dos columnas iguales a ≥ 768 px y apiladas por debajo.
  **Criterio de aceptación**: en 767 px y 768 px se comprueba el cambio de
  columnas; las dos capturas de un mismo proyecto miden lo mismo (2880×1800) y no
  se recortan ni deforman; el `alt` y el pie describen lo que se ve.

- **RF-9 · Lista de proyectos extensible sin huecos**
  EL SISTEMA renderiza cualquier número de proyectos definidos en
  `projects.ts` con el mismo bloque; cuando existe un tercer proyecto válido lo
  muestra sin cambios de código, y cuando solo hay dos no reserva hueco ni
  muestra marcador.
  **Criterio de aceptación**: con dos elementos se ven dos artículos, sin espacio
  vacío ni texto de «próximamente»; al añadir temporalmente un tercer objeto
  válido en datos aparece un tercer artículo con la misma composición sin tocar
  componentes.

- **RF-10 · Navegación móvil con `<details>`**
  CUANDO la vista es menor de 768 px, EL SISTEMA muestra en la barra la marca, el
  enlace «CV» y un `<details>` con `<summary>` «Secciones» que contiene los cuatro
  enlaces; al pulsar un enlace, el desplegable se cierra.
  **Criterio de aceptación**: en 320, 390 y 767 px no hay segunda fila ni scroll
  horizontal; el panel se abre y cierra con teclado y ratón; al elegir un enlace
  el panel se cierra y la página navega; a ≥ 768 px el desplegable no está
  visible y los enlaces de escritorio aparecen una sola vez.

- **RF-11 · CV, email y enlaces externos**
  EL SISTEMA conserva la descarga del CV desde la barra y el hero, el email como
  `mailto:` en hero y footer, y abre los enlaces externos con
  `target="_blank"` y `rel="noopener noreferrer"`.
  **Criterio de aceptación**: cada enlace apunta a la URL o archivo correcto; el
  CV descarga el PDF; el `mailto:` abre el cliente de correo; GitHub, LinkedIn,
  demos y código se abren en pestaña nueva con `rel` seguro.

- **RF-12 · Contenido desde datos tipados**
  EL SISTEMA obtiene todo el contenido de perfil, proyectos, experiencia,
  tecnologías, navegación y enlaces sociales desde `src/data/`, incluidos textos
  aprobados, etiquetas, URLs, pies y `alt`.
  **Criterio de aceptación**: una búsqueda en componentes no encuentra cadenas de
  contenido aprobadas; cambiar un texto en datos se refleja en pantalla sin tocar
  JSX.

- **RF-13 · Fallback de imágenes y demo**
  SI una captura de proyecto falla al cargar, ENTONCES EL SISTEMA omite esa
  captura sin placeholder, logo ni hueco; SI falla el retrato del hero, ENTONCES
  el hero pasa a una columna sin placeholder; SI una demo no está accesible al
  capturar, ENTONCES el proyecto se queda sin esa captura.
  **Criterio de aceptación**: simular un archivo inexistente en una captura y en
  el retrato produce los layouts descritos; no aparece ningún icono, logo ni
  imagen generada.

- **RF-14 · Acento único**
  EL SISTEMA usa un único acento `--signal` para CTA, foco, hover de enlaces y
  enlace activo, y `--signal-light` sobre negro; no usa ningún otro color de
  acento.
  **Criterio de aceptación**: la inspección de tokens y estilos computados muestra
  solo valores de la paleta; ningún elemento interactivo usa un color fuera de
  tokens.

- **RF-15 · Movimiento mínimo**
  EL SISTEMA no usa animaciones de entrada, keyframes, `[data-reveal]`, escala de
  imágenes al hover, transiciones sobre `transform` ni listeners de scroll; el
  único movimiento es el desplazamiento suave de RF-1 y las transiciones de
  color, subrayado u outline de RF-5.
  **Criterio de aceptación**: la búsqueda en CSS y TS no encuentra keyframes,
  `data-reveal`, `transform` en transiciones ni listeners de `scroll`; en carga
  normal no hay movimiento autónomo.

- **RF-16 · Evidencia publicable y arranque de la API**
  ANTES DE publicar o actualizar la evidencia de un proyecto, EL PROCESO DE
  PUBLICACIÓN comprueba en ventana privada que la demo carga sin registro y
  muestra su funcionalidad principal; si exige sesión, publica una cuenta de
  prueba pública o un acceso público; si la API está en Render, espera su
  arranque (máximo 90 s, con reintentos) hasta que los datos estén cargados.
  **Criterio de aceptación**: en incógnito y desde estado frío, Analistock muestra
  el listado de valores en `/stocks` sin registro y la API responde 200 con
  datos; si hubiera login, la cuenta de prueba es visible y funciona; las
  capturas se toman después de desaparecer spinners y errores y nunca muestran la
  pantalla de acceso si el contenido es público; si tras 90 s y reintentos no
  carga, no se publica captura nueva y se resuelve antes de publicar.

- **RF-17 · Build y lint limpios**
  EL SISTEMA mantiene `npm run lint` y `npm run build` sin errores.
  **Criterio de aceptación**: ambos comandos terminan con código 0; no hay `any`,
  `@ts-ignore` ni código muerto.

- **RF-18 · Experiencia, tecnologías y footer**
  EL SISTEMA presenta la experiencia como filas tabulares con fechas, empresa,
  puesto, nota opcional y contribución; las tecnologías como cuatro grupos en
  texto corrido; y el footer con email grande, CV, GitHub, LinkedIn y copyright.
  **Criterio de aceptación**: se ven dos filas de experiencia con fechas
  «feb 2026 — may 2026» y «abr 2025 — may 2025»; cuatro grupos (Backend,
  Frontend, Testing, Entorno); el footer muestra `mailto:`, los tres enlaces y
  «© {año} Manuel Muñoz Gómez», sin firma técnica ni «Volver arriba».

## Accesibilidad (mínimo WCAG AA) y responsive

### Accesibilidad

| Requisito | Criterio verificable |
|---|---|
| Estructura semántica | `lang="es"`, `<header>`/`<nav>`/`<main>`/`<footer>`, un solo `h1`, un `h2` por sección incluido el footer, `h3` en títulos de proyecto; `main` tiene destino de salto |
| Enlace de salto | «Saltar al contenido» (`#contenido`) es el primer elemento enfocable y se hace visible al recibir foco; al activarlo lleva el foco a `<main tabIndex={-1}>` y actualiza el hash a `#contenido` |
| Teclado | Todos los enlaces, botones, `<summary>` y controles son alcanzables y activables con teclado en orden lógico; el foco nunca queda atrapado ni oculto tras la barra fija (WCAG 2.4.11) |
| Foco visible | `outline: 2px solid var(--signal)` con `outline-offset: 3px` en todo el sitio; sobre negro, `--signal-light`; contraste del indicador ≥ 3:1 (WCAG 2.4.7, 1.4.11) |
| Contraste de texto | Todos los textos cumplen 4,5:1 y los grandes 3:1 con los tokens de la paleta; relaciones comprobadas: `--muted`/blanco 8,34:1; `--signal`/blanco y blanco/`--signal` 6,25:1; `--signal-light`/negro 11,56:1; `--on-black-muted`/negro 10,59:1 (WCAG 1.4.3) |
| Color no exclusivo | El enlace activo se distingue por `aria-current`, subrayado y color, no solo por color (WCAG 1.4.1) |
| Imágenes | Retrato con `alt` descriptivo; capturas con `alt` y pie específicos en datos; imágenes decorativas solo con `alt=""` y `aria-hidden="true"` (WCAG 1.1.1) |
| Tablas de datos | Experiencia y tecnologías usan `<ol>` y `<dl>` semánticos; la ficha de proyecto usa `<dl>` con `dt`/`dd` |
| Navegación | `<nav aria-label="Navegación principal">`; `aria-current="location"` en el enlace activo; `<details>` nativo en móvil |
| Objetivos táctiles | Enlaces de navegación, acciones del hero, enlaces de proyecto, contacto, footer y `<summary>` tienen al menos 44 px de alto (WCAG 2.5.8, superada) |
| Movimiento | Se cumple RF-4 y RF-15; no hay contenido parpadeante ni movimiento automático (WCAG 2.3.1) |
| Redimensionado y reflujo | A 200 % de zoom y a 320 px de ancho no hay pérdida de contenido ni scroll horizontal; el nombre del hero y el email del footer envuelven sin cortarse (`overflow-wrap: anywhere` en el email) (WCAG 1.4.4, 1.4.10) |
| Foco y anclas | `scroll-padding-top: 5rem` evita que la barra fija tape el título destino al navegar o recargar con hash |
| Formularios | No hay formularios; no aplica |

### Responsive

- Enfoque mobile-first con puntos de control en 640, 768 y 1024 px.
- **< 640 px**: la ficha de proyecto apila `dt` y `dd`; el hero es de una
  columna; sin scroll horizontal.
- **< 768 px**: navegación con `<details>` «Secciones»; las capturas de un
  proyecto se apilan; el contenido mantiene la misma jerarquía que en escritorio.
- **768–1023 px**: navegación de escritorio en una fila; capturas en dos
  columnas; hero todavía en una columna (introducción y después retrato).
- **≥ 1024 px**: hero a dos columnas (introducción 1–7, retrato 8–12);
  experiencia en filas con fechas a la izquierda y cuerpo a la derecha.
- Anchos de verificación obligatorios: 320, 390, 768, 1024 y 1440 px, sin
  solapamientos ni scroll horizontal.

## Detalles técnicos

### Stack y restricciones de implementación

- Vite 8 + React 19 + TypeScript ~6.0; CSS plano por componente y variables CSS
  globales; sin framework CSS, sin router, sin librería de estado y sin tests.
- Fuentes autohospedadas: se retiran `@fontsource/instrument-serif`,
  `@fontsource-variable/ibm-plex-sans` y `@fontsource/ibm-plex-mono`; entra
  `@fontsource-variable/archivo`. Se importa
  `@fontsource-variable/archivo/wdth.css` en `src/main.tsx` para disponer del eje
  `wdth` mediante `font-stretch`; el subconjunto latino se carga por
  `unicode-range`. `package.json` solo cambia en sus dependencias de fuentes.
- No se modifican `eslint.config.js`, `tsconfig*.json`, `.gitignore`, `public/` ni
  `src/assets/`.
- Los ficheros tocados se normalizan al estilo del repo: 2 espacios, comillas
  simples, punto y coma; identificadores en inglés y textos, comentarios y docs
  en español.
- La estructura de componentes será:
  - `src/index.css`: tokens, reset, tipografía base, foco y movimiento reducido.
  - `src/App.css`: layout global, títulos de sección, botón y enlace de salto.
  - `src/App.tsx`: enlace de salto + `SiteNav` + `main` (`Header`, `AboutMe`,
    `Projects`, `Experience`, `Technologies`) + `Footer`.
  - `src/components/SiteNav`, `Header`, `AboutMe`, `Projects`, `CardProject`,
    `Experience`, `CardExperience`, `Technologies`, `Footer`.
  - `src/media/projects/`: capturas reales nuevas (carpeta nueva; no se tocan
    `src/assets/` ni `public/`).

### Modelo de datos (`src/data/`)

| Fichero | Campos y reglas |
|---|---|
| `profile.ts` | `name`, `role` («Desarrollador full stack junior»), `tagline`, `bio`, `availability` con `status` («Disponibilidad inmediata»), `location` («Sevilla») y `workMode` («Cualquier modalidad»), `email`, `cvUrl`, `cvFileName` y `photo`. La línea del hero concatena esos tres datos con punto y espacio. |
| `projects.ts` | `ProjectImage` con `src`, `alt`, `caption`; `ProjectLink` con `label`, `url`; `ProjectData` con `title`, `summary` (resultado en una línea), `description`, `role`, `decision` (decisión técnica destacada), `technologies` (`string[]`), `images` (0–2), `links` y `demoNote` opcional (solo si la demo necesita cuenta de prueba pública; nunca credenciales personales). Orden del array: Analistock y Road To Bronze. |
| `experience.ts` | `ExperienceData` (`companyName`, `title`, `phases`) y `ExperiencePhase` (`label`, `initialDate`, `finishDate`, `optionalTitle?`, `contributions`) según la Spec 003. Las fechas se muestran en formato «feb 2026 — may 2026» sin alterar los datos de origen. |
| `technologies.ts` | `TechnologyGroup[]` con `label` e `items`: Backend, Frontend, Testing y Entorno según «Contenido y orden de secciones». |
| `navigation.ts` | `NAV_ITEMS` con `id` y `label`, sin índices; orden Sobre mí, Proyectos, Experiencia, Tecnologías. |
| `socialLinks.ts` | `url`, `label`, `external`; sin icono (los enlaces sociales son texto). |

URLs que se conservan en los datos:

| Enlace | URL |
|---|---|
| Analistock · Ver demo | `https://analistock-client.vercel.app` |
| Analistock · Código web | `https://github.com/mamugo1432/Analistock-Client` |
| Analistock · Código API | `https://github.com/mamugo1432/api-25-26-mamugo1432` |
| Analistock · Documentación de la API | `https://api-25-26-mamugo1432.onrender.com/swagger-ui/index.html#/` |
| Road To Bronze · Ver demo | `https://road-to-bronze.vercel.app/` |
| Road To Bronze · Código | `https://github.com/mamugo1432/sdd-roadToBronze` |

El tercer proyecto, cuando Manuel lo añada, será un objeto más de `projects`
con el mismo esquema; no requiere cambios en `CardProject` ni en `Projects`.

### Navegación y estado activo

- Barra fija con `scroll-padding-top: 5rem`; una sola fila a partir de 768 px.
- Estado activo: `IntersectionObserver` sobre una banda central del viewport con
  `rootMargin: '-35% 0px -55% 0px'`; se marca la primera sección visible en orden
  de lectura y se limpia el estado cuando el hero ocupa la banda. Al pulsar un
  enlace se marca de inmediato. Sin listeners de scroll.
- Si el navegador no soporta `IntersectionObserver`: todo el contenido es visible
  y la navegación funciona sin estado activo.
- `<details>` móvil: el resumen se oculta por CSS a ≥ 768 px y se muestra la lista
  de escritorio; a < 768 px la lista de escritorio no se muestra. Un `<details>`
  abierto que pase a ≥ 768 px no debe duplicar enlaces visibles.
- El desplazamiento suave se implementa en CSS (`scroll-behavior: smooth`) y se
  anula con `prefers-reduced-motion: reduce`; no se usa JavaScript para animar el
  scroll.

### Imágenes y capturas

- Capturas nuevas en `src/media/projects/`, optimizadas en WebP o PNG, con ancho
  ≥ 1600 px. Las capturas de proyecto se cargan con `loading="lazy"` y
  `decoding="async"` salvo que alguna quedara por encima del pliegue; el retrato
  del hero usa `fetchpriority="high"`. Ninguna captura de proyecto va en el hero.
- Obtención: navegador headless (Chromium vía Playwright, fuera del proyecto),
  viewport 1440×900 con `deviceScaleFactor: 2`, captura solo del viewport (sin
  barra del navegador ni barra de scroll), sin sesiones ajenas, datos personales
  ni banners de cookies. Esperar a que carguen fuentes e imágenes y a que
  desaparezcan spinners y estados de carga. Revisar cada captura antes de
  integrarla.
- Si una imagen falla en carga, `onError` omite esa captura (o, si el archivo
  existe, muestra su texto alternativo) sin placeholder ni logo; si falla el
  retrato, el hero pasa a una columna.
- Capturas previstas:
  - **Analistock**: vista pública del listado de valores en
    `https://analistock-client.vercel.app/stocks` con los datos cargados; segunda
    captura de la documentación Swagger en
    `https://api-25-26-mamugo1432.onrender.com/swagger-ui/index.html#/`.
  - **Road To Bronze**: `https://road-to-bronze.vercel.app/tournament` y
    `https://road-to-bronze.vercel.app/players`, ambas en viewport 1440×900 para
    que midan exactamente lo mismo (2880×1800).
- Comprobación de demos (17/12/2026): la ruta `/stocks` del cliente es pública y
  la API responde 200 en `/stocks?pageNum=1&pageSize=6` con datos; Swagger
  responde 200. Revalidar antes de publicar según RF-16.
- **Arranque en Render**: la API puede estar dormida. Antes de capturar o
  verificar, esperar hasta que `GET /stocks?pageNum=1&pageSize=6` devuelva 200
  con contenido no vacío y el cliente muestre las tarjetas de valores; máximo
  90 s por intento y hasta dos reintentos. No capturar pantallas de login,
  spinner, error ni contenido vacío. Si la demo sigue fallando tras los
  reintentos, no se publica esa captura y se resuelve la demo antes de publicar
  el proyecto.
- Si la demo exige login en el futuro, se ofrece una cuenta de prueba pública
  (visible en `demoNote` o en el README) y la captura muestra el contenido ya
  autenticado; nunca se usan credenciales personales.

### Verificación manual

No se añaden tests al proyecto del portfolio. La verificación se hace con
`npm run lint`, `npm run build`, revisión visual en `npm run dev` y capturas en
320, 390, 768, 1024 y 1440 px, además de las comprobaciones de foco, contraste,
`prefers-reduced-motion` y estado activo descritas en las secciones anteriores.

## Casos límite

- **Viewport de 320 px**: sin scroll horizontal; nombre del hero y email del
  footer envuelven sin cortarse (`overflow-wrap: anywhere` en el email); la línea
  de disponibilidad también envuelve sin desbordar.
- **Zoom 200 %**: el contenido se reordena sin pérdida de información ni scroll
  horizontal.
- **Capturas de un mismo proyecto**: se toman en el mismo viewport (1440×900, 2×)
  para compartir tamaño exacto; si en el futuro una captura tiene otra proporción,
  conserva su proporción natural sin recortarse ni forzarse.
- **Retrato ausente o fallido**: hero a una columna, sin placeholder ni logo.
- **Proyecto sin capturas** (demo caída o sin captura válida): el bloque pasa de
  la cabecera a la ficha de datos y enlaces, sin hueco reservado.
- **Demo con login sin cuenta de prueba pública**: no se publica como evidencia
  hasta ofrecer acceso público o cuenta de prueba (RF-16).
- **API de Render dormida**: esperar el arranque según «Detalles técnicos →
  Imágenes y capturas»; si no responde a tiempo, no se publica captura nueva y se
  resuelve la demo antes de publicar.
- **Final del scroll con el footer en la banda activa**: se mantiene activa la
  última sección de la navegación (Tecnologías), porque el estado solo cambia
  cuando una sección cruza la banda.
- **Recarga con ancla** (`#proyectos`): `scroll-padding-top` evita que la barra
  tape el título; no hay reveal que ocultar.
- **Navegador sin `IntersectionObserver`**: todo el contenido es visible; la
  navegación funciona sin estado activo.
- **`<details>` abierto en móvil al ampliar a ≥ 768 px**: el resumen se oculta
  por CSS y la lista de escritorio se muestra; el panel no duplica enlaces
  visibles.
- **Fuente variable no cargada**: se usa la pila de reserva sin roturas de
  layout.
- **Dos enlaces «Código» en Analistock**: las etiquetas diferencian «Código web»
  y «Código API».
- **Tercer proyecto ausente o en desarrollo**: no se muestra hueco, marcador ni
  texto de «próximamente»; cuando llegue un objeto válido a `projects.ts`, se
  renderiza automáticamente (RF-9).

## Checklist de finalización

### Contenido y datos

- [ ] El hero muestra «Desarrollador full stack junior», el tagline único
      («Construyo aplicaciones web full stack…») y la línea «Disponibilidad
      inmediata. Sevilla. Cualquier modalidad.».
- [ ] Bio, experiencia, tecnologías y contacto coinciden con los textos
      aprobados; sin erratas en nombres de tecnologías.
- [ ] Hay exactamente dos proyectos publicados (Analistock y Road To Bronze),
      cada uno con resultado, qué es, mi papel, decisión técnica, stack,
      capturas y todos sus enlaces.
- [ ] La decisión técnica de Analistock está confirmada y ya no queda
      `[PENDIENTE]` visible en la página.
- [ ] No hay afirmaciones no confirmadas ni datos inventados.
- [ ] La estructura admite un tercer proyecto sin cambios de código y no se
      muestra hueco, marcador ni «próximamente».

### Evidencia y demos

- [ ] Se cumple RF-16: cada demo se abre en incógnito y, desde estado frío,
      muestra su funcionalidad principal sin registro (o con cuenta de prueba
      pública visible).
- [ ] Analistock muestra el listado de valores en `/stocks` tras el arranque de
      la API en Render; no se toma como captura la pantalla de acceso.
- [ ] Las capturas son reales, están revisadas, tienen el mismo viewport por
      proyecto, y su `alt` y pie describen lo que muestran.
- [ ] Todos los enlaces de demo, código, documentación, CV, email, GitHub y
      LinkedIn funcionan.

### Diseño y movimiento

- [ ] Checklist de anti-patrones a cero: ninguno de los 14 puntos aparece en
      código ni en pantalla.
- [ ] Paleta, tipografía Archivo, retícula, filetes y composición cumplen el
      sistema de diseño.
- [ ] El desplazamiento suave funciona como excepción declarada y desaparece
      con `prefers-reduced-motion: reduce`, junto con las transiciones.

### Accesibilidad y responsive

- [ ] Foco visible en todas las superficies, incluido el footer negro; enlace
      de salto operativo; navegación completa por teclado.
- [ ] Contraste AA verificado con calculadora sobre los tokens finales.
- [ ] Revisión manual en 320, 390, 768, 1024 y 1440 px sin solapamientos ni
      scroll horizontal; zoom al 200 % sin pérdida de contenido.
- [ ] Objetivos táctiles ≥ 44 px; `<details>` móvil se abre, cierra y no
      duplica enlaces al ampliar.

### Técnicos

- [ ] Todo el contenido sale de `src/data/` tipado; ningún texto aprobado está
      en JSX.
- [ ] `npm run lint` y `npm run build` terminan sin errores.
- [ ] No se han modificado `eslint.config.js`, `tsconfig*.json`, `.gitignore`,
      `public/` ni `src/assets/`.

### Tarea paralela: READMEs

- [ ] README de `Analistock-Client` reescrito con la estructura de Emory.
- [ ] README de `api-25-26-mamugo1432` creado con la estructura de Emory.
- [ ] README de `sdd-roadToBronze` completado con resultado, aprendizaje,
      demo y capturas.

### Cierre

- [ ] Las preguntas pendientes bloqueantes están resueltas antes de publicar; el
      resto quedan documentadas y fuera de esta publicación.

## Fuentes

| Fuente | Qué es | Qué se toma y cómo se aplica | Verificación |
|---|---|---|---|
| MIT MechE Communication Lab — *CommKit · Portfolio* (`https://mitcommlab.mit.edu/meche/commkit/portfolio/`) | Guía del **Departamento de Ingeniería Mecánica** del MIT; no es una guía de software. | Se toma solo lo transferible: 3–4 proyectos más relevantes, lectura en 30–60 s, diseño limpio y consistente, visuales como herramienta principal, nombre y contacto visibles; por proyecto, objetivo, visuales, contribución técnica concreta, detalle técnico justo, resultado y evaluación frente al objetivo; pirámide invertida. No se traslada «un proyecto por página» ni los ejemplos físicos. | Enlace y texto verificados el 17/12/2026. |
| Emory University, Career and Professional Development — *Technical Portfolio Guide* (actualización 2026) (`https://cdn.uconnectlabs.com/wp-content/uploads/sites/139/2025/07/TechnicalPortfolioGuide_UPDATED2026.pdf`) | Guía para perfiles técnicos, centrada también en GitHub. | Mínimo 3 proyectos alineados con el puesto; un proyecto pequeño terminado vale más que uno ambicioso a medias; cada proyecto con algo comprobable (demo, capturas o enlace); README por repositorio con qué hace, funcionalidades, tecnologías, resultado, cómo ejecutarlo, qué aprendió y capturas o demo. | Enlace accesible (HTTP 200); el contenido citado es el aportado por Manuel en el encargo; el texto del PDF no se ha extraído en esta revisión. |
| MIT CAPD — *Portfolios* (`https://capd.mit.edu/channels/portfolios/`) y *Getting started on your portfolio* (`https://capd.mit.edu/getting-started-on-your-portfolio/`) | Servicio de orientación profesional del MIT. | Adaptar el portfolio al campo y al objetivo profesional; «less is more»; proyectos relevantes para el puesto; historia; bio profesional; equilibrio entre trabajo individual y en equipo; skills; navegación clara. La página enlazada propone 4–5 proyectos. | Enlaces y texto verificados el 17/12/2026. |
| Harvard FAS · Mignone Center for Career Success — *Portfolio Tools* (`https://careerservices.fas.harvard.edu/resources/portfolio-tools/`) | Recursos del centro de carrera de Harvard FAS. | El portfolio como activo, especialmente para campos creativos, técnicos y de ingeniería; recomienda plataformas (Adobe Portfolio, GitHub Pages) y Cofolios como ejemplos reales de portfolios de estudiantes. No es una lista de requisitos de contenido. | Enlace y texto verificados el 17/12/2026. |
| Anthropic — skill público *frontend-design* (`https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md`) | Guía de diseño de interfaz publicada por Anthropic. | Evitar los defaults que delatan una página generada: crema + serif de alto contraste + terracota, etiquetas en mayúsculas, cadenas con `·`, mono para etiquetas, flechas en enlaces, numeración sin secuencia, reveal por sección y hover en cada tarjeta; concentrar la audacia en un solo lugar. | Enlace y texto verificados el 17/12/2026. |
| Allsite — *Staying One Step Ahead of AI Slop* (27/11/2026) (`https://www.allsite.pro/insights/staying-ahead-of-ai-slop`) | Artículo de opinión de un estudio de marca y web. | Los modelos producen la media de la web; pistas actuales como degradados morados, crema y terracota, titulares serif, rejillas de tarjetas y etiquetas en mayúsculas; la salida es un punto de vista propio, una elección que el modelo no haría por defecto, personas y fotografía reales, y usar la IA para producción y no para el gusto. | Enlace y texto verificados el 17/12/2026. |
| Paralect — *Signs of AI slop in design: 21 patterns…* (`https://www.paralect.com/blog/signs-of-ai-slop-in-design`) | Artículo de un estudio de producto. | Patrones a evitar: bordes alrededor de cada bloque, eyebrows en mayúsculas, badges y puntos sin significado, mono para etiquetas, placeholders en lugar de imágenes reales, radios y sombras uniformes, contraste bajo, animaciones de aparición en cada bloque y movimiento decorativo. | Enlace y texto verificados el 17/12/2026. |

**Decisiones estéticas propias**: la dirección «Hoja de datos», la paleta
blanco/negro/verde `#0B6E4F`, la tipografía Archivo, la retícula, la composición,
el retrato en el hero y el movimiento mínimo son decisiones de Manuel. No
proceden de las fuentes académicas ni se presentan como recomendaciones suyas.

**Tensiones con las fuentes y propuestas (sin cambiar sin aprobación)**:

1. **Número de proyectos**: CommKit recomienda 3–4, Emory pide mínimo 3 y CAPD
   propone 4–5; el portfolio publica 2. Decisión mantenida: publicar solo
   proyectos reales y dejar la estructura preparada para un tercero, sin hueco
   vacío. Propuesta: publicar el tercero en cuanto Manuel lo termine, sin
   adelantarlo.
2. **Cantidad de visuales**: CommKit sugiere 2–6 visuales por proyecto y que
   ocupen alrededor del 70 % del espacio; aquí hay como máximo 2 capturas por
   proyecto. Propuesta: mantener 2 por ahora y, si al añadir el tercer proyecto
   una captura adicional aporta información no redundante, valorarla.
3. **Un proyecto por página frente a página única**: CommKit plantea un proyecto
   por página; este portfolio es de una sola página. Propuesta: mantener la
   página única mientras sean 2–3 proyectos; si el catálogo crece, replantearlo
   requeriría aprobación porque implicaría router.
4. **Rasgos de «plantilla» en la superficie de «Hoja de datos»**: Anthropic y
   Paralect advierten de radios cero, filetes finos, una sola familia y un único
   acento como posibles señales de plantilla. La dirección se diferencia por el
   fondo blanco (no oscuro), el verde señal `#0B6E4F` (no verde ácido), el uso de
   filetes solo para filas reales, la ausencia de columnas de periódico y el
   apoyo en retrato y capturas reales. Propuesta: mantener la dirección; si en
   revisión visual se percibiera genérica, reducir filetes o ajustar el acento,
   siempre con aprobación previa.

## Preguntas pendientes

- `[PENDIENTE: Analistock — confirmar qué decisión técnica destacar.]` La
  candidata ya documentada en los datos es la arquitectura hexagonal y DDD de la
  API; si hay otra (por ejemplo, de modelado o de seguridad), hay que indicarla
  para sustituir el texto de `decision`.
- `[PENDIENTE: Analistock — qué aprendiste.]` Necesario para el README y
  opcional para la ficha del proyecto.
- `[PENDIENTE: Road To Bronze — qué aprendiste.]` Necesario para el README y
  opcional para la ficha del proyecto.
- `[PENDIENTE: resultado verificable de cada proyecto.]` Si existen nota, uso
  real, reconocimiento o cifras verificables, hay que aportarlos; si no, se
  mantiene el resultado cualitativo ya aprobado (demo desplegada, documentación y
  tests) sin inventar métricas.
- `[PENDIENTE: datos del tercer proyecto cuando Manuel lo termine.]` Título,
  resultado, descripción, papel, decisión técnica, stack, enlaces, capturas y
  aprendizaje; no bloquea esta publicación y no se muestra ningún hueco entre
  tanto.
- `[PENDIENTE: cuenta de prueba de Analistock si la demo deja de ser pública.]`
  Actualmente `/stocks` carga sin registro y la API responde; si se exigiera
  sesión, hay que facilitar una cuenta de prueba pública o un acceso público
  antes de publicar (RF-16).
- `[PENDIENTE: CV actualizado.]` Confirmar que el PDF enlazado refleja
  «Desarrollador full stack junior», Sevilla y disponibilidad inmediata.

## Cambios respecto a la spec original

| Qué cambió | Por qué |
|---|---|
| La spec pasa a ser un documento de requisitos sin estado ni notas de implementación; las notas históricas se mueven a `notas-implementacion.md`. | Eliminar el registro de implementación y la contradicción de una spec «implementada» que a la vez decía «sin tocar código». |
| El puesto objetivo «Desarrollador full stack junior» y la disponibilidad (inmediata, Sevilla, cualquier modalidad) se añaden al contenido aprobado y al hero. | El lector debe saber en el hero qué puesto busca Manuel; antes no se decía. |
| El tagline queda en una sola versión: «Construyo aplicaciones web full stack con React, TypeScript, Java y Spring Boot.». | Había dos versiones distintas entre los textos aprobados y las notas de implementación; se evita repetir el rol. |
| El desplazamiento suave se declara como excepción única al movimiento mínimo; `prefers-reduced-motion` desactiva también ese desplazamiento. | Antes se pedía a la vez desplazamiento suave y que las transiciones de color fueran el único movimiento. |
| Se elimina el resto de la versión anterior que cargaba una captura de Analistock en el hero con `fetchpriority="high"`. | El hero solo muestra el retrato; las capturas de proyecto van en Proyectos y con carga diferida. |
| Cada proyecto añade resultado explícito, papel concreto (Analistock individual y TFG de DAW; Road To Bronze: idea, spec/plan/tareas por prompts, código y tests con OpenCode) y una decisión técnica destacada. | Los textos anteriores describían qué es cada proyecto, pero no qué consiguió Manuel ni qué decisiones tomó. |
| Se exige antes de publicar que la demo funcione sin registro o con cuenta de prueba pública; la captura de Analistock muestra el listado de valores y no la pantalla de acceso; se documenta la espera de arranque de la API en Render. | El panel de Analistock devolvió HTTP 500 y la captura era el login; además Render duerme la API. |
| La lista de proyectos es extensible por datos, con la estructura preparada para un tercero, sin inventarlo ni publicar hueco vacío. | Las fuentes piden 3 o más proyectos, pero Manuel tiene el tercero en desarrollo y lo añadirá él mismo. |
| Cada requisito funcional (RF-1 a RF-18) incluye criterio de aceptación; se añaden RF de extensibilidad y de evidencia publicable. | Toda la spec debe poder verificarse sin interpretación. |
| Accesibilidad y responsive se concretan en una tabla verificable (WCAG AA, reflujo, zoom 200 %, foco no oculto, objetivos táctiles, contraste) y anchos de prueba. | Pasar de principios generales a criterios comprobables. |
| Se añade la revisión de README como tarea paralela fuera del código del portfolio, con la estructura de Emory. | Emory lo exige por repositorio y no debe mezclarse con el código de la página. |
| Se corrigen y verifican las fuentes: MIT CommKit es de Ingeniería Mecánica; se comprueban Harvard, Anthropic, Allsite y Paralect, y se añaden las tensiones con las fuentes. La estética se atribuye a Manuel. | Corregir atribuciones, no citar fuentes sin comprobar y señalar los choques sin cambiar decisiones sin aprobación. |
| Se añade la sección «Preguntas pendientes» con lo que falta confirmar. | No inventar decisiones técnicas, aprendizajes, resultados ni datos del tercer proyecto. |

# Notas de implementación históricas — Spec 002 «Hoja de datos»

> Archivo histórico. No forma parte de los requisitos de la spec 002 ni debe
> usarse como fuente de verdad para nuevas implementaciones. Se conserva el
> registro tal como estaba en la versión anterior de `spec.md`.

- **Capturas reales** obtenidas de las demos el 16/12/2026 con Chromium vía
  Playwright (viewport 1440×900, `deviceScaleFactor: 2`, captura de viewport) y
  guardadas como WebP de 2880×1800 en `src/media/projects/`:
  - `analistock-client.webp`: pantalla pública de acceso (`/login`). La ruta
    `/stocks` devolvió HTTP 500 (`/stocks?pageNum=1&pageSize=6`), por lo que se
    usó la vista pública accesible más representativa; el pie se ajustó a
    «Analistock — acceso al cliente web».
  - `analistock-api.webp`: Swagger UI en viewport, para conservar proporción
    apaisada junto a la captura del cliente; pie «Analistock API — documentación
    Swagger».
  - `road-to-bronze-tournament.webp`: viewport de `/tournament` (cabecera y
    primeros partidos); pie «Road To Bronze — recorrido de la selección».
  - `road-to-bronze-players.webp`: viewport de `/players` (cabecera y primeras
    fichas); pie «Road To Bronze — plantilla».
  - Las dos capturas de Road To Bronze se rehicieron en viewport 1440×900 para
    que midieran lo mismo (2880×1800) tras el aviso de Manuel; antes eran
    capturas de página completa con alturas distintas (3336 y 3634 px). Los
    `alt` se ajustaron a lo que muestran realmente.
- **Ajustes tras revisión**: el hero pasa a usar `profile.photo` en columnas
  8–12 con tamaño grande y proporción natural, rol arriba en `--signal`, filete
  `--rule` sobre la fila de contacto y fallback a una columna si falla el
  retrato; se eliminó la captura de Analistock del hero. «Sobre mí» se movió
  justo después del hero y quedó solo con la bio (sin retrato duplicado). El
  orden de secciones y de `NAV_ITEMS` pasa a Sobre mí, Proyectos, Experiencia,
  Tecnologías. Se actualizaron `App.tsx`, `Header`, `AboutMe`, `navigation.ts`
  y `projects.ts`.
- **Desviación de texto**: `profile.tagline` se ajustó a «Construyo aplicaciones
  web full stack con React, TypeScript, Java y Spring Boot.» para no repetir en
  el hero la línea de rol `profile.role` («Desarrollador de software»). El resto
  de textos aprobados se mantiene.
- **Fuente**: se importa `@fontsource-variable/archivo/wdth.css` (mismo paquete)
  porque expone el eje `wdth` usado mediante `font-stretch`; el subconjunto
  latin se carga por `unicode-range`.
- **Imágenes**: las capturas usan WebP optimizado; si una imagen falla en carga,
  `onError` omite esa captura y el hero pasa a una columna si falla el retrato.
- **Verificación**: `npm run lint` y `npm run build` terminan sin errores;
  revisión con Playwright en 320, 390, 768, 1024 y 1440 px sin scroll
  horizontal; navegación activa, `<details>` móvil, foco visible (incluido el
  footer), `prefers-reduced-motion` y carga diferida de capturas comprobados.
  Contraste calculado: `--muted`/blanco 8,34:1; `--signal`/blanco y blanco/
  `--signal` 6,25:1; `--signal-light`/negro 11,56:1; `--on-black-muted`/negro
  10,59:1.

## Reimplementación tras la reescritura de la spec (17/12/2026)

- **Hero y perfil**: `profile.role` pasa a «Desarrollador full stack junior»,
  `profile.bio` adopta el texto aprobado con DAW y se añade
  `profile.availability` (`status`, `location`, `workMode`), que el hero concatena
  en la línea «Disponibilidad inmediata. Sevilla. Cualquier modalidad.».
- **Proyectos**: `ProjectData` incorpora `decision` y se muestran los textos
  aprobados de resultado, descripción, papel y decisión técnica de Analistock y
  Road To Bronze. La ficha `<dl>` pasa a cuatro filas con «Decisión técnica».
  Para Analistock se usa la candidata ya documentada (arquitectura hexagonal y
  DDD en la API); queda pendiente de confirmación por Manuel.
- **Etiquetas**: los textos de interfaz (títulos de sección, acciones, etiquetas
  de ficha, «Secciones», «CV», salto de contenido y aria-labels) se mueven a
  `src/data/labels.ts` para que ningún texto de contenido quede en JSX. La marca
  de `SiteNav` muestra el nombre completo «Manuel Muñoz Gómez».
- **Captura de Analistock**: `src/media/projects/analistock-client.webp` se
  sustituye por una captura real de `https://analistock-client.vercel.app/stocks`
  tomada el 17/12/2026 con Chromium (viewport 1440×900, `deviceScaleFactor: 2`,
  WebP 2880×1800) tras esperar a que la API de Render respondiera 200 con datos;
  muestra el listado de valores con Apple, Tesla, Amazon, Microsoft, NVIDIA y
  Alphabet. Se actualizan su pie aprobado y su `alt`.
- **Verificación**: `npm run lint` y `npm run build` sin errores; revisión con
  Playwright en 320, 390, 768, 1024 y 1440 px sin scroll horizontal, barra en una
  fila, `<details>` móvil operativo, estado activo, movimiento reducido y
  dimensiones 2880×1800 de las cuatro capturas.

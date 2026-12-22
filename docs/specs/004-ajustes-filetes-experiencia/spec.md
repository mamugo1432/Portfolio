# Spec 004 — Ajuste de filetes en hero y experiencia, y realce de la nota

> **Estado:** aprobada por Manuel el 21/12/2026 e implementada.
> Complementa la [Spec 002 — Identidad visual](../002-identidad-visual/spec.md)
> (hero) y la [Spec 003 — Experiencia unificada por fases](../003-experiencia-por-fases/spec.md)
> (sección Experiencia). En lo que difiera de ellas, prevalece esta spec.

## Contexto

Manuel percibe «muchas líneas como si fueran `<hr>`» que no encuentra en el
HTML. Son bordes CSS (`border-top`/`border-bottom` de 1 px `--rule`) aplicados
a contenedores reales, no elementos `<hr>`. Solicita:

1. Quitar la línea que separa las acciones del hero («Descargar CV» y «Ver
   proyectos») de la fila de contacto Email, GitHub y LinkedIn.
2. Quitar la línea que separa la cabecera «CaixaBank Tech / Desarrollador de
   software dual» de las fases con sus fechas y textos.
3. Dar a «Experiencia laboral remunerada» un estilo distinto para remarcarlo.

## Alcance

- `src/components/Header/Header.css`: eliminar el filete superior de
  `.hero__contact`.
- `src/components/CardExperience/CardExperience.css`: eliminar el filete
  inferior de `.experience-card__header`; ajustar el espaciado para que la
  cabecera y la primera fase se lean como un mismo bloque; destacar
  `.experience-card__note`.
- Sin cambios en datos, JSX, textos, paleta, tipografía ni otras secciones.

## Requisitos

- **RF-1 · Hero sin filete bajo las acciones:** entre la fila de acciones y la
  lista de contacto solo hay espacio vertical; no se renderiza ni `border-top`
  ni `<hr>`. Se conserva la separación visual por espaciado y los enlaces
  mantienen su altura táctil.
- **RF-2 · Experiencia sin filete tras la cabecera:** no hay borde entre la
  cabecera de empresa/puesto y la primera fase. Se conserva el filete de 1 px
  `--rule` entre fases y entre empresas cuando haya más de una. El espaciado
  entre cabecera y primera fase se reduce para que formen una unidad.
- **RF-3 · Nota destacada:** «Experiencia laboral remunerada» se muestra en
  `--signal`, peso 700, sin mayúsculas forzadas, sin fondo ni borde. El
  contraste de `--signal` sobre blanco (6,25:1) cumple WCAG AA. Las fases sin
  nota no cambian.
- **RF-4 · Sin regresiones:** resto de filetes (cabecera de nav, enlaces
  activos, entre proyectos, bordes de capturas y retrato, entre fases,
  tecnologías y footer) se mantienen. `npm run lint` y `npm run build` pasan.
  Sin scroll horizontal en 320, 390, 768, 1024 y 1440 px.

## Notas de implementación

- Los filetes son bordes CSS; no existe ningún `<hr>` en la página.
- `Header.css`: se elimina `border-top` de `.hero__contact`; se mantiene el
  espaciado vertical.
- `CardExperience.css`: se elimina `border-bottom` de `.experience-card__header`
  y se ajusta su padding inferior; se mantiene `border-top` entre fases.
- `.experience-card__note`: `color: var(--signal)` y `font-weight: 700`.
- Specs 002 y 003 actualizadas para reflejar estos cambios.

## Verificación realizada (21/12/2026)

- `npm run lint` y `npm run build` terminan sin errores.
- Brave headless (Chrome 159) vía CDP en 320, 390, 768, 1024 y 1440 px:
  `document.querySelectorAll('hr').length` es 0; `.hero__contact` y
  `.experience-card__header` tienen `border` computado `0px none`; los bordes
  superiores de las fases son `[0px none, 1px solid]` (solo separa entre fases);
  la nota computa `rgb(11, 110, 79)` (`--signal`), peso 700, 15 px; sin scroll
  horizontal en ningún ancho.
- Capturas revisadas en 390 y 1440 px para hero y experiencia.

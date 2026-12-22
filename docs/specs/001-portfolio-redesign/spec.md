# Spec 001 — Rediseño del portfolio

> **Estado: sustituida.** La identidad visual vigente es la
> [Spec 002 — Identidad visual «Editorial técnica»](../002-identidad-visual/spec.md),
> que reemplaza la paleta azul, la fuente del sistema y las restricciones de
> alcance fijadas aquí. Este documento se conserva solo como histórico.

## Contexto y objetivo
La web funciona pero el diseño se percibe irregular: espaciados a base de
`margin-left` fijos, encabezados de sección sin jerarquía consistente,
elementos decorativos sueltos (`<hr>` genérico) y ninguna guía para el
scroll. El objetivo es elevar la calidad percibida del portfolio manteniendo
**la misma paleta de colores** y el **tono claro** actual, sin cambiar
contenidos ni añadir dependencias.

## Usuarios / actores
- Reclutador o cliente que visita la web desde escritorio o móvil y decide en
  pocos segundos si el perfil es interesante.
- Persona que navega entre secciones y necesita localizar la información
  rápidamente.
- Desarrollador (el dueño del repo) que mantiene el código después.

## Historias de usuario
- H1: Como reclutador quiero una primera impresión cuidada para que el perfil
  parezca profesional sin leer el contenido.
- H2: Como visitante quiero una navegación visible entre secciones para
  moverme sin usar la barra de scroll del navegador.
- H3: Como visitante quiero que las secciones aparezcan de forma ordenada al
  hacer scroll para percibir una lectura guiada.
- H4: Como usuario de móvil quiero los mismos niveles de jerarquía y
  contraste que en escritorio para no perder información.

## Requisitos funcionales (criterios de aceptación en EARS)
- RF-1: CUANDO el usuario pulsa un enlace de la navegación, EL SISTEMA
  desplaza la página de forma suave hasta la sección indicada y resalta el
  enlace como activo.
- RF-2: MIENTRAS la página está desplazada, EL SISTEMA mantiene la barra de
  navegación visible en la parte superior sin cubrir el contenido de la
  sección (offset de anclaje compensado).
- RF-3: CUANDO una sección entra en el viewport, EL SISTEMA la muestra con
  una animación de aparición corta (opacidad + desplazamiento vertical
  pequeño), ejecutándose una sola vez por sección.
- RF-4: CUANDO `prefers-reduced-motion: reduce` está activo, EL SISTEMA
  muestra todo el contenido sin animaciones ni desplazamiento suave.
- RF-5: CUANDO el usuario interactúa con un botón, enlace o tarjeta, EL
  SISTEMA proporciona una respuesta visual de hover/focus en ≤200 ms (color, borde,
  elevación o transformación), sin cambiar el layout.
- RF-6: EL SISTEMA aplica un espaciado vertical consistente entre todas las
  secciones y una retícula/alineación común (mismo eje izquierdo o centrado)
  para los títulos `h2` y su contenido.
- RF-7: EL SISTEMA elimina el `<hr>` decorativo de `App.tsx`, sustituyéndolo
  por separación visual (espaciado y/o línea decorativa de sección) coherente
  con la paleta.
- RF-8: EL SISTEMA respeta la paleta existente: azules `#00a8ff`,
  `#0080cc`, `#00d4ff`, fondo claro `rgb(202,224,255)`, texto oscuro
  `#0a0e27`/`#1a3a52`. No se introducen colores nuevos fuera de estas
  variables ni sus variantes con alfa.
- RF-9: CUANDO la viewport baja de 768px, EL SISTEMA muestra la navegación
  en un patrón accesible (sin solapamientos) y las secciones siguen
  apiladas en una columna legible.
- RF-10: EL SISTEMA mantiene el contraste mínimo AA (4.5:1) en texto
  principal y en los estados de foco visibles de todo elemento interactivo.
- RF-11: EL SISTEMA mantiene `npm run lint` y `npm run build` sin errores
  tras la implementación.

## Requisitos no funcionales
- Sin dependencias nuevas: CSS puro (incluidas animaciones y transiciones),
  sin librerías de UI ni de scroll.
- Sin `window.scrollY`/listeners de scroll pesados: usar Intersection
  Observer y `position: sticky`; el coste por frame debe ser mínimo.
- Rendimiento: animaciones limitadas a `opacity` y `transform` (propiedades
  con `compositing`), sin animar `top`/`margin`.
- Responsive: diseño móvil primero, escalando a tablet (768px) y escritorio
  (1024px+), sin romper los breakpoints ya existentes.
- Tipografía: se mantiene la fuente del sistema; la jerarquía se logra con
  tamaño, peso y espaciado.
- Idioma: textos de UI y comentarios en español.

## Casos límite
- Sección muy corta (p. ej. "Sobre Mí") a la que se llega al final del
  scroll: la navegación debe seguir marcando correctamente el activo.
- Viewport muy estrecha (<480px): la navegación no debe desbordar el ancho.
- Múltiples secciones visibles a la vez: se marca como activa la primera
  visible en orden de lectura.
- Recarga con un anclaje en la URL (`#proyectos`): la sección debe mostrarse
  sin quedarse invisible por la animación de aparición.
- Imágenes de proyectos con distintas proporciones: no deben desequilibrar
  la retícula.

## Fuera de alcance
- Cambios de contenido (textos, proyectos, experiencia, tecnologías).
- Footer (no aprobado en esta iteración).
- Cambios de paleta o del tono claro de la web.
- Nuevas dependencias, fuentes tipográficas externas, router o state
  libraries.
- Modificar `eslint.config.js`, `tsconfig*.json`, `package.json`,
  `.gitignore`, `public/` o `src/assets/`.
- Tests (no existen en este proyecto).
- Refactors de TypeScript no relacionados con el diseño.

## Criterios de finalización
- `npm run lint` y `npm run build` terminan sin errores.
- Demo manual en `npm run dev` con checklist:
  - Nav sticky visible, enlaces que llevan a cada sección y marcan activo.
  - Cada sección aparece una sola vez al hacer scroll y es visible si se
    recarga con anclaje.
  - Hover/focus con respuesta visual en botones, enlaces y tarjetas.
  - Sin animaciones con `prefers-reduced-motion`.
  - Revisión en 320px, 768px y 1280px sin solapamientos ni scroll horizontal.
- El spec refleja lo realmente implementado y se anotan las desviaciones.

## Dudas abiertas
- [NECESITA ACLARACIÓN] El nombre del fichero CSS de `CardProjects` es
  `CardProject.css` y el de un componente es `CardExerience.tsx`: ¿se
  renombran en esta spec (rompe imports) o se dejan para otra iteración?

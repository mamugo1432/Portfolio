import analistockClient from '../media/projects/analistock-client.webp';
import analistockApi from '../media/projects/analistock-api.webp';
import roadToBronzeTournament from '../media/projects/road-to-bronze-tournament.webp';
import roadToBronzePlayers from '../media/projects/road-to-bronze-players.webp';

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectData {
  title: string;
  summary: string;
  description: string;
  role: string;
  decision: string;
  technologies: string[];
  images: ProjectImage[];
  links: ProjectLink[];
}

export const projects: ProjectData[] = [
  {
    title: 'Analistock',
    summary:
      'Aplicación web de análisis de inversiones: indicadores financieros fundamentales y consejos de inversores, con cliente y API propios desplegados y documentación Swagger.',
    description:
      'Aplicación web de análisis de inversiones con indicadores financieros fundamentales y consejos de inversores.',
    role: 'Proyecto de fin de grado de Desarrollo de Aplicaciones Web (DAW), individual. Construí el cliente web con React, TypeScript y Bootstrap, la API con Java, Spring Boot y MySQL, y su documentación Swagger.',
    decision:
      'API monolítica MVC en tres capas (modelo, servicio y controlador) con persistencia en MySQL, y frontend en React con TypeScript que usa Context, rutas protegidas con guardianes y Material UI.',
    technologies: ['React', 'TypeScript', 'Bootstrap', 'Java', 'Spring Boot', 'MySQL'],
    images: [
      {
        src: analistockClient,
        alt: 'Listado de valores del cliente web de Analistock con las tarjetas de Apple, Tesla, Amazon, Microsoft, NVIDIA y Alphabet, el aviso del indicador de riesgo y la paginación.',
        caption: 'Analistock — listado de valores en el cliente web',
      },
      {
        src: analistockApi,
        alt: 'Documentación Swagger de la API de Analistock con el título de la API y los endpoints de autorización y autores.',
        caption: 'Analistock API — documentación Swagger',
      },
    ],
    links: [
      {
        label: 'Ver demo',
        url: 'https://analistock-client.vercel.app',
      },
      {
        label: 'Código web',
        url: 'https://github.com/mamugo1432/Analistock-Client',
      },
      {
        label: 'Código API',
        url: 'https://github.com/mamugo1432/api-25-26-mamugo1432',
      },
      {
        label: 'Documentación de la API',
        url: 'https://api-25-26-mamugo1432.onrender.com/swagger-ui/index.html#/',
      },
    ],
  },
  {
    title: 'Road To Bronze',
    summary:
      'Web conmemorativa de la selección española femenina de baloncesto en el Mundial de Berlín 2026: recorrido del torneo y plantilla completa, desplegada y con tests.',
    description:
      'Página web del recorrido de la selección española femenina de baloncesto en el Mundial de Berlín 2026 y de la plantilla completa: resultados de cada partido y fichas de las 12 jugadoras.',
    role: 'Idea original. Redacté mediante prompts la spec, el plan y las tareas, y generé con OpenCode todo el código y los tests.',
    decision:
      'Spec Driven Development: declarar especificación, plan y tareas antes de generar el código, con tests de accesibilidad, validación de datos y responsive (Vitest).',
    technologies: ['React', 'TypeScript', 'Vitest', 'OpenCode'],
    images: [
      {
        src: roadToBronzeTournament,
        alt: 'Página del recorrido del torneo en Road To Bronze, con la cabecera y los primeros partidos de España en el Mundial de Berlín 2026.',
        caption: 'Road To Bronze — recorrido de la selección',
      },
      {
        src: roadToBronzePlayers,
        alt: 'Página de jugadoras de Road To Bronze con las primeras fichas de la selección española en el Mundial de Berlín 2026.',
        caption: 'Road To Bronze — plantilla',
      },
    ],
    links: [
      {
        label: 'Ver demo',
        url: 'https://road-to-bronze.vercel.app/',
      },
      {
        label: 'Código',
        url: 'https://github.com/mamugo1432/sdd-roadToBronze',
      },
    ],
  },
];

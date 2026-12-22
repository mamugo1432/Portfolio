import fotoPerfil from '../assets/Fotografía_Manuel_Muñoz_Gómez.jpg';
import cv from '../files/Currículum Manuel Muñoz Gómez.pdf';

export const profile = {
  name: 'Manuel Muñoz Gómez',
  role: 'Desarrollador full-stack junior',
  tagline:
    'Desarrollador Java y React, con prácticas en microservicios y arquitectura hexagonal en CaixaBank Tech.',
  bio: 'Soy Técnico Superior en Desarrollo de Aplicaciones Web y en mis prácticas en CaixaBank Tech trabajé en microservicios con Java 11 y arquitectura hexagonal además de realizar pruebas funcionales. Ahora desarrollo una aplicación de seguimiento de casos de prueba con Spring Boot y React, y busco mi primer puesto como desarrollador para aportar y seguir aprendiendo. Tengo un B2 de inglés y un B1 de francés.',//'Mi proyecto de fin de grado de Desarrollo de Aplicaciones Web (DAW) es Analistock: una aplicación de análisis de inversiones con cliente en React y TypeScript y una API en Java y Spring Boot con arquitectura hexagonal y DDD. En CaixaBank Tech he participado en un core bancario con microservicios y en una aplicación full stack. También he desarrollado Road To Bronze, una web conmemorativa de la selección española femenina de baloncesto en el Mundial de Berlín 2026, con Spec Driven Development y OpenCode.',
  availability: {
    status: 'Disponibilidad inmediata',
    location: 'Sevilla',
    workMode: 'Cualquier modalidad',
  },
  email: 'mamugo1432@gmail.com',
  cvUrl: cv,
  cvFileName: 'Currículum Manuel Muñoz Gómez.pdf',
  photo: fotoPerfil,
  photoAlt: 'Retrato de Manuel Muñoz Gómez',
} as const;

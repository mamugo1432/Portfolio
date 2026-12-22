export interface ExperiencePhase {
  initialDate: string;
  finishDate: string;
  optionalTitle?: string;
  contributions: string[];
}

export interface ExperienceData {
  companyName: string;
  title: string;
  phases: ExperiencePhase[];
}

export const experience: ExperienceData[] = [
  {
    companyName: 'CaixaBank Tech',
    title: 'Desarrollador de software dual',
    phases: [
      {
        initialDate: '2026 feb',
        finishDate: '2026 may',
        optionalTitle: 'Experiencia laboral remunerada',
        contributions: [
          'Desarrollé el backend de una API REST con Java y Spring Boot en un proyecto de core bancario, mediante microservicios basados en arquitectura hexagonal y principios de Domain-Driven Design (DDD).',
          'Colaboré en la validación funcional de los servicios mediante pruebas manuales con Postman y Bruno para asegurar la calidad y el correcto funcionamiento de la aplicación.',
        ],
      },
      {
        initialDate: '2025 abr',
        finishDate: '2025 may',
        contributions: [
          'Desarrollé una aplicación web full stack: construí la API REST con Java y Spring Boot e implementé la interfaz de usuario con React y TypeScript.',
          'Validé los servicios mediante pruebas con Postman y colaboré en el desarrollo de funcionalidades durante todo el ciclo de vida de la aplicación.',
        ],
      },
    ],
  },
];

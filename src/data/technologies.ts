export interface TechnologyGroup {
  label: string;
  items: string[];
}

export const technologies: TechnologyGroup[] = [
  {
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'MySQL', 'Oracle DB', 'PHP', 'PostgreSQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'Bootstrap'],
  },
  {
    label: 'Testing',
    items: ['JUnit', 'Selenium', 'Vitest', 'Postman', 'Bruno'],
  },
  {
    label: 'Entorno',
    items: ['Linux', 'OpenCode'],
  },
];

export interface SocialLink {
  url: string;
  label: string;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    url: 'mailto:mamugo1432@gmail.com',
    label: 'Email',
    external: false,
  },
  {
    url: 'https://github.com/mamugo1432',
    label: 'GitHub',
    external: true,
  },
  {
    url: 'https://www.linkedin.com/in/manuel-muñoz-gómez-4050ba2a7/',
    label: 'LinkedIn',
    external: true,
  },
];

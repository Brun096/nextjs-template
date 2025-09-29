export const locales = ['en', 'it', 'es', 'de'];
export const defaultLocale = 'en';

export const langs = [
  { code: 'en', name: 'English' },
  { code: 'it', name: 'Italiano' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
];
export type Lang = (typeof langs)[number]['code'];

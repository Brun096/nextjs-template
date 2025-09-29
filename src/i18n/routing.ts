import { defineRouting } from 'next-intl/routing';
import { locales, defaultLocale } from './lang';

export const routing = defineRouting({
  locales,
  defaultLocale,
});

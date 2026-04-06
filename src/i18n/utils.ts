// i18n/utils.ts — Translation helper
// Loads the correct translation file based on the current language

import es from './es.json';
import en from './en.json';

export type Lang = 'es' | 'en';

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

const translations = { es, en };

export function getLang(url: URL): Lang {
  // Detect language from URL path — /en/* is English, everything else is Spanish
  return url.pathname.startsWith('/en') ? 'en' : 'es';
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}

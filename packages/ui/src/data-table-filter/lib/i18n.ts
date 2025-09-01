import he from '../locales/he.json';

export type Locale = 'he';

type Translations = Record<string, string>;

const translations: Record<Locale, Translations> = {
  he,
};

export function t(key: string, locale: Locale): string {
  return translations[locale][key] ?? key;
}

import type { Locale, UIDictionary } from './types';
import { en } from './en';
import { de } from './de';
import { dataByLocale } from './data';

export const locales: Locale[] = ['en', 'de'];

export const dictionaries: Record<Locale, UIDictionary> = { en, de };

/**
 * Resolve the active locale from a URL path.
 * With `prefixDefaultLocale: false`, the default locale (en) lives at `/`
 * and other locales under a `/xx/` prefix.
 */
export function getLocaleFromUrl(pathname: string): Locale {
  const segment = pathname.split('/')[1] as Locale | undefined;
  if (segment && locales.includes(segment)) {
    return segment;
  }
  return 'en';
}

/** Resolve the full i18n context (locale, dictionary, localized data, lang) from a URL path. */
export function getI18n(pathname: string) {
  const locale = getLocaleFromUrl(pathname);
  return {
    locale,
    t: dictionaries[locale],
    data: dataByLocale[locale],
    lang: getLang(locale),
  };
}

/** Prefix a root-level page path with the locale (unless it's the default 'en'). */
export function localizePath(path: string, locale: Locale): string {
  if (locale === 'en') return path;
  // Avoid double-prefixing already-prefixed paths (e.g. /de/publications)
  if (path.startsWith(`/${locale}/`) || path === `/${locale}`) return path;
  return `/${locale}${path === '/' ? '' : path}`;
}

export function getDictionary(locale: Locale): UIDictionary {
  return dictionaries[locale];
}

export function getLang(locale: Locale): string {
  return locale === 'de' ? 'de' : 'en';
}

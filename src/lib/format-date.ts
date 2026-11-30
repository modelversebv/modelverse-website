import type { Locale } from '@/lib/locales'

const DATE_LOCALES: Record<Locale, string> = {
  en: 'en-GB',
  nl: 'nl-NL',
  es: 'es-ES',
}

/**
 * Formats a `YYYY-MM-DD` date in the page's language, e.g. "5 January 2026"
 * (en), "5 januari 2026" (nl) or "5 de enero de 2026" (es).
 */
export function formatDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

/**
 * ClubCore i18n Configuration
 *
 * Defines supported locales, default locale, and format configurations
 * for date, time, number, and currency formatting.
 */

export const locales = ['de', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'de';

export const localeNames: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  de: '🇩🇪',
  en: '🇬🇧',
};

// Date/time format configurations per locale
export const dateFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  de: { day: '2-digit', month: '2-digit', year: 'numeric' }, // 24.12.2025
  en: { month: 'short', day: 'numeric', year: 'numeric' }, // Dec 24, 2025
};

export const timeFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  de: { hour: '2-digit', minute: '2-digit', hour12: false }, // 18:30
  en: { hour: 'numeric', minute: '2-digit', hour12: true }, // 6:30 PM
};

export const dateTimeFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  de: {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }, // 24.12.2025, 18:30
  en: {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }, // Dec 24, 2025, 6:30 PM
};

// Number formats
export const numberFormats: Record<Locale, Intl.NumberFormatOptions> = {
  de: { style: 'decimal', minimumFractionDigits: 2 }, // 1.234,56
  en: { style: 'decimal', minimumFractionDigits: 2 }, // 1,234.56
};

// Currency
export const currencyFormats: Record<Locale, Intl.NumberFormatOptions> = {
  de: { style: 'currency', currency: 'EUR' }, // 29,00 €
  en: { style: 'currency', currency: 'EUR' }, // €29.00
};

// Weekday names (for recurring training display)
export const weekdayNames: Record<Locale, string[]> = {
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export const weekdayNamesShort: Record<Locale, string[]> = {
  de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

/**
 * Check if a locale is valid
 */
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

/**
 * Get locale from string with fallback
 */
export function getLocale(locale: string | undefined): Locale {
  if (locale && isValidLocale(locale)) {
    return locale;
  }
  return defaultLocale;
}

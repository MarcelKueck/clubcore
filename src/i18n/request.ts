import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale, type Locale } from './config';

export default getRequestConfig(async ({ requestLocale }) => {
  // Get the locale from the request
  let locale = await requestLocale;

  // Validate locale
  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale;
  }

  // Load messages for the locale
  const messages = {
    ...(await import(`@/messages/${locale}/common.json`)).default,
    ...(await import(`@/messages/${locale}/errors.json`)).default,
  };

  return {
    locale,
    messages,
    timeZone: 'Europe/Berlin',
    now: new Date(),
  };
});

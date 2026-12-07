const NextI18Next = require('next-i18next').default;
const { localeSubpaths } = require('next/config').default().publicRuntimeConfig;

const path = require('path');

module.exports = new NextI18Next({
  defaultLocale: 'am',
  defaultLanguage: 'am',
  otherLanguages: ['en', 'ru', 'am'],
  localeSubpaths,
  // Armenian is the default. A language is picked only by ?lng= (used by
  // hreflang links) or by the switcher's cookie, never by browser settings.
  detection: {
    order: ['querystring', 'cookie'],
  },
  // The browser loads other languages from /locales (served from public/);
  // resolving the path there gave /public/locales, which 404'd, so a switch
  // showed Armenian until the page was reloaded.
  localePath:
    typeof window === 'undefined'
      ? path.resolve('./public/locales')
      : '/locales',
});

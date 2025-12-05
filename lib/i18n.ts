import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import ruCommon from '../locales/ru/common.json';
import enCommon from '../locales/en/common.json';
import uzCommon from '../locales/uz/common.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'en', 'uz'],
    defaultNS: 'common',
    ns: 'common',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    resources: {
      ru: {
        common: ruCommon,
      },
      en: {
        common: enCommon,
      },
      uz: {
        common: uzCommon,
      },
    },
  });

export default i18n;


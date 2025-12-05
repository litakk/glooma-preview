'use client';

import { useTranslation } from 'react-i18next';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    if (typeof window !== 'undefined') {
      document.documentElement.lang = lng;
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage('ru')}
        className={`px-2 py-1 text-xs font-medium transition-colors rounded ${
          i18n.language === 'ru'
            ? 'text-glooma-bright bg-glooma-bg'
            : 'text-glooma-dark/70 hover:text-glooma-dark'
        }`}
        aria-label="Switch to Russian"
      >
        RU
      </button>
      <span className="text-glooma-dark/40">|</span>
      <button
        onClick={() => changeLanguage('en')}
        className={`px-2 py-1 text-xs font-medium transition-colors rounded ${
          i18n.language === 'en'
            ? 'text-glooma-bright bg-glooma-bg'
            : 'text-glooma-dark/70 hover:text-glooma-dark'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className="text-glooma-dark/40">|</span>
      <button
        onClick={() => changeLanguage('uz')}
        className={`px-2 py-1 text-xs font-medium transition-colors rounded ${
          i18n.language === 'uz'
            ? 'text-glooma-bright bg-glooma-bg'
            : 'text-glooma-dark/70 hover:text-glooma-dark'
        }`}
        aria-label="Switch to Uzbek"
      >
        UZ
      </button>
    </div>
  );
}


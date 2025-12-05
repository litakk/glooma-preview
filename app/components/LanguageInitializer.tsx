'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function LanguageInitializer() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Update HTML lang attribute when language changes
    if (typeof window !== 'undefined') {
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language]);

  useEffect(() => {
    // Set initial language on mount
    if (typeof window !== 'undefined') {
      document.documentElement.lang = i18n.language || 'ru';
    }
  }, []);

  return null;
}


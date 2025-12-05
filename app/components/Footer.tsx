'use client';

import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="border-t border-white/70 bg-white/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-glooma-dark/70 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-glooma-bright/60 bg-glooma-bg">
            <img src="/glooma-logo.png" alt={t('footer.logoAlt')} className="w-auto" />
          </div>
          <span className="text-sm font-semibold text-glooma-dark">
            Glooma
          </span>
        </div>
        <div className="flex flex-col gap-1 text-xs text-glooma-dark/70 sm:text-sm">
          <span>contact@glooma.com</span>
          <span>{t('footer.copyright')}</span>
        </div>
      </div>
    </footer>
  );
}



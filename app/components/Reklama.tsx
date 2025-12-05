"use client";

import { useTranslation } from "react-i18next";

export default function WebsiteBar() {
  const { t } = useTranslation('common');

  return (
    <footer className="w-full mt-20 bg-gray-200 py-12">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h3 className="text-xl font-semibold mb-2">{t('reklama.title')}</h3>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-glooma-bright mb-4">
          {t('reklama.subtitle')}
        </p>

        <a
          href="https://med-orpin.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-neutral-200 transition"
        >
          {t('reklama.button')}
        </a>
      </div>
    </footer>
  );
}
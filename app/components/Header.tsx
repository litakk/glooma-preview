"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useTranslation('common');
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t('nav.home'), href: "#home" },
    { label: t('nav.about'), href: "#about" },
    { label: t('nav.team'), href: "#team" },
    { label: t('nav.project'), href: "#project" }
  ];

  return (
    <header
      id="home"
      className="relative border-b border-white/40 bg-glooma-bg/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:py-5">
        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm">
            <img src="/glooma-logo.png" alt={t('header.logoAlt')} className="w-auto" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-glooma-dark md:text-base">
            Glooma
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-glooma-dark/80 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-glooma-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-glooma-bright/60 bg-white px-3 py-1.5 text-xs font-semibold text-glooma-dark shadow-sm transition hover:border-glooma-bright hover:bg-glooma-bright hover:text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={t('header.openNav')}
          aria-expanded={open}
        >
          <span className="mr-2">{t('header.menu')}</span>
          <span className="flex flex-col gap-[3px]">
            <span className="h-[2px] w-4 bg-glooma-dark" />
            <span className="h-[2px] w-4 bg-glooma-dark" />
          </span>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/60 bg-glooma-bg/95 px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-3 pt-3 text-sm font-medium text-glooma-dark">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-1 transition-colors hover:bg-white hover:text-glooma-bright"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3">
            <LanguageSwitcher />
          </div>
        </div>
      )}

      <section className="fade-up border-t border-white/40 bg-gradient-to-b from-glooma-bg to-white/60">
        <div className="mx-auto max-w-6xl px-4 py-10 md:flex md:items-center md:gap-10 md:py-16">
          <div className="md:w-3/5">
            <h1 className="text-3xl font-extrabold tracking-tight text-glooma-dark sm:text-4xl lg:text-5xl">
              {t('header.title')}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-glooma-dark/80 sm:text-base">
              {t('header.subtitle')}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full bg-glooma-bright px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-glooma-bright/40 transition hover:bg-glooma-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glooma-bright focus-visible:ring-offset-2 focus-visible:ring-offset-glooma-bg"
              >
                {t('header.learnMore')}
              </a>
              <span className="text-xs text-glooma-dark/60 sm:text-sm">
                {t('header.tagline')}
              </span>
            </div>
          </div>
          <div className="mt-8 flex md:mt-0 md:w-2/5 md:justify-end">
            <div className="relative w-full max-w-xs rounded-3xl border border-glooma-bright/30 bg-white p-4 shadow-lg shadow-glooma-bright/15">
              <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-glooma-dark/70">
                <span>{t('header.aiMonitoring')}</span>
                <span className="rounded-full bg-glooma-bg px-2 py-0.5 text-[10px] text-glooma-bright">
                  {t('header.realtime')}
                </span>
              </div>
              <div className="space-y-2 text-xs text-glooma-dark/80">
                <div className="flex items-center justify-between rounded-xl bg-glooma-bg px-3 py-2">
                  <span>{t('header.pulse')}</span>
                  <span className="font-semibold text-glooma-dark">72</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-glooma-bg px-3 py-2">
                  <span>{t('header.tests')}</span>
                  <span className="font-semibold text-glooma-bright">
                    {t('header.ready')}
                  </span>
                </div>
                <div className="flex items-start justify-between rounded-xl bg-glooma-bg px-3 py-2">
                  <span>{t('header.aiComment')}</span>
                  <span className="ml-3 max-w-[140px] text-[11px] text-glooma-dark/70">
                    {t('header.aiCommentText')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}



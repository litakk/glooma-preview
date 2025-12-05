'use client';

import { useTranslation } from 'react-i18next';

export function ProjectSection() {
  const { t } = useTranslation('common');

  return (
    <section
      id="project"
      className="fade-up border-y border-white/70 bg-white/80"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:py-16 lg:flex-row lg:items-center lg:py-20">
        <div className="lg:w-1/2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-glooma-bright">
            {t('project.sectionLabel')}
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-glooma-dark sm:text-3xl lg:text-4xl">
            {t('project.title')}
          </h2>
          <div className="mt-6 space-y-3 text-sm leading-relaxed text-glooma-dark/85 sm:text-base">
            <p>{t('project.goal')}</p>
            <ul className="mt-2 space-y-1 pl-4 text-sm sm:text-base">
              <li>— {t('project.goal1')}</li>
              <li>— {t('project.goal2')}</li>
              <li>— {t('project.goal3')}</li>
              <li>
                — {t('project.goal4')}
              </li>
              <li>— {t('project.goal5')}</li>
              <li>— {t('project.goal6')}</li>
            </ul>
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-glooma-bright/30 bg-glooma-bg shadow-lg shadow-glooma-bright/15">
            <div className="flex items-center justify-between border-b border-white/80 px-4 py-3 text-[11px] text-glooma-dark/70">
              <span>{t('project.patientCabinet')}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-glooma-bright">
                {t('project.demoInterface')}
              </span>
            </div>
            <div className="space-y-3 px-4 py-4 text-xs text-glooma-dark/80">
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                <span>{t('project.digitalCard')}</span>
                <span className="text-[11px] text-glooma-bright">
                  {t('project.updatedToday')}
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-xl bg-white px-3 py-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span>{t('project.lastTest')}</span>
                  <span className="rounded-full bg-glooma-bg px-2 py-0.5 text-[10px] text-glooma-dark/70">
                    {t('project.bloodBiochemistry')}
                  </span>
                </div>
                <p className="text-[11px] text-glooma-dark/70">
                  {t('project.aiProcessed')}
                </p>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                <span>{t('project.connectedClinics')}</span>
                <span className="text-[11px] text-glooma-dark/70">
                  3 {t('project.institutions')}
                </span>
              </div>
            </div>
            <div className="border-t border-white/80 bg-white/90 px-4 py-3 text-[10px] text-glooma-dark/60">
              <p>
                {t('project.demoNote')}
              </p>
            </div>
          </div>
          <div className="sr-only">
            {/* PROJECT IMAGE */}
            <img src="" alt="Project Image" />
          </div>
        </div>
      </div>
    </section>
  );
}



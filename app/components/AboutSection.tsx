export function AboutSection() {
  return (
    <section
      id="about"
      className="fade-up mx-auto max-w-6xl px-4 py-14 sm:py-16 lg:py-20"
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-glooma-bright">
            о команде
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-glooma-dark sm:text-3xl lg:text-4xl">
            Glooma — медицинские технологии нового поколения
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-glooma-dark/85 sm:text-base">
            <p>
              Glooma — это команда молодых разработчиков, создающих продукты в
              медицинской сфере.
            </p>
            <p>
              Наш основной фокус — сделать медицину доступнее, удобнее и
              технологичнее.
            </p>
            <p>
              Сейчас мы работаем над системой полной цифровизации медицинских
              карт, чтобы заменить физические документы и убрать лишнюю рутину
              из медицинских процессов.
            </p>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-glooma-bright/20 bg-white p-5 shadow-md shadow-glooma-bright/10">
          <h3 className="text-sm font-semibold text-glooma-dark">
            Ценности Glooma
          </h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-glooma-bg">
                {/* Icon placeholder */}
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-glooma-bright"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21C12 21 4 13.5 4 8.5C4 5.46243 6.46243 3 9.5 3C11.1776 3 12.6762 3.78549 13.6 5.02201C14.5238 3.78549 16.0224 3 17.7 3C20.7376 3 23.2 5.46243 23.2 8.5C23.2 13.5 16 21 16 21H12Z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-glooma-dark">
                  Забота о пациенте
                </p>
                <p className="mt-1 text-xs text-glooma-dark/70">
                  Строим решения вокруг реальных потребностей людей и врачей.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-glooma-bg">
                {/* Icon placeholder */}
                <div className="h-4 w-4 rounded-full border-2 border-glooma-bright border-t-transparent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-glooma-dark">
                  Технологичность
                </p>
                <p className="mt-1 text-xs text-glooma-dark/70">
                  Используем современные AI-подходы для анализа данных и
                  автоматизации процессов.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-glooma-bg">
                {/* Icon placeholder */}
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-glooma-bright"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-glooma-dark">
                  Цифровая экосистема
                </p>
                <p className="mt-1 text-xs text-glooma-dark/70">
                  Объединяем клиники, лаборатории и пациентов в едином
                  безопасном пространстве.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



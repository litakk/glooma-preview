export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-glooma-dark/70 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-glooma-bright/60 bg-glooma-bg">
            <img src="/glooma-logo.png" alt="Glooma Logo" className="w-auto" />
          </div>
          <span className="text-sm font-semibold text-glooma-dark">
            Glooma
          </span>
        </div>
        <div className="flex flex-col gap-1 text-xs text-glooma-dark/70 sm:text-sm">
          <span>contact@glooma.com</span>
          <span>© 2025</span>
        </div>
      </div>
    </footer>
  );
}



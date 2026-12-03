export function PortfolioSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat konten portofolio"
      className="mx-auto max-w-7xl space-y-16 px-4 pt-32 pb-20 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="h-8 w-56 animate-pulse rounded-full clay-card" />
          <div className="h-16 w-full max-w-md animate-pulse rounded-3xl clay-card" />
          <div className="h-20 w-full max-w-xl animate-pulse rounded-3xl clay-card" />
          <div className="flex gap-3">
            <div className="h-12 w-36 animate-pulse rounded-2xl clay-card" />
            <div className="h-12 w-32 animate-pulse rounded-2xl clay-card" />
          </div>
        </div>
        <div className="lg:col-span-6 flex justify-center">
          <div className="h-80 w-80 animate-pulse rounded-full clay-card" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioError({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-36 pb-24 text-center sm:px-6">
      <div className="clay-card p-8">
        <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
          Konten belum dapat ditampilkan
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {message}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="clay-btn-primary mt-6 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold cursor-pointer"
        >
          Coba Muat Ulang
        </button>
      </div>
    </div>
  );
}

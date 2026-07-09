/** Route-level skeleton shown while a page's client bundle streams in. */
export default function PageLoading() {
  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6 p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <div className="skeleton mb-4 h-4 w-24" />
            <div className="skeleton mb-3 h-8 w-32" />
            <div className="skeleton h-4 w-40" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="skeleton mb-4 h-4 w-32" />
          <div className="skeleton h-64 w-full" />
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="skeleton mb-4 h-4 w-28" />
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="skeleton h-8 w-8 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-3/4" />
                  <div className="skeleton h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

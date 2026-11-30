
export default function BookSkeleton() {
  return (
    <div
      className="flex h-full animate-pulse flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      aria-label="Memuat informasi buku"
      role="status"
    >
      {/* Placeholder Cover Buku */}
      <div className="relative aspect-[3/4] w-full bg-slate-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-16 w-16 rounded-lg bg-slate-300" />
        </div>
      </div>

      {/* Placeholder Informasi Buku */}
      <div className="flex flex-1 flex-col p-5">

        {/* Placeholder Kategori dan Status */}
        <div className="mb-3 flex items-center gap-2">
          <div className="h-6 w-24 rounded-full bg-slate-200" />
          <div className="h-6 w-20 rounded-full bg-slate-200" />
        </div>

        {/* Placeholder Judul Buku */}
        <div className="mb-2 h-5 w-3/4 rounded bg-slate-200" />
        <div className="mb-4 h-5 w-1/2 rounded bg-slate-200" />

        {/* Placeholder Penulis */}
        <div className="mt-auto h-4 w-2/3 rounded bg-slate-200" />

        {/* Placeholder Detail Buku */}
        <div className="mt-4 h-4 w-32 rounded bg-slate-200" />

      </div>
    </div>
  );
}

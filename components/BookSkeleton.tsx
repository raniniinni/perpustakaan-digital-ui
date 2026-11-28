
export default function BookSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm animate-pulse">

      {/* Placeholder Cover Buku */}
      <div className="flex h-44 items-center justify-center bg-gray-200">
        <div className="h-16 w-16 rounded-lg bg-gray-300"></div>
      </div>

      {/* Placeholder Informasi Buku */}
      <div className="p-5">

        {/* Placeholder Kategori */}
        <div className="mb-4 h-5 w-24 rounded-full bg-gray-200"></div>

        {/* Placeholder Judul Buku */}
        <div className="mb-3 h-5 w-3/4 rounded bg-gray-200"></div>
        <div className="mb-4 h-5 w-1/2 rounded bg-gray-200"></div>

        {/* Placeholder Penulis */}
        <div className="mb-5 h-4 w-2/3 rounded bg-gray-200"></div>

        {/* Placeholder Tombol */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="h-5 w-20 rounded-full bg-gray-200"></div>
          <div className="h-8 w-20 rounded bg-gray-200"></div>
        </div>

      </div>
    </div>
  );
}

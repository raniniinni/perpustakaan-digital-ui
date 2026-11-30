
import Image from "next/image";
import Link from "next/link";

interface BookCardProps {
  id: number;
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
  imageSrc?: string;
}

export default function BookCard({
  id,
  title,
  author,
  category,
  isAvailable,
  imageSrc,
}: BookCardProps) {
  return (
    <Link href={`/book/${id}`} className="block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-indigo-50">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={`Sampul buku ${title}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition duration-300 hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-5xl">📚</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              {category}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isAvailable
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {isAvailable ? "Tersedia" : "Dipinjam"}
            </span>
          </div>

          <h2 className="mb-2 min-h-[56px] text-lg font-bold leading-7 text-slate-900">
            {title}
          </h2>

          <p className="mt-auto text-sm text-slate-600">
            Penulis: {author}
          </p>

          <p className="mt-4 text-sm font-semibold text-indigo-600">
            Lihat detail buku →
          </p>
        </div>
      </article>
    </Link>
  );
}

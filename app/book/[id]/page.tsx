
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import booksData from "@/data/books.json";

const STORAGE_KEY = "temupustaka-saved-books";

const bookImages: Record<number, string> = {
  1: "/images/books/1-dasar-desain-antarmuka.png",
  2: "/images/books/2-user-experience-pemula.png",
  3: "/images/books/3-arsitektur-informasi.png",
  4: "/images/books/4-pengelolaan-perpustakaan-digital.png",
  5: "/images/books/5-metodologi-penelitian.png",
  6: "/images/books/6-metode-penelitian-kualitatif.png",
  7: "/images/books/7-pemrograman-web.png",
  8: "/images/books/8-teknologi-informasi-perpustakaan.png",
};

export default function BookDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const book = booksData.find(
    (item) => String(item.id) === String(id)
  );

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!book) return;

    const timer = setTimeout(() => {
      try {
        const savedBooks = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || "[]"
        ) as number[];

        setIsSaved(savedBooks.includes(book.id));
      } catch {
        setIsSaved(false);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [book]);

  const handleSaveBook = () => {
    if (!book) return;

    try {
      const savedBooks = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      ) as number[];

      let updatedBooks: number[];

      if (savedBooks.includes(book.id)) {
        updatedBooks = savedBooks.filter((savedId) => savedId !== book.id);
      } else {
        updatedBooks = [...savedBooks, book.id];
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBooks));
      setIsSaved(updatedBooks.includes(book.id));
    } catch {
      alert("Buku belum berhasil disimpan. Silakan coba lagi.");
    }
  };

  if (!book) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="mb-3 text-4xl">📚</div>
          <h1 className="text-2xl font-bold text-slate-900">
            Buku Tidak Ditemukan
          </h1>
          <p className="mt-2 text-slate-600">
            Maaf, koleksi yang kamu cari belum tersedia.
          </p>
          <Link
            href="/catalog"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Kembali ke Jelajahi
          </Link>
        </div>
      </main>
    );
  }

  const imageSrc = bookImages[book.id];

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          href="/catalog"
          className="mb-8 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Kembali ke Jelajahi
        </Link>

        <section className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[280px_1fr] md:gap-10 md:p-10">
          <div className="mx-auto w-full max-w-[260px]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-indigo-50 shadow-sm">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={`Sampul buku ${book.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-6xl">📚</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {book.category}
            </span>

            <h1 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {book.title}
            </h1>

            <p className="mt-3 text-slate-600">
              Penulis:{" "}
              <span className="font-medium text-slate-800">
                {book.author}
              </span>
            </p>

            <span
              className={`mt-5 inline-block rounded-full px-3 py-1.5 text-sm font-medium ${
                book.isAvailable
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {book.isAvailable ? "Tersedia" : "Sedang Dipinjam"}
            </span>

            <div className="mt-5">
              <button
                type="button"
                onClick={handleSaveBook}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                  isSaved
                    ? "border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {isSaved ? "✓ Tersimpan di Koleksi Saya" : "+ Simpan ke Koleksi Saya"}
              </button>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Tentang Koleksi
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                {book.description || "Belum ada deskripsi untuk koleksi ini."}
              </p>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Informasi Buku
              </h2>

              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-slate-500">Topik</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.category}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-slate-500">Tingkat Kesulitan</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.difficulty || "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-slate-500">Jenis Sumber</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.sourceType || "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-slate-500">Tahun Terbit</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.year || "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-slate-500">Bahasa</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.language || "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-sm text-slate-500">Ketersediaan</dt>
                  <dd className="mt-1 font-medium text-slate-800">
                    {book.isAvailable ? "Tersedia" : "Dipinjam"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Subjek atau Kata Kunci
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                {(book.subjects ?? []).map((subject, index) => (
                  <span
                    key={`${subject}-${index}`}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

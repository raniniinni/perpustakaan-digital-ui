
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import BookCard from "@/components/BookCard";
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

export default function MyLibraryPage() {
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const storedBooks = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || "[]"
        ) as number[];

        setSavedIds(storedBooks);
      } catch {
        setSavedIds([]);
      }

      setIsLoaded(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const savedBooks = booksData.filter((book) =>
    savedIds.includes(book.id)
  );

  const handleRemoveBook = (id: number) => {
    const updatedIds = savedIds.filter((savedId) => savedId !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIds));
    setSavedIds(updatedIds);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">
            TemuPustaka
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Koleksi Saya
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Kumpulan buku yang kamu simpan agar lebih mudah ditemukan
            dan dibaca kembali.
          </p>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Buku Tersimpan
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              {isLoaded
                ? `${savedBooks.length} buku tersimpan`
                : "Memuat koleksi..."}
            </p>
          </div>

          {!isLoaded ? (
            <p className="rounded-xl bg-white p-8 text-center text-slate-600">
              Sedang memuat koleksi kamu...
            </p>
          ) : savedBooks.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {savedBooks.map((book) => (
                <div key={book.id} className="flex flex-col">
                  <div className="flex-1">
                    <BookCard
                      id={book.id}
                      title={book.title}
                      author={book.author}
                      category={book.category}
                      isAvailable={book.isAvailable}
                      imageSrc={bookImages[book.id]}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveBook(book.id)}
                    className="mt-3 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    Hapus dari Koleksi Saya
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <div className="mb-3 text-4xl">📚</div>

              <h3 className="text-lg font-semibold text-slate-900">
                Belum Ada Buku Tersimpan
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Kamu belum menyimpan koleksi buku apa pun. Jelajahi
                koleksi TemuPustaka dan simpan buku yang menarik perhatianmu.
              </p>

              <Link
                href="/catalog"
                className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                Jelajahi Koleksi
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

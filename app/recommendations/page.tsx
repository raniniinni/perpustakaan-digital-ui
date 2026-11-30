
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BookCard from "@/components/BookCard";
import booksData from "@/data/books.json";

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

const topics = [
  {
    name: "Desain UI/UX",
    description: "Pelajari desain antarmuka dan pengalaman pengguna.",
    icon: "🎨",
  },
  {
    name: "Perpustakaan Digital",
    description: "Temukan referensi tentang pengelolaan perpustakaan digital.",
    icon: "📚",
  },
  {
    name: "Penelitian",
    description: "Pelajari metode dan teknik penelitian akademik.",
    icon: "📝",
  },
  {
    name: "Teknologi",
    description: "Jelajahi pemrograman dan teknologi informasi.",
    icon: "💻",
  },
];

export default function RecommendationsPage() {
  const [selectedTopic, setSelectedTopic] = useState("Semua");

  const recommendedBooks = useMemo(() => {
    if (selectedTopic === "Semua") {
      return booksData;
    }

    return booksData.filter(
      (book) => book.category === selectedTopic
    );
  }, [selectedTopic]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">
            TemuPustaka
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Rekomendasi Buku untukmu
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Temukan referensi yang bisa membantu proses belajar dan
            memenuhi kebutuhan informasimu berdasarkan topik pilihan.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            Pilih Topik yang Kamu Minati
          </h2>

          <p className="mb-5 text-sm text-slate-600">
            Pilih salah satu topik untuk melihat koleksi yang berkaitan.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <button
                key={topic.name}
                type="button"
                onClick={() => setSelectedTopic(topic.name)}
                className={`rounded-xl border p-5 text-left transition ${
                  selectedTopic === topic.name
                    ? "border-indigo-500 bg-indigo-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm"
                }`}
              >
                <span className="text-3xl">{topic.icon}</span>

                <h3 className="mt-3 font-semibold text-slate-900">
                  {topic.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {topic.description}
                </p>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSelectedTopic("Semua")}
            className={`mt-4 rounded-lg px-4 py-2 text-sm font-medium transition ${
              selectedTopic === "Semua"
                ? "bg-indigo-600 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            Tampilkan Semua Topik
          </button>
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {selectedTopic === "Semua"
                  ? "Semua Rekomendasi"
                  : `Rekomendasi ${selectedTopic}`}
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                {recommendedBooks.length} koleksi ditemukan
              </p>
            </div>

            <Link
              href="/catalog"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Jelajahi Semua Koleksi →
            </Link>
          </div>

          {recommendedBooks.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recommendedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  id={book.id}
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  isAvailable={book.isAvailable}
                  imageSrc={bookImages[book.id]}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                Belum Ada Rekomendasi
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Belum ada koleksi untuk topik ini.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

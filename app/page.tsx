
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import booksData from "@/data/books.json";
import SearchBar from "@/components/SearchBar";

const categories = [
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
    description: "Pelajari metode dan teknik penelitian.",
    icon: "🔍",
  },
  {
    name: "Teknologi",
    description: "Jelajahi pemrograman dan perkembangan teknologi.",
    icon: "💻",
  },
];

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

const recommendations = booksData.slice(0, 4);

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:py-28">

          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            LIBRARY DISCOVERY PLATFORM
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Temukan Buku yang Sesuai dengan Kebutuhanmu.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            TemuPustaka membantu kamu menemukan referensi dan koleksi buku
            berdasarkan kebutuhan, topik, dan hal yang ingin kamu pelajari.
            Mulai pencarian dengan menceritakan apa yang sedang kamu butuhkan.
          </p>

          {/* DISCOVERY SEARCH SECTION */}
          <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-6">

            <div className="mb-4 text-left">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                What are you looking for?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Ceritakan buku atau referensi yang sedang kamu butuhkan.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <SearchBar onSearchChange={setSearchQuery} />
              </div>

              <Link
                href={`/catalog?search=${encodeURIComponent(searchQuery)}`}
                className="rounded-xl bg-indigo-600 px-7 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
              >
                Temukan Buku
              </Link>
            </div>

            <p className="mt-3 text-left text-xs text-gray-500">
              Contoh: Aku butuh buku tentang desain UI untuk pemula.
            </p>
          </div>

        </div>
      </section>

      {/* CATEGORY / TOPIC SECTION */}
      <section
        id="kategori"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold text-indigo-600">
              JELAJAHI TEMUPUSTAKA
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Jelajahi Berdasarkan Topik
            </h2>

            <p className="mt-2 text-gray-600">
              Temukan referensi berdasarkan bidang atau topik yang ingin kamu pelajari.
            </p>
          </div>

          <Link
            href="/catalog"
            className="font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/catalog?category=${encodeURIComponent(category.name)}`}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                {category.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {category.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* RECOMMENDATION SECTION */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

          <div className="mb-8">
            <p className="font-semibold text-indigo-600">
              KOLEKSI PILIHAN
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Rekomendasi Koleksi Buku
            </h2>

            <p className="mt-2 text-gray-600">
              Temukan berbagai referensi yang bisa mendukung proses belajarmu.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((book) => (
              <article
                key={book.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* BOOK COVER */}
                <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-indigo-50">
                  <Image
                    src={bookImages[book.id]}
                    alt={`Sampul buku ${book.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                {/* BOOK INFORMATION */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {book.category}
                    </span>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        book.isAvailable
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {book.isAvailable ? "Tersedia" : "Dipinjam"}
                    </span>
                  </div>

                  <h3 className="mt-4 min-h-[56px] text-base font-bold leading-7 text-gray-900">
                    {book.title}
                  </h3>

                  <p className="mt-2 min-h-[40px] text-sm text-gray-500">
                    Penulis: {book.author}
                  </p>

                  <Link
                    href={`/catalog?search=${encodeURIComponent(book.title)}`}
                    className="mt-auto inline-block pt-5 font-semibold text-indigo-600 transition hover:text-indigo-800"
                  >
                    Jelajahi Koleksi →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="rounded-3xl bg-indigo-700 px-6 py-12 text-center sm:px-12">

          <h2 className="text-3xl font-bold text-white">
            Mulai Temukan Buku Favoritmu!
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">
            Jelajahi berbagai koleksi TemuPustaka dan temukan referensi
            yang sesuai dengan kebutuhan belajarmu.
          </p>

          <Link
            href="/catalog"
            className="mt-7 inline-block rounded-xl bg-white px-7 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Jelajahi Koleksi
          </Link>

        </div>
      </section>

    </main>
  );
}

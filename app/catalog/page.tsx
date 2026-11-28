
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import BookSkeleton from "@/components/BookSkeleton";
import booksData from "@/data/books.json";

type Book = (typeof booksData)[number];

function CatalogContent() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category");

  const [isLoading, setIsLoading] = useState(true);
  const [books, setBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(booksData);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query.trim().toLowerCase());
  };

  const filteredCatalog = books.filter((book) => {
    const matchesCategory =
      !selectedCategory || book.category === selectedCategory;

    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery) ||
      book.author.toLowerCase().includes(searchQuery) ||
      book.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">

        <div className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            ← Kembali ke Beranda
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Katalog Buku
          </h1>

          <p className="mt-2 text-gray-600">
            Temukan koleksi buku yang sesuai dengan kebutuhanmu.
          </p>
        </div>

        <div className="mb-8">
          <SearchBar onSearchChange={handleSearchChange} />
        </div>

        {selectedCategory && (
          <div className="mb-6 flex items-center gap-3">
            <p className="text-sm text-gray-600">
              Kategori: <span className="font-semibold">{selectedCategory}</span>
            </p>

            <Link
              href="/catalog"
              className="text-sm font-medium text-indigo-600 hover:underline"
            >
              Hapus filter
            </Link>
          </div>
        )}

        <div id="koleksi" className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Jelajahi Koleksi
          </h2>

          <p className="mt-1 text-sm text-gray-600">
            {isLoading
              ? "Sedang memuat koleksi buku..."
              : `${filteredCatalog.length} koleksi buku ditemukan`}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))}
          </div>
        ) : filteredCatalog.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCatalog.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                isAvailable={book.isAvailable}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-800">
              Buku tidak ditemukan
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Coba gunakan kata kunci atau kategori yang berbeda.
            </p>
            <Link
              href="/catalog"
              className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
            >
              Tampilkan semua koleksi
            </Link>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/#kategori"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Lihat Kategori
          </Link>
        </div>

      </div>
    </main>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 p-8">
          <p className="text-gray-600">Memuat halaman katalog...</p>
        </main>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}

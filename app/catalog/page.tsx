
"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import BookSkeleton from "@/components/BookSkeleton";
import booksData from "@/data/books.json";

type Book = (typeof booksData)[number];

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

const stopWords = [
  "aku", "saya", "butuh", "ingin", "mencari", "carikan",
  "buku", "tentang", "untuk", "yang", "dan", "dengan",
  "di", "dari", "apa", "ada", "tolong", "referensi",
];

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchTerms(query: string) {
  return normalizeText(query)
    .split(" ")
    .filter((word) => word.length > 1 && !stopWords.includes(word));
}

function getRelevanceScore(book: Book, query: string) {
  const terms = getSearchTerms(query);

  if (terms.length === 0) return 0;

  const title = normalizeText(book.title);
  const author = normalizeText(book.author);
  const category = normalizeText(book.category);
  const subjects = normalizeText((book.subjects ?? []).join(" "));
  const description = normalizeText(book.description ?? "");

  let score = 0;

  for (const term of terms) {
    if (title.includes(term)) score += 5;
    if (subjects.includes(term)) score += 4;
    if (category.includes(term)) score += 3;
    if (description.includes(term)) score += 2;
    if (author.includes(term)) score += 1;
  }

  if (
    terms.includes("pemula") &&
    normalizeText(book.difficulty ?? "").includes("pemula")
  ) {
    score += 5;
  }

  const normalizedQuery = normalizeText(query);

  if (
    normalizedQuery.includes("desain ui") &&
    subjects.includes("desain ui")
  ) {
    score += 5;
  }

  if (
    normalizedQuery.includes("perpustakaan digital") &&
    subjects.includes("perpustakaan digital")
  ) {
    score += 5;
  }

  return score;
}

function CatalogContent() {
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "";

  const [isLoading, setIsLoading] = useState(true);
  const [books, setBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [difficulty, setDifficulty] = useState("");
  const [sourceType, setSourceType] = useState("");
  const [year, setYear] = useState("");
  const [language, setLanguage] = useState("");
  const [availability, setAvailability] = useState("");
  const [sortBy, setSortBy] = useState("relevance");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(booksData);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(initialSearch);
      setSelectedCategory(initialCategory);
    }, 0);

    return () => clearTimeout(timer);
  }, [initialSearch, initialCategory]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const categories = useMemo(
    () => [...new Set(books.map((book) => book.category))],
    [books]
  );

  const years = useMemo(
    () =>
      [...new Set(books.map((book) => String(book.year)))].sort(
        (a, b) => Number(b) - Number(a)
      ),
    [books]
  );

  const filteredBooks = useMemo(() => {
    const result = books.filter((book) => {
      const matchesCategory =
        !selectedCategory ||
        normalizeText(book.category) === normalizeText(selectedCategory);

      const matchesDifficulty =
        !difficulty ||
        normalizeText(book.difficulty ?? "") === normalizeText(difficulty);

      const matchesSource =
        !sourceType ||
        normalizeText(book.sourceType ?? "") === normalizeText(sourceType);

      const matchesYear = !year || String(book.year) === year;

      const matchesLanguage =
        !language ||
        normalizeText(book.language ?? "") === normalizeText(language);

      const matchesAvailability =
        !availability ||
        (availability === "available" && book.isAvailable) ||
        (availability === "unavailable" && !book.isAvailable);

      const relevanceScore = getRelevanceScore(book, searchQuery);
      const matchesSearch = !searchQuery.trim() || relevanceScore > 0;

      return (
        matchesCategory &&
        matchesDifficulty &&
        matchesSource &&
        matchesYear &&
        matchesLanguage &&
        matchesAvailability &&
        matchesSearch
      );
    });

    if (searchQuery.trim() && sortBy === "relevance") {
      result.sort(
        (a, b) =>
          getRelevanceScore(b, searchQuery) -
          getRelevanceScore(a, searchQuery)
      );
    } else if (sortBy === "newest") {
      result.sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => Number(a.year) - Number(b.year));
    } else if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [
    books,
    selectedCategory,
    difficulty,
    sourceType,
    year,
    language,
    availability,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory("");
    setDifficulty("");
    setSourceType("");
    setYear("");
    setLanguage("");
    setAvailability("");
    setSortBy("relevance");
  };

  const hasActiveFilters =
    selectedCategory ||
    difficulty ||
    sourceType ||
    year ||
    language ||
    availability;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">
            TemuPustaka
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Temukan Referensi yang Kamu Butuhkan
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Ceritakan topik yang sedang kamu pelajari. TemuPustaka akan
            membantu menemukan koleksi yang sesuai dengan kebutuhanmu.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-2 text-xl font-semibold text-slate-900">
            What are you looking for?
          </h2>

          <p className="mb-4 text-sm text-slate-600">
            Tuliskan kebutuhan atau topik yang ingin kamu cari.
          </p>

          <SearchBar
            initialValue={initialSearch}
            onSearchChange={handleSearchChange}
          />

          <p className="mt-3 text-xs text-slate-500">
            Contoh: Aku butuh buku tentang desain UI untuk pemula.
          </p>
        </section>

        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Sesuaikan Hasil Pencarian
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Gunakan filter untuk mempersempit pilihan koleksi.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                Reset filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="category-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Topik
              </label>

              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua topik</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="difficulty-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Tingkat Kesulitan
              </label>

              <select
                id="difficulty-filter"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua tingkat</option>
                <option value="Pemula">Pemula</option>
                <option value="Menengah">Menengah</option>
                <option value="Lanjutan">Lanjutan</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="source-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Jenis Sumber
              </label>

              <select
                id="source-filter"
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua jenis sumber</option>
                <option value="E-book">E-book</option>
                <option value="Buku">Buku</option>
                <option value="Artikel">Artikel</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="year-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Tahun Terbit
              </label>

              <select
                id="year-filter"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua tahun</option>

                {years.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="language-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Bahasa
              </label>

              <select
                id="language-filter"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua bahasa</option>
                <option value="Indonesia">Indonesia</option>
                <option value="Inggris">Inggris</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="availability-filter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Ketersediaan
              </label>

              <select
                id="availability-filter"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
              >
                <option value="">Semua koleksi</option>
                <option value="available">Tersedia</option>
                <option value="unavailable">Dipinjam</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Hasil yang Mungkin Sesuai
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                {isLoading
                  ? "Sedang menyiapkan koleksi..."
                  : `${filteredBooks.length} koleksi ditemukan`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-filter"
                className="text-sm text-slate-600"
              >
                Urutkan:
              </label>

              <select
                id="sort-filter"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option value="relevance">Paling relevan</option>
                <option value="newest">Tahun terbaru</option>
                <option value="oldest">Tahun terlama</option>
                <option value="title">Judul A-Z</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <BookSkeleton key={index} />
              ))}
            </div>
          ) : filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredBooks.map((book) => (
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
              <div className="mb-3 text-4xl">🔎</div>

              <h3 className="text-lg font-semibold text-slate-900">
                Belum ada koleksi yang sesuai
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Coba gunakan kata kunci lain atau sesuaikan filter pencarian
                untuk menemukan koleksi yang kamu butuhkan.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  resetFilters();
                }}
                className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Tampilkan Semua Koleksi
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 px-5 py-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-slate-600">Memuat halaman Jelajahi...</p>
          </div>
        </main>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}

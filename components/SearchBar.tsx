
"use client";

import { useEffect, useState, type ChangeEvent } from "react";

interface SearchBarProps {
  onSearchChange: (query: string) => void;
  initialValue?: string;
}

export default function SearchBar({
  onSearchChange,
  initialValue = "",
}: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(initialValue);
      onSearchChange(initialValue.trim().toLowerCase());
    }, 0);

    return () => clearTimeout(timer);
  }, [initialValue, onSearchChange]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value.trim().toLowerCase());
  };

  const handleClear = () => {
    setSearchTerm("");
    onSearchChange("");
  };

  return (
    <div className="relative w-full">
      <label htmlFor="catalog-search" className="sr-only">
        Ceritakan buku atau referensi yang sedang kamu butuhkan
      </label>

      <input
        id="catalog-search"
        type="text"
        value={searchTerm}
        onChange={handleInputChange}
        placeholder="Ceritakan buku atau referensi yang sedang kamu butuhkan..."
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-24 text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Bersihkan pencarian"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          Bersihkan
        </button>
      )}
    </div>
  );
}

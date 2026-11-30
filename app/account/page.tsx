import Link from "next/link";

export default function AccountPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Akun Saya</h1>
        <p className="mt-3 text-slate-600">
          Kelola dan lihat koleksi buku yang sudah kamu simpan.
        </p>
        <Link
          href="/my-library"
          className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Buka Koleksi Saya
        </Link>
      </div>
    </main>
  );
}
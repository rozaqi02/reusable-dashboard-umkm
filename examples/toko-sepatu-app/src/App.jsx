import React from "react";
import Dashboard from "./pages/Dashboard";

/**
 * Aplikasi Toko Sepatu Online — Studi Kasus Dummy UMKM Non-Travel
 *
 * Aplikasi ini membuktikan bahwa modul @rozaqi02/reusable-dashboard
 * dapat digunakan pada domain bisnis yang berbeda (retail sepatu)
 * tanpa mengubah komponen inti modul.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header sederhana */}
      <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="text-xl">👟</span>
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Toko Sepatu Admin
          </h1>
        </div>
        <span className="text-xs text-slate-500">
          Powered by @rozaqi02/reusable-dashboard
        </span>
      </header>

      {/* Dashboard Content */}
      <main className="py-4">
        <Dashboard />
      </main>
    </div>
  );
}

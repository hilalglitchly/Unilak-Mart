"use client";

import Link from "next/link";
import type { AppLocale } from "@/lib/preview-data";

export function GuestAuthGate({
  title,
  description,
  nextPath,
  loading,
  locale,
}: {
  title: string;
  description: string;
  nextPath: string;
  loading: boolean;
  locale: AppLocale;
}) {
  const isEn = locale === "en";

  if (loading) {
    return (
      <main
        id="konten-utama"
        aria-busy="true"
        className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14"
      >
        <section className="space-y-4 rounded-3xl border-[3px] border-[#111827] bg-white p-7 shadow-[4px_4px_0px_#111827] sm:p-9">
          <div className="h-6 w-40 animate-pulse rounded-lg bg-[#DCFCE7]" />
          <div className="h-8 w-3/4 animate-pulse rounded-xl bg-[#E2E8F0]" />
          <div className="h-4 w-full animate-pulse rounded-lg bg-[#F1F5F9]" />
          <div className="h-4 w-2/3 animate-pulse rounded-lg bg-[#F1F5F9]" />
          <p className="pt-2 text-xs font-bold text-[#475569]">
            {isEn
              ? "Checking your UnilakMart account session..."
              : "Memeriksa sesi akun UnilakMart Anda..."}
          </p>
        </section>
      </main>
    );
  }

  return (
    <main
      id="konten-utama"
      className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14"
    >
      <section className="rounded-3xl border-[3px] border-[#111827] bg-[#F0FDF4] p-7 text-center shadow-[5px_5px_0px_#111827] sm:p-10">
        <span className="inline-flex items-center rounded-full border-2 border-[#111827] bg-[#FACC15] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#111827]">
          {isEn ? "Student Account Required" : "Khusus Akun Mahasiswa"}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
          {title}
        </h1>
        <p className="mx-auto mt-2.5 max-w-lg text-sm font-medium leading-relaxed text-[#334155]">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/masuk?next=${encodeURIComponent(nextPath)}`}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#15803D] px-5 text-sm font-extrabold text-white shadow-[3px_3px_0px_#111827] hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px]"
          >
            {isEn ? "Sign In" : "Masuk ke Akun"}
          </Link>
          <Link
            href="/daftar"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-5 text-sm font-extrabold text-[#111827] hover:bg-[#FEF9C3]"
          >
            {isEn ? "Create Student Account" : "Daftar NIM Baru"}
          </Link>
        </div>

        <div className="mt-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-xs font-extrabold text-[#15803D] underline underline-offset-4 hover:text-[#166534]"
          >
            {isEn ? "Back to Campus Catalog" : "Kembali ke Katalog Kampus"}
          </Link>
        </div>
      </section>
    </main>
  );
}

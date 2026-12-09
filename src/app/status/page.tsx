import type { Metadata } from "next";
import Link from "next/link";
import { StatusLookupForm } from "@/components/StatusLookupForm";

export const metadata: Metadata = {
  title: "Pantau Status Laporan",
  description: "Pantau perkembangan laporan Anda menggunakan kode lacak privat.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StatusPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-bold text-[#991B1B]">
          Pemantauan Privat
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Pantau Status Laporan
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed text-pretty">
          Halaman ini hanya menampilkan status penanganan, tanggal pembaruan, catatan publik singkat, dan lembaga tujuan. Kronologi maupun kontak pelapor tidak pernah ditampilkan di halaman publik.
        </p>
      </header>

      <section className="surface-card rounded-2xl p-6 sm:p-8">
        <StatusLookupForm />
      </section>

      <section className="surface-inset rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#52525B]">
          Belum membuat laporan? Anda dapat menelusuri dokumen anggaran terlebih dahulu.
        </p>
        <Link
          href="/transparansi"
          className="btn-tactile-secondary inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
        >
          Buka Transparansi
        </Link>
      </section>
    </div>
  );
}

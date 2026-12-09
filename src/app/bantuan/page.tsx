import type { Metadata } from "next";
import Link from "next/link";
import { HelpResourcesPanel } from "@/components/HelpResourcesPanel";
import { QuickExitButton } from "@/components/QuickExitButton";

export const metadata: Metadata = {
  title: "Bantuan & Perlindungan Pelapor",
  description:
    "Langkah awal perlindungan diri dan rujukan lembaga untuk pelapor yang mengalami kekhawatiran atau ancaman.",
};

export default function BantuanPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-bold text-[#991B1B]">
            Dukungan Keselamatan Pelapor
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
            Butuh Bantuan atau Merasa Tidak Aman?
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed text-pretty">
            Halaman ini dimuat dari konfigurasi statis sehingga tetap dapat dibuka kapan saja. Gunakan tombol Keluar Cepat bila Anda perlu segera berpindah ke halaman netral.
          </p>
        </div>

        <QuickExitButton className="shrink-0" />
      </header>

      <HelpResourcesPanel showQuickExit={false} />

      <section className="bg-[#F8F7F6] border border-[#E4E4E7] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[#18181B]">
            Sudah pernah mengirim laporan dan mengalami ancaman?
          </h2>
          <p className="text-sm text-[#52525B]">
            Buka halaman status menggunakan kode lacak Anda lalu tekan tombol &ldquo;Saya mengalami ancaman&rdquo; agar prioritas perlindungan dinaikkan di sistem.
          </p>
        </div>

        <Link
          href="/status"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
        >
          Pantau Status Laporan
        </Link>
      </section>
    </div>
  );
}

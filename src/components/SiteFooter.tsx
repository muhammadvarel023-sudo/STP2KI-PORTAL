import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-sm font-bold text-[#991B1B]">
            STP2KI — Sistem Terpadu Pencegahan dan Pemulihan Korupsi Indonesia
          </p>
          <p className="text-sm text-[#52525B] text-pretty">
            Prototipe edukatif mata kuliah Pendidikan Kewarganegaraan. Seluruh dokumen anggaran bersifat fiktif untuk simulasi transparansi dan pengawasan publik.
          </p>
        </div>

        <nav aria-label="Navigasi bawah" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold">
          <Link
            href="/transparansi"
            className="min-h-[44px] inline-flex items-center text-[#18181B] hover:text-[#991B1B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
          >
            Transparansi
          </Link>
          <Link
            href="/pengawasan"
            className="min-h-[44px] inline-flex items-center text-[#18181B] hover:text-[#991B1B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
          >
            Pengawasan
          </Link>
          <Link
            href="/status"
            className="min-h-[44px] inline-flex items-center text-[#18181B] hover:text-[#991B1B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
          >
            Pantau Status
          </Link>
          <Link
            href="/tentang"
            className="min-h-[44px] inline-flex items-center text-[#18181B] hover:text-[#991B1B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
          >
            Tentang
          </Link>
          <Link
            href="/bantuan"
            className="min-h-[44px] inline-flex items-center text-[#991B1B] hover:text-[#7F1D1D] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
          >
            Butuh Bantuan?
          </Link>
        </nav>
      </div>
    </footer>
  );
}

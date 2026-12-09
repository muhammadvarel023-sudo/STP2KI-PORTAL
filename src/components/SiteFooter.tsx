import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/transparansi", label: "Transparansi", highlight: false },
  { href: "/pengawasan", label: "Pengawasan", highlight: false },
  { href: "/status", label: "Pantau Status", highlight: false },
  { href: "/tentang", label: "Tentang", highlight: false },
  { href: "/bantuan", label: "Butuh Bantuan?", highlight: true },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-1.5 lg:max-w-md xl:max-w-lg min-w-0">
          <p className="text-sm font-bold text-[#991B1B]">
            STP2KI — Sistem Terpadu Pencegahan dan Pemulihan Korupsi Indonesia
          </p>
          <p className="text-sm text-[#52525B] text-pretty">
            Prototipe edukatif mata kuliah Pendidikan Kewarganegaraan. Seluruh dokumen anggaran bersifat fiktif untuk simulasi transparansi dan pengawasan publik.
          </p>
        </div>

        <nav
          aria-label="Navigasi bawah"
          className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2 text-sm font-bold shrink-0"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`min-h-[44px] inline-flex items-center whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1 ${
                item.highlight
                  ? "text-[#991B1B] hover:text-[#7F1D1D]"
                  : "text-[#18181B] hover:text-[#991B1B]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

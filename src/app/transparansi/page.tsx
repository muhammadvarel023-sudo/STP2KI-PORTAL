import type { Metadata } from "next";
import Link from "next/link";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import {
  CATEGORY_BADGE_STYLES,
  CATEGORY_LABELS,
  formatRupiah,
} from "@/lib/format";
import { documentFilterSchema } from "@/lib/validation";
import { listDocuments } from "@/server/documents";

export const metadata: Metadata = {
  title: "Portal Transparansi",
  description:
    "Telusuri dokumen anggaran dan pengadaan publik fiktif pada prototipe STP2KI.",
};

export const dynamic = "force-dynamic";

interface TransparansiPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function pickSingle(
  value: string | string[] | undefined,
): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function TransparansiPage({
  searchParams,
}: TransparansiPageProps) {
  const rawParams = await searchParams;
  const parsed = documentFilterSchema.safeParse({
    q: pickSingle(rawParams.q),
    year: pickSingle(rawParams.year),
    agency: pickSingle(rawParams.agency),
    category: pickSingle(rawParams.category),
  });

  const filters = parsed.success
    ? parsed.data
    : { q: "", year: undefined, agency: "", category: undefined };

  const { items, agencies, years, dbConfigured, errorMessage } =
    await listDocuments(filters);

  const hasActiveFilter = Boolean(
    filters.q || filters.year || filters.agency || filters.category,
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-3 max-w-3xl">
        <p className="text-sm font-bold text-[#991B1B]">
          Tahap 1 STP2KI • Pencegahan
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Portal Transparansi Anggaran Publik
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed text-pretty">
          Periksa ringkasan paket pengadaan barang, konstruksi, dan jasa lintas instansi. Jika menemukan kejanggalan pada dokumen tertentu, Anda dapat langsung merujuknya ke formulir pengaduan.
        </p>
      </header>

      <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />

      {/* Search & Filter Form */}
      <section
        aria-label="Pencarian dan filter dokumen"
        className="bg-white border border-[#E4E4E7] rounded-2xl p-5 sm:p-6 shadow-sm"
      >
        <form method="GET" action="/transparansi" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 space-y-1.5">
              <label
                htmlFor="filter-q"
                className="block text-sm font-bold text-[#18181B]"
              >
                Kata kunci (judul, instansi, atau tahun)
              </label>
              <input
                id="filter-q"
                name="q"
                type="search"
                defaultValue={filters.q}
                placeholder="Contoh: komputer, jalan, 2024"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] placeholder:text-[#71717A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label
                htmlFor="filter-year"
                className="block text-sm font-bold text-[#18181B]"
              >
                Tahun
              </label>
              <select
                id="filter-year"
                name="year"
                defaultValue={filters.year ? String(filters.year) : ""}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
              >
                <option value="">Semua tahun</option>
                {(years.length > 0 ? years : [2025, 2024, 2023]).map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="filter-agency"
                className="block text-sm font-bold text-[#18181B]"
              >
                Instansi
              </label>
              <select
                id="filter-agency"
                name="agency"
                defaultValue={filters.agency}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
              >
                <option value="">Semua instansi</option>
                {agencies.map((agency) => (
                  <option key={agency} value={agency}>
                    {agency}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label
                htmlFor="filter-category"
                className="block text-sm font-bold text-[#18181B]"
              >
                Kategori
              </label>
              <select
                id="filter-category"
                name="category"
                defaultValue={filters.category ?? ""}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
              >
                <option value="">Semua</option>
                <option value="barang">Barang</option>
                <option value="konstruksi">Konstruksi</option>
                <option value="jasa">Jasa</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-sm text-[#52525B] tabular-nums">
              Menampilkan <strong className="text-[#18181B]">{items.length}</strong> dokumen anggaran
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {hasActiveFilter && (
                <Link
                  href="/transparansi"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Atur Ulang
                </Link>
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold hover:-translate-y-0.5 active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>Cari</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Document List or Empty State */}
      {items.length === 0 ? (
        <section className="bg-white border border-[#E4E4E7] rounded-2xl p-8 sm:p-10 text-center space-y-3 shadow-sm">
          <h2 className="text-xl font-bold text-[#18181B]">
            Dokumen tidak ditemukan
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] max-w-md mx-auto text-pretty">
            {!dbConfigured
              ? "Data dokumen belum tersedia karena database belum terhubung."
              : "Tidak ada dokumen yang cocok dengan kata kunci atau filter yang dipilih. Coba ubah atau atur ulang pencarian."}
          </p>
          {hasActiveFilter && (
            <div className="pt-2">
              <Link
                href="/transparansi"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
                Tampilkan Semua Dokumen
              </Link>
            </div>
          )}
        </section>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((doc) => (
            <li
              key={doc.id}
              className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm hover:-translate-y-0.5 hover:border-[#991B1B]/35 hover:shadow-md transition-[transform,border-color,box-shadow] duration-200 ease-out flex flex-col justify-between gap-5 min-w-0"
            >
              <div className="space-y-3 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 ${CATEGORY_BADGE_STYLES[doc.category]}`}
                  >
                    {CATEGORY_LABELS[doc.category]}
                  </span>
                  <span className="text-sm font-bold text-[#52525B] tabular-nums">
                    Tahun {doc.year}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#18181B] leading-snug break-words">
                  {doc.title}
                </h2>

                <p className="text-sm text-[#52525B] line-clamp-2 text-pretty">
                  {doc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs text-[#52525B] truncate">{doc.agency}</p>
                  <p className="text-base font-bold text-[#18181B] tabular-nums">
                    {formatRupiah(doc.amount_idr)}
                  </p>
                </div>

                <Link
                  href={`/transparansi/${doc.id}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Lihat Dokumen
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

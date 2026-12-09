import type { Metadata } from "next";
import Link from "next/link";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { SpotlightDocumentCard } from "@/components/SpotlightDocumentCard";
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

function pickSingle(value: string | string[] | undefined): string {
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <header className="space-y-3 max-w-3xl">
        <p className="text-sm font-bold text-[#991B1B]">
          Tahap 1 STP2KI • Pencegahan
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Portal Transparansi Anggaran Publik
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed text-pretty">
          Periksa ringkasan paket pengadaan barang, konstruksi, dan jasa lintas instansi. Klik salah satu kartu dokumen untuk meninjau detail PDF atau langsung merujuknya ke formulir pengaduan.
        </p>
      </header>

      <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />

      {/* Search & Filter Form */}
      <section
        aria-label="Pencarian dan filter dokumen"
        className="surface-card rounded-2xl p-5 sm:p-6"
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
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] placeholder:text-[#71717A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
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
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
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
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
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
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:border-[#991B1B]"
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
                  className="btn-tactile-secondary inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Atur Ulang
                </Link>
              )}
              <button
                type="submit"
                className="btn-tactile-primary inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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

      {/* Document Bento Grid or Empty State */}
      {items.length === 0 ? (
        <section className="surface-card rounded-2xl p-8 sm:p-10 text-center space-y-3">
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
                className="btn-tactile-primary inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
                Tampilkan Semua Dokumen
              </Link>
            </div>
          )}
        </section>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((doc) => (
            <li key={doc.id} className="flex">
              <SpotlightDocumentCard
                id={doc.id}
                title={doc.title}
                agency={doc.agency}
                year={doc.year}
                category={doc.category}
                amountIdr={doc.amount_idr}
                description={doc.description}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

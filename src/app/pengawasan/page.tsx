import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pengawasan & Pelaporan",
  description:
    "Sampaikan dugaan kejanggalan dokumen anggaran secara aman tanpa akun di prototipe STP2KI.",
};

const REPORT_STEPS = [
  {
    num: "01",
    title: "Isi Uraian Dugaan",
    detail:
      "Tuliskan judul laporan, instansi terkait, kategori dugaan, dan kronologi fakta tanpa menyebut nama pribadi.",
  },
  {
    num: "02",
    title: "Lampirkan Rujukan Dokumen",
    detail:
      "Pilih 1 hingga 5 dokumen anggaran dari Portal Transparansi sebagai dasar rujukan laporan.",
  },
  {
    num: "03",
    title: "Tinjau & Terima Kode Lacak",
    detail:
      "Periksa ringkasan, tentukan apakah perlu kontak opsional atau opsi perlindungan, lalu simpan kode lacak unik Anda.",
  },
] as const;

export default function PengawasanPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <section className="surface-card rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-bold text-[#991B1B]">
            Tahap 2 STP2KI • Pengawasan &amp; Deteksi
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
            Laporkan Dugaan Kejanggalan Anggaran Tanpa Membuka Identitas
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed text-pretty">
            Formulir pengaduan terdiri dari tiga langkah ringkas. Anda tidak perlu membuat akun, kolom kontak bersifat opsional, dan seluruh laporan hanya dapat dipantau memakai kode lacak acak yang dibuat sekali saat pengiriman.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          <Link
            href="/pengawasan/lapor"
            className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Mulai Buat Laporan
          </Link>
          <Link
            href="/status"
            className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-lg text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Pantau Status Laporan
          </Link>
        </div>
      </section>

      <section aria-label="Tahapan pengisian laporan" className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#18181B]">
          Alur Pengisian 3 Langkah
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REPORT_STEPS.map((item) => (
            <li
              key={item.num}
              className="surface-card surface-card-interactive rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FDECEA] border border-[#991B1B]/15 text-[#7F1D1D] text-sm font-bold tabular-nums">
                  {item.num}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#18181B]">
                {item.title}
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="surface-card border-l-4 border-l-[#991B1B] bg-[#FDECEA]/60 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h2 className="text-base font-bold text-[#7F1D1D]">
            Ingin memilih dokumen anggaran terlebih dahulu?
          </h2>
          <p className="text-sm text-[#7F1D1D]/90">
            Buka Portal Transparansi, temukan dokumen yang ingin dirujuk, lalu klik tombol Laporkan Kejanggalan agar dokumen otomatis terisi di formulir.
          </p>
        </div>
        <Link
          href="/transparansi"
          className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-bold shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
        >
          Buka Transparansi
        </Link>
      </section>
    </div>
  );
}

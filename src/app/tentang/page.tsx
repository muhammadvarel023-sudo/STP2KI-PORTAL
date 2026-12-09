import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang STP2KI",
  description:
    "Penjelasan tiga tahap STP2KI, batas cakupan prototipe, serta relevansi dengan nilai Pancasila.",
};

const STAGES = [
  {
    stage: "Tahap 1 — Transparansi (Pencegahan)",
    status: "Dibangun di Website",
    built: true,
    summary:
      "Membuka akses publik terhadap dokumen anggaran dan pengadaan agar warga, jurnalis, dan akademisi dapat memeriksa kewajaran paket kegiatan sebelum terjadi kerugian negara.",
  },
  {
    stage: "Tahap 2 — Pengawasan (Deteksi)",
    status: "Dibangun di Website (Simulasi Penerusan)",
    built: true,
    summary:
      "Menyediakan formulir pengaduan terpadu berbasis rujukan dokumen, perlindungan identitas melalui kode lacak acak ter-hash, pemantauan linimasa 4 tahap, serta jalur bantuan bagi pelapor yang merasa tidak aman.",
  },
  {
    stage: "Tahap 3 — Penindakan & Pemulihan",
    status: "Kebijakan Hukum (Tidak Dibangun sebagai Fitur Web)",
    built: false,
    summary:
      "Perampasan aset hasil tindak pidana korupsi, pencabutan hak jabatan, dan sanksi hukum merupakan ranah sistem peradilan dan aparat berwenang. Portal web ini sengaja tidak menyediakan fitur penghakiman publik atau sanksi sosial tanpa dasar hukum.",
  },
] as const;

export default function TentangPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-sm font-bold text-[#991B1B]">
          Konsep &amp; Batas Cakupan Prototipe
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Tentang Sistem Terpadu Pencegahan dan Pemulihan Korupsi Indonesia (STP2KI)
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed text-pretty">
          STP2KI lahir dari gagasan Essay Pendidikan Kewarganegaraan Kelompok 2 sebagai respons atas penurunan Indeks Persepsi Korupsi (CPI) Indonesia dari 37 (2024) menjadi 34 (2025). Keadilan hukum tidak cukup bertumpu pada pemidanaan, melainkan membutuhkan pencegahan yang terbuka dan pengawasan warga yang aman.
        </p>
      </header>

      {/* 3 Stages Explanation */}
      <section aria-label="Tiga tahap STP2KI" className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#18181B]">
          Tiga Tahap STP2KI &amp; Cakupan Prototipe
        </h2>
        <div className="space-y-4">
          {STAGES.map((item) => (
            <article
              key={item.stage}
              className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#18181B]">
                  {item.stage}
                </h3>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                    item.built
                      ? "bg-[#ECFDF5] text-[#065F46]"
                      : "bg-[#F4F4F5] text-[#52525B]"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed text-pretty">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Pancasila Link */}
      <section
        aria-label="Kaitan dengan Pancasila"
        className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
      >
        <h2 className="font-display text-2xl font-bold text-[#18181B]">
          Landasan Nilai Pancasila
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#F8F7F6] border border-[#E4E4E7] p-5 space-y-2">
            <h3 className="text-base font-bold text-[#991B1B]">
              Sila ke-2: Kemanusiaan yang Adil dan Beradab
            </h3>
            <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
              Portal ini menjunjung praduga tak bersalah dengan memakai bahasa netral (&ldquo;dugaan kejanggalan&rdquo;), menolak penghakiman sosial tanpa proses hukum, serta melindungi keselamatan pelapor dari ancaman atau pembalasan.
            </p>
          </div>
          <div className="rounded-xl bg-[#F8F7F6] border border-[#E4E4E7] p-5 space-y-2">
            <h3 className="text-base font-bold text-[#991B1B]">
              Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia
            </h3>
            <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
              Anggaran publik adalah hak masyarakat untuk kepentingan bersama. Transparansi dan pengawasan partisipatif memastikan dana pembangunan dikelola secara adil dan tepat sasaran.
            </p>
          </div>
        </div>
      </section>

      {/* Prototype Disclaimer */}
      <section className="bg-[#7F1D1D] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <h2 className="font-display text-xl font-bold">
          Disclaimer Prototipe
        </h2>
        <p className="text-sm sm:text-base text-white/90 leading-relaxed text-pretty">
          Prototipe untuk tugas Pendidikan Kewarganegaraan. Jangan masukkan data pribadi atau laporan nyata. Seluruh nama instansi, dokumen anggaran, dan alur penerusan lembaga pada website ini bersifat fiktif dan simulatif.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/transparansi"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-[#7F1D1D] hover:bg-[#FDECEA] text-sm font-bold transition-colors"
          >
            Lihat Portal Transparansi
          </Link>
          <Link
            href="/pengawasan"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-white/40 text-white hover:bg-white/10 text-sm font-bold transition-colors"
          >
            Coba Alur Pengawasan
          </Link>
        </div>
      </section>
    </div>
  );
}

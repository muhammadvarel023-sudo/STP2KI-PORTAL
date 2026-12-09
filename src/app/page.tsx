import Link from "next/link";

const WORKFLOW_STEPS = [
  {
    step: "1",
    title: "Periksa Dokumen Anggaran",
    description:
      "Cari dokumen pengadaan barang, konstruksi, atau jasa berdasarkan instansi, tahun, dan nilai anggaran.",
    href: "/transparansi",
    linkLabel: "Buka Transparansi",
  },
  {
    step: "2",
    title: "Rujuk Dokumen saat Melapor",
    description:
      "Temukan kejanggalan? Klik Laporkan Kejanggalan langsung dari halaman dokumen agar rujukan otomatis terisi.",
    href: "/pengawasan",
    linkLabel: "Mulai Pengawasan",
  },
  {
    step: "3",
    title: "Kirim & Simpan Kode Lacak",
    description:
      "Tanpa membuat akun. Sistem memberi kode acak satu kali tampil untuk menjaga kerahasiaan laporan.",
    href: "/pengawasan/lapor",
    linkLabel: "Alur Pengaduan",
  },
  {
    step: "4",
    title: "Pantau & Akses Perlindungan",
    description:
      "Lacak perkembangan verifikasi secara privat dan aktifkan jalur bantuan kapan pun pelapor merasa terancam.",
    href: "/status",
    linkLabel: "Pantau Status",
  },
] as const;

const STP2KI_PILLARS = [
  {
    stage: "Tahap 1",
    name: "Transparansi (Pencegahan)",
    scope: "Tersedia di Portal",
    active: true,
    detail:
      "Membuka akses pencarian dokumen pengadaan publik agar warga, jurnalis, dan akademisi dapat mengawasi sejak awal.",
  },
  {
    stage: "Tahap 2",
    name: "Pengawasan (Deteksi)",
    scope: "Tersedia di Portal (Simulasi)",
    active: true,
    detail:
      "Kanal pengaduan terpadu dengan perlindungan identitas, pemantauan 4 tahap, serta simulasi penerusan ke Ombudsman RI, KPK, Kejaksaan, atau Polri.",
  },
  {
    stage: "Tahap 3",
    name: "Penindakan & Pemulihan",
    scope: "Kebijakan Hukum",
    active: false,
    detail:
      "Perampasan aset dan sanksi hukum merupakan kewenangan aparat penegak hukum, bukan fitur portal web. Penjelasannya dirangkum di halaman Tentang.",
  },
] as const;

const PRIVACY_GUARANTEES = [
  {
    title: "Tanpa Akun & Kontak Opsional",
    detail:
      "Pelapor tidak perlu mendaftar. Kolom kontak boleh dikosongkan dan tidak pernah ditampilkan ke publik.",
  },
  {
    title: "Kode Lacak Acak Ter-hash",
    detail:
      "Kode unik STP2KI dibuat secara acak dan hanya hash-nya yang disimpan sehingga tidak bisa ditebak secara berurutan.",
  },
  {
    title: "Laporan Tidak Pernah Publik",
    detail:
      "Pengunjung lain tidak dapat melihat daftar laporan, kronologi, ataupun data pribadi pelapor di halaman mana pun.",
  },
  {
    title: "Bahasa Netral & Jalur Aman",
    detail:
      "Menggunakan istilah dugaan kejanggalan tanpa menghakimi pihak tertentu, dilengkapi halaman Bantuan dan tombol Keluar Cepat.",
  },
] as const;

const MICRO_FLOW_LABELS = [
  "Dokumen",
  "Laporan",
  "Kode Lacak",
  "Linimasa",
] as const;

export default function HomePage() {
  return (
    <div>
      {/* Band 1: Welcome Hero Split */}
      <section className="bg-white border-b border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div
                style={{ animationDelay: "0ms" }}
                className="animate-hero-enter inline-flex items-center gap-2 rounded-full bg-[#FDECEA] text-[#7F1D1D] px-3.5 py-1.5 text-sm font-bold"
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
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>
                  Sistem Terpadu Pencegahan &amp; Pemulihan Korupsi Indonesia
                </span>
              </div>

              <div
                style={{ animationDelay: "80ms" }}
                className="animate-hero-enter space-y-4"
              >
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-[1.15] text-balance">
                  Awasi anggaran publik, laporkan kejanggalan secara aman.
                </h1>
                <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-[62ch] text-pretty">
                  STP2KI menghubungkan keterbukaan dokumen pengadaan dengan kanal pengawasan masyarakat. Periksa dokumen anggaran, rujuk langsung dokumen saat melapor, dan pantau progresnya tanpa membuka identitas.
                </p>
              </div>

              <div
                style={{ animationDelay: "160ms" }}
                className="animate-hero-enter flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
              >
                <Link
                  href="/transparansi"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-base font-bold shadow-sm hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] transition-[background-color,transform,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Telusuri Dokumen Anggaran
                </Link>
                <Link
                  href="/pengawasan"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-lg bg-white hover:bg-[#F4F4F5] text-[#18181B] border border-[#71717A] text-base font-bold hover:-translate-y-0.5 active:scale-[0.99] transition-[background-color,transform,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Buat Laporan Dugaan
                </Link>
              </div>

              <div
                style={{ animationDelay: "240ms" }}
                className="animate-hero-enter pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#52525B]"
              >
                <Link
                  href="/status"
                  className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#991B1B] hover:text-[#7F1D1D] underline decoration-[#991B1B]/40 underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
                >
                  <span>Sudah punya kode lacak? Pantau status laporan</span>
                </Link>
              </div>
            </div>

            {/* Focal Visual Anchor: Clear Micro-Flow + Timeline Illustration */}
            <aside
              aria-label="Ilustrasi alur dokumen dan linimasa status"
              style={{ animationDelay: "180ms" }}
              className="animate-hero-enter lg:col-span-5 bg-[#F8F7F6] border border-[#E4E4E7] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4 min-w-0"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#18181B]">
                  Alur Ringkas Pelaporan
                </p>
                <span className="inline-flex items-center rounded-full bg-white border border-[#E4E4E7] px-2.5 py-0.5 text-xs font-bold text-[#52525B]">
                  Simulasi Alur
                </span>
              </div>

              {/* Micro-flow Strip */}
              <div
                aria-label="Tahapan singkat: Dokumen, Laporan, Kode Lacak, Linimasa"
                className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white border border-[#E4E4E7] p-2.5 text-xs font-bold text-[#18181B]"
              >
                {MICRO_FLOW_LABELS.map((label, idx) => (
                  <div key={label} className="inline-flex items-center gap-1.5">
                    <span
                      className={`px-2 py-1 rounded-md ${
                        idx === 0
                          ? "bg-[#EFF6FF] text-[#1E40AF]"
                          : idx === 2
                            ? "bg-[#FDECEA] text-[#7F1D1D]"
                            : "bg-[#F4F4F5] text-[#18181B]"
                      }`}
                    >
                      {label}
                    </span>
                    {idx < MICRO_FLOW_LABELS.length - 1 && (
                      <svg
                        className="w-3.5 h-3.5 text-[#71717A] shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>

              {/* Sample Document Card */}
              <div className="bg-white border border-[#E4E4E7] rounded-xl p-4 space-y-2.5 shadow-xs">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1E40AF] px-2.5 py-0.5 text-xs font-bold whitespace-nowrap shrink-0">
                    Barang
                  </span>
                  <span className="text-xs font-bold text-[#52525B] tabular-nums">
                    Tahun 2024
                  </span>
                </div>
                <p className="text-sm font-bold text-[#18181B] leading-snug">
                  Pengadaan Perangkat Komputer Laboratorium Sekolah
                </p>
                <div className="flex items-center justify-between gap-2 text-xs text-[#52525B] pt-1.5 border-t border-[#F4F4F5]">
                  <span className="truncate">Dinas Pendidikan Kota Harapan</span>
                  <span className="font-bold text-[#18181B] tabular-nums shrink-0">
                    Rp 1.450.000.000
                  </span>
                </div>
              </div>

              {/* Connector */}
              <div className="flex items-center gap-2 px-2 text-xs font-bold text-[#991B1B]">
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
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
                <span className="tabular-nums">
                  Kode Lacak: STP2KI-K8M4P2R9TX
                </span>
              </div>

              {/* Vertical 4-Stage Status Timeline */}
              <div className="bg-white border border-[#E4E4E7] rounded-xl p-4 space-y-3 shadow-xs">
                <p className="text-xs font-bold text-[#52525B]">
                  Linimasa Status Publik (Tanpa Identitas Pelapor)
                </p>
                <ol className="space-y-3 relative">
                  <li className="flex items-start gap-3">
                    <span
                      className="w-2.5 h-2.5 mt-1.5 rounded-full bg-[#991B1B] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#18181B]">
                        Laporan diterima
                      </p>
                      <p className="text-xs text-[#52525B] tabular-nums">
                        12 Mei 2025, 09.14 WIB
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="w-2.5 h-2.5 mt-1.5 rounded-full bg-[#991B1B] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#18181B]">
                        Dalam verifikasi awal
                      </p>
                      <p className="text-xs text-[#52525B] tabular-nums">
                        14 Mei 2025, 14.30 WIB • Rujukan terverifikasi
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="relative flex items-center justify-center w-2.5 h-2.5 mt-1.5 shrink-0">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#B91C1C]/50 animate-status-pulse"
                      />
                      <span
                        aria-hidden="true"
                        className="relative w-2.5 h-2.5 rounded-full bg-[#B91C1C] ring-4 ring-[#FDECEA]"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#991B1B]">
                        Diteruskan ke lembaga berwenang
                      </p>
                      <p className="text-xs text-[#52525B]">
                        Tujuan simulasi: Ombudsman RI
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="w-2.5 h-2.5 mt-1.5 rounded-full bg-[#D4D4D8] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#52525B]">
                        Hasil penanganan
                      </p>
                      <p className="text-xs text-[#52525B]">
                        Menunggu pembaruan verifikator
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Band 2: Context & 3 Pillars (Warm Paper Background) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* CPI Drop Callout */}
          <div className="lg:col-span-5 bg-[#7F1D1D] text-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#FDECEA]">
                Latar Belakang Masalah
              </p>
              <h2 className="font-display text-2xl font-bold leading-snug text-balance">
                Mengapa pencegahan dan pengawasan publik mendesak?
              </h2>
            </div>

            <div className="flex items-baseline gap-4 py-3 border-y border-white/15">
              <div>
                <p className="text-xs text-[#FDECEA]">CPI Indonesia 2024</p>
                <p className="font-display text-4xl font-bold tabular-nums">37</p>
              </div>
              <svg
                className="w-6 h-6 text-[#FDECEA] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              <div>
                <p className="text-xs text-[#FDECEA]">CPI Indonesia 2025</p>
                <p className="font-display text-4xl font-bold tabular-nums">34</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed text-pretty">
              Penurunan Indeks Persepsi Korupsi menunjukkan bahwa penindakan pascakejadian belum cukup. Masyarakat memerlukan akses anggaran yang mudah dibaca sekaligus ruang pelaporan yang tidak membahayakan pelapor.
            </p>
          </div>

          {/* 3 Pillars of STP2KI */}
          <div className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#18181B] leading-snug text-balance">
                Tiga Pilar Konsep STP2KI
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] max-w-[62ch] text-pretty">
                Prototipe ini mewujudkan dua tahap pertama secara langsung di web, sedangkan tahap penindakan hukum dijelaskan sebagai konteks kebijakan.
              </p>
            </div>

            <div className="divide-y divide-[#E4E4E7]">
              {STP2KI_PILLARS.map((pillar) => (
                <div
                  key={pillar.stage}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5"
                >
                  <div className="sm:w-44 shrink-0 space-y-1">
                    <p className="text-xs font-bold text-[#991B1B]">
                      {pillar.stage}
                    </p>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        pillar.active
                          ? "bg-[#ECFDF5] text-[#065F46]"
                          : "bg-[#F4F4F5] text-[#52525B]"
                      }`}
                    >
                      {pillar.scope}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-base font-bold text-[#18181B]">
                      {pillar.name}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: 4-Step Citizen Flow (Clean White Surface) */}
      <section className="bg-white border-y border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="space-y-2 max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] leading-snug text-balance">
              Alur Penggunaan dalam 4 Langkah
            </h2>
            <p className="text-base text-[#52525B] text-pretty">
              Dirancang agar warga tidak perlu mencari ulang dokumen atau membuat akun sebelum menyampaikan temuan.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="bg-[#F8F7F6] border border-[#E4E4E7] rounded-2xl p-6 shadow-xs hover:-translate-y-0.5 hover:border-[#991B1B]/40 hover:shadow-md transition-[transform,border-color,box-shadow] duration-200 ease-out flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FDECEA] text-[#7F1D1D] text-base font-bold tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#18181B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D] underline decoration-[#991B1B]/40 underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md w-fit"
                >
                  {item.linkLabel}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 4: Privacy & Protection Commitments */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="bg-white border border-[#E4E4E7] border-l-4 border-l-[#991B1B] rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-[#18181B] leading-snug text-balance">
                Prinsip Privasi &amp; Perlindungan Pelapor
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] text-pretty">
                Setiap halaman dan alur data di prototipe ini membatasi eksposur identitas sejak laporan dikirim.
              </p>
            </div>
            <Link
              href="/bantuan"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FDECEA] hover:bg-[#991B1B] text-[#7F1D1D] hover:text-white text-sm font-bold active:scale-[0.99] transition-[background-color,color,transform] duration-150 ease-out shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              Lihat Jalur Bantuan
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E4E4E7]">
            {PRIVACY_GUARANTEES.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h3 className="text-base font-bold text-[#18181B]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

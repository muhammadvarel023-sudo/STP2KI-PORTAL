import Link from "next/link";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Periksa Dokumen Anggaran",
    description:
      "Cari dokumen pengadaan barang, konstruksi, atau jasa berdasarkan instansi, tahun, dan nilai anggaran.",
    href: "/transparansi",
    linkLabel: "Buka Transparansi",
    iconPath:
      "M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z",
  },
  {
    step: "02",
    title: "Rujuk Dokumen saat Melapor",
    description:
      "Temukan kejanggalan? Klik Laporkan Kejanggalan langsung dari halaman dokumen agar rujukan otomatis terisi.",
    href: "/pengawasan",
    linkLabel: "Mulai Pengawasan",
    iconPath:
      "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M12 18v-6 M9 15h6",
  },
  {
    step: "03",
    title: "Kirim & Simpan Kode Lacak",
    description:
      "Tanpa membuat akun. Sistem memberi kode acak satu kali tampil untuk menjaga kerahasiaan laporan.",
    href: "/pengawasan/lapor",
    linkLabel: "Alur Pengaduan",
    iconPath:
      "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4",
  },
  {
    step: "04",
    title: "Pantau & Akses Perlindungan",
    description:
      "Lacak perkembangan verifikasi secara privat dan aktifkan jalur bantuan kapan pun pelapor merasa terancam.",
    href: "/status",
    linkLabel: "Pantau Status",
    iconPath:
      "M22 12h-4l-3 9L9 3l-3 9H2",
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
      {/* Band 1: Welcome Hero on Architectural Stone Canvas */}
      <section className="relative bg-civic-grid border-b border-[#18181B]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,transparent_45%,#F4F2EF_100%)]"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div
                style={{ animationDelay: "0ms" }}
                className="animate-hero-enter inline-flex items-center gap-2 rounded-full bg-white border border-[#991B1B]/20 shadow-xs text-[#7F1D1D] px-3.5 py-1.5 text-sm font-bold"
              >
                <svg
                  className="w-4 h-4 shrink-0 text-[#991B1B]"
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
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-[1.14] text-balance">
                  Awasi anggaran publik, laporkan kejanggalan secara aman.
                </h1>
                <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-[60ch] text-pretty">
                  STP2KI menghubungkan keterbukaan dokumen pengadaan dengan kanal pengawasan masyarakat. Periksa dokumen anggaran, rujuk langsung dokumen saat melapor, dan pantau progresnya tanpa membuka identitas.
                </p>
              </div>

              <div
                style={{ animationDelay: "160ms" }}
                className="animate-hero-enter flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
              >
                <Link
                  href="/transparansi"
                  className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Telusuri Dokumen Anggaran
                </Link>
                <Link
                  href="/pengawasan"
                  className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-lg text-base font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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

            {/* Floating Product Preview Window */}
            <div
              style={{ animationDelay: "160ms" }}
              className="animate-hero-enter lg:col-span-5 relative min-w-0"
            >
              {/* Warm Maroon Radial Glow Behind Window */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.14),transparent_70%)]"
              />

              <aside
                aria-label="Ilustrasi alur dokumen dan linimasa status"
                className="relative surface-floating rounded-2xl overflow-hidden"
              >
                {/* Mini Window Header Bar */}
                <div className="bg-[#FAF8F6] border-b border-[#18181B]/10 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#991B1B]/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D4D4D8]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D4D4D8]" />
                    </div>
                    <span className="text-xs font-bold text-[#52525B] truncate">
                      Alur Ringkas Pelaporan
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-white border border-[#18181B]/10 px-2.5 py-0.5 text-xs font-bold text-[#7F1D1D] shrink-0">
                    Simulasi Alur
                  </span>
                </div>

                {/* Window Body with Tier-3 Recessed Inset Sub-Panels */}
                <div className="p-4 sm:p-5 space-y-3.5 bg-white">
                  {/* Micro-flow Strip */}
                  <div
                    aria-label="Tahapan singkat: Dokumen, Laporan, Kode Lacak, Linimasa"
                    className="surface-inset flex flex-wrap items-center gap-1.5 rounded-xl p-2.5 text-xs font-bold text-[#18181B]"
                  >
                    {MICRO_FLOW_LABELS.map((label, idx) => (
                      <div key={label} className="inline-flex items-center gap-1.5">
                        <span
                          className={`px-2 py-1 rounded-md ${
                            idx === 0
                              ? "bg-[#EFF6FF] text-[#1E40AF]"
                              : idx === 2
                                ? "bg-[#FDECEA] text-[#7F1D1D]"
                                : "bg-white text-[#18181B] border border-[#18181B]/10"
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

                  {/* Sample Document Recessed Card */}
                  <div className="surface-inset rounded-xl p-4 space-y-2.5">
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
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B] pt-2 border-t border-[#18181B]/10">
                      <span className="truncate">
                        Dinas Pendidikan Kota Harapan
                      </span>
                      <span className="font-bold text-[#18181B] tabular-nums shrink-0">
                        Rp 1.450.000.000
                      </span>
                    </div>
                  </div>

                  {/* Connector */}
                  <div className="flex items-center gap-2 px-1.5 text-xs font-bold text-[#991B1B]">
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
                  <div className="surface-inset rounded-xl p-4 space-y-3">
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
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Bento Context & 3 Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* CPI Drop Callout Card */}
          <div className="lg:col-span-5 bg-[#7F1D1D] text-white rounded-2xl p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_18px_36px_-14px_rgba(127,29,29,0.45)] flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-[#FDECEA]">
                  Latar Belakang Masalah
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-balance">
                  Mengapa pencegahan dan pengawasan publik mendesak?
                </h2>
              </div>

              <div className="rounded-xl bg-black/15 border border-white/15 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#FDECEA]">CPI Indonesia 2024</p>
                  <p className="font-display text-4xl font-bold tabular-nums">
                    37
                  </p>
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
                  <p className="font-display text-4xl font-bold tabular-nums">
                    34
                  </p>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed text-pretty">
              Penurunan Indeks Persepsi Korupsi menunjukkan bahwa penindakan pascakejadian belum cukup. Masyarakat memerlukan akses anggaran yang mudah dibaca sekaligus ruang pelaporan yang tidak membahayakan pelapor.
            </p>
          </div>

          {/* 3 Pillars Bento Card */}
          <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] leading-snug text-balance">
                Tiga Pilar Konsep STP2KI
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] max-w-[62ch] text-pretty">
                Prototipe ini mewujudkan dua tahap pertama secara langsung di web, sedangkan tahap penindakan hukum dijelaskan sebagai konteks kebijakan.
              </p>
            </div>

            <div className="space-y-3">
              {STP2KI_PILLARS.map((pillar) => (
                <div
                  key={pillar.stage}
                  className="surface-inset rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5"
                >
                  <div className="sm:w-44 shrink-0 space-y-1.5">
                    <p className="text-xs font-bold text-[#991B1B]">
                      {pillar.stage}
                    </p>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        pillar.active
                          ? "bg-[#ECFDF5] text-[#065F46]"
                          : "bg-white border border-[#18181B]/10 text-[#52525B]"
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

      {/* Band 3: 4-Step Citizen Flow with Tactile Bento Cards */}
      <section className="bg-white/60 border-y border-[#18181B]/10">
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
                className="group surface-card surface-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FDECEA] border border-[#991B1B]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-[#7F1D1D] shrink-0">
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.75}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={item.iconPath} />
                      </svg>
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-3xl font-bold text-[#18181B]/10 tabular-nums leading-none select-none"
                    >
                      {item.step}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[#18181B] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md w-fit"
                >
                  <span className="underline decoration-[#991B1B]/40 underline-offset-4">
                    {item.linkLabel}
                  </span>
                  <svg
                    className="w-4 h-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1"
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
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 4: Privacy & Protection Commitments */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="surface-card border-l-4 border-l-[#991B1B] rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] leading-snug text-balance">
                Prinsip Privasi &amp; Perlindungan Pelapor
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] text-pretty">
                Setiap halaman dan alur data di prototipe ini membatasi eksposur identitas sejak laporan dikirim.
              </p>
            </div>
            <Link
              href="/bantuan"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FDECEA] hover:bg-[#991B1B] text-[#7F1D1D] hover:text-white border border-[#991B1B]/15 text-sm font-bold active:translate-y-px transition-[background-color,color,transform] duration-150 ease-out shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              Lihat Jalur Bantuan
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {PRIVACY_GUARANTEES.map((item) => (
              <div key={item.title} className="surface-inset rounded-xl p-4 sm:p-5 space-y-1.5">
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

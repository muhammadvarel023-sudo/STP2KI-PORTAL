export interface HelpInstitution {
  id: string;
  name: string;
  role: string;
  scope: string;
  hotline: string;
  website: string;
  contactNote: string;
}

export interface SelfProtectionStep {
  step: string;
  title: string;
  description: string;
}

/**
 * Konfigurasi statis jalur bantuan & perlindungan pelapor (PRD F4).
 * Disimpan statis agar tetap dapat diakses meskipun database bermasalah.
 *
 * CATATAN WAJIB (AGENTS.md §5):
 * Dilarang mengarang nomor hotline, alamat, atau kontak lembaga.
 * Seluruh kontak yang belum diverifikasi oleh tim wajib bertanda `TODO_VERIFY`.
 */
export const QUICK_EXIT_URL = "https://id.wikipedia.org/wiki/Halaman_Utama";

export const SELF_PROTECTION_STEPS: readonly SelfProtectionStep[] = [
  {
    step: "1",
    title: "Simpan bukti secara aman",
    description:
      "Simpan salinan dokumen, tangkapan layar, atau catatan kronologi ancaman di perangkat pribadi atau penyimpanan yang tidak diakses pihak lain.",
  },
  {
    step: "2",
    title: "Jangan menghadapi pihak yang mengancam sendirian",
    description:
      "Hindari konfrontasi langsung atau pertemuan tanpa pendampingan jika ada indikasi intimidasi terkait laporan.",
  },
  {
    step: "3",
    title: "Hubungi orang atau pendamping tepercaya",
    description:
      "Ceritakan kondisi Anda kepada keluarga, rekan tepercaya, atau pendamping hukum/organisasi masyarakat sipil bila membutuhkan dukungan.",
  },
  {
    step: "4",
    title: "Hubungi polisi atau layanan darurat bila ancaman bersifat langsung",
    description:
      "Jika terjadi ancaman fisik langsung terhadap keselamatan diri atau keluarga, segera cari tempat aman dan hubungi kepolisian setempat.",
  },
] as const;

export const HELP_INSTITUTIONS: readonly HelpInstitution[] = [
  {
    id: "lpsk",
    name: "Lembaga Perlindungan Saksi dan Korban (LPSK)",
    role: "Perlindungan fisik, hukum, dan pemulihan bagi saksi atau pelapor",
    scope:
      "Ditujukan bagi pelapor atau saksi yang menghadapi ancaman/intimidasi akibat pengungkapan dugaan tindak pidana.",
    hotline: "TODO_VERIFY",
    website: "TODO_VERIFY",
    contactNote:
      "TODO_VERIFY — Tim wajib memverifikasi nomor call center dan alamat resmi LPSK sebelum dipublikasikan.",
  },
  {
    id: "ombudsman_ri",
    name: "Ombudsman Republik Indonesia",
    role: "Pengawasan penyelenggaraan pelayanan publik & maladministrasi",
    scope:
      "Menangani laporan dugaan ketidaksesuaian prosedur, penundaan berlarut, atau penyimpangan layanan publik.",
    hotline: "TODO_VERIFY",
    website: "TODO_VERIFY",
    contactNote:
      "TODO_VERIFY — Tim wajib memverifikasi nomor pengaduan dan kanal resmi Ombudsman RI.",
  },
  {
    id: "kpk",
    name: "Komisi Pemberantasan Korupsi (KPK)",
    role: "Penanganan pengaduan dugaan tindak pidana korupsi",
    scope:
      "Menerima laporan dugaan korupsi yang melibatkan penyelenggara negara atau kerugian keuangan negara.",
    hotline: "TODO_VERIFY",
    website: "TODO_VERIFY",
    contactNote:
      "TODO_VERIFY — Tim wajib memverifikasi saluran pengaduan masyarakat resmi KPK (KWS / call center).",
  },
] as const;

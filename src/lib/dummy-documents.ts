import type { DocumentCategory } from "./schema";

export interface DummyDocumentSeed {
  title: string;
  agency: string;
  year: number;
  category: DocumentCategory;
  amount_idr: number;
  description: string;
  file_url: string;
}

export const DUMMY_DOCUMENTS: DummyDocumentSeed[] = [
  {
    title: "Pengadaan Perangkat Komputer Laboratorium Sekolah",
    agency: "Dinas Pendidikan Kota Harapan",
    year: 2024,
    category: "barang",
    amount_idr: 1_450_000_000,
    description:
      "Dokumen ringkasan pengadaan 95 unit komputer desktop beserta perangkat jaringan untuk laboratorium sekolah menengah pertama fiktif di wilayah Kota Harapan tahun anggaran 2024.",
    file_url: "/dokumen/pengadaan-komputer-laboratorium-2024.pdf",
  },
  {
    title: "Pembangunan Jalan Penghubung Kecamatan Timur",
    agency: "Dinas Pekerjaan Umum Kabupaten Nusantara",
    year: 2024,
    category: "konstruksi",
    amount_idr: 8_750_000_000,
    description:
      "Ringkasan paket pekerjaan peningkatan struktur perkerasan beton sepanjang 4,2 kilometer untuk jalur distribusi hasil pertanian Kecamatan Timur.",
    file_url: "/dokumen/pembangunan-jalan-kecamatan-timur-2024.pdf",
  },
  {
    title: "Pengadaan Alat Kesehatan Ruang Rawat Inap",
    agency: "RSUD Harapan Bangsa",
    year: 2025,
    category: "barang",
    amount_idr: 3_200_000_000,
    description:
      "Daftar pengadaan tempat tidur pasien elektrik, monitor tanda vital, dan pompa infus untuk perluasan bangsal perawatan umum.",
    file_url: "/dokumen/pengadaan-alat-kesehatan-2025.pdf",
  },
  {
    title: "Jasa Konsultansi Perencanaan Drainase Perkotaan",
    agency: "Dinas Pekerjaan Umum Kabupaten Nusantara",
    year: 2023,
    category: "jasa",
    amount_idr: 680_000_000,
    description:
      "Laporan perencanaan teknis penyusunan peta saluran drainase primer dan kajian kapasitas tampungan air hujan kawasan perkotaan.",
    file_url: "/dokumen/konsultansi-drainase-perkotaan-2023.pdf",
  },
  {
    title: "Renovasi Gedung Puskesmas Rawat Jalan",
    agency: "Dinas Kesehatan Kota Lembah Hijau",
    year: 2024,
    category: "konstruksi",
    amount_idr: 2_150_000_000,
    description:
      "Pekerjaan rehabilitasi atap, ruang tunggu pasien, dan instalasi ventilasi layanan kesehatan tingkat pertama.",
    file_url: "/dokumen/renovasi-gedung-puskesmas-2024.pdf",
  },
  {
    title: "Jasa Pemeliharaan Sistem Informasi Keuangan Daerah",
    agency: "Badan Pengelola Keuangan Kota Harapan",
    year: 2025,
    category: "jasa",
    amount_idr: 940_000_000,
    description:
      "Kontrak tahunan pemeliharaan perangkat lunak pelaporan anggaran, pencadangan data, dan pembaruan keamanan aplikasi internal.",
    file_url: "/dokumen/pemeliharaan-sistem-keuangan-2025.pdf",
  },
  {
    title: "Pengadaan Seragam dan Perlengkapan Sekolah Dasar",
    agency: "Dinas Pendidikan Kota Harapan",
    year: 2023,
    category: "barang",
    amount_idr: 1_120_000_000,
    description:
      "Distribusi paket perlengkapan belajar dan seragam sekolah bagi siswa keluarga kurang mampu di 18 sekolah dasar fiktif.",
    file_url: "/dokumen/pengadaan-seragam-sekolah-2023.pdf",
  },
  {
    title: "Pembangunan Jembatan Penyeberangan Sungai Melati",
    agency: "Dinas Pekerjaan Umum Kabupaten Nusantara",
    year: 2025,
    category: "konstruksi",
    amount_idr: 6_400_000_000,
    description:
      "Pembangunan jembatan rangka baja bentang 38 meter untuk menghubungkan dua kelurahan yang terpisah aliran sungai.",
    file_url: "/dokumen/pembangunan-jembatan-melati-2025.pdf",
  },
  {
    title: "Jasa Audit Kepatuhan Layanan Transportasi Publik",
    agency: "Dinas Perhubungan Provinsi Tirta",
    year: 2024,
    category: "jasa",
    amount_idr: 520_000_000,
    description:
      "Penilaian independen standar keselamatan armada bus kota, jadwal operasional, dan ketepatan subsidi tarif penumpang.",
    file_url: "/dokumen/audit-layanan-transportasi-2024.pdf",
  },
  {
    title: "Pengadaan Komputer Layanan Administrasi Terpadu",
    agency: "Dinas Kependudukan Kota Lembah Hijau",
    year: 2024,
    category: "barang",
    amount_idr: 890_000_000,
    description:
      "Pengadaan 45 unit komputer kerja, pemindai dokumen, dan printer kartu untuk loket pelayanan administrasi kependudukan.",
    file_url: "/dokumen/pengadaan-komputer-administrasi-2024.pdf",
  },
];

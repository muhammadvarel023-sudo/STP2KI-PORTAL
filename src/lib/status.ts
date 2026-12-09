import type {
  IssueType,
  ProtectionLevel,
  ReportStatus,
  TargetInstitution,
} from "./schema";

export const STATUS_ORDER: readonly ReportStatus[] = [
  "diterima",
  "verifikasi_awal",
  "diteruskan",
  "hasil_penanganan",
] as const;

export const STATUS_LABELS: Record<ReportStatus, string> = {
  diterima: "Laporan diterima",
  verifikasi_awal: "Dalam verifikasi awal",
  diteruskan: "Diteruskan ke lembaga berwenang",
  hasil_penanganan: "Hasil penanganan",
};

export const STATUS_DESCRIPTIONS: Record<ReportStatus, string> = {
  diterima:
    "Laporan dan rujukan dokumen telah tercatat aman dalam sistem dengan kode lacak privat.",
  verifikasi_awal:
    "Verifikator memeriksa kelengkapan uraian dugaan dan kesesuaian dokumen pendukung.",
  diteruskan:
    "Status laporan diteruskan ke lembaga berwenang sesuai kategori dugaan (simulasi prototipe).",
  hasil_penanganan:
    "Tahap akhir penanganan laporan telah dicatat beserta catatan publik ringkas.",
};

export const ISSUE_TYPE_LABELS: Record<IssueType, string> = {
  administrasi: "Ketidaksesuaian administrasi / layanan publik",
  pidana: "Dugaan tindak pidana korupsi",
  tidak_yakin: "Tidak yakin",
};

export const INSTITUTION_LABELS: Record<TargetInstitution, string> = {
  ombudsman_ri: "Ombudsman RI",
  kpk: "Komisi Pemberantasan Korupsi (KPK)",
  kejaksaan: "Kejaksaan RI",
  polri: "Kepolisian Negara RI (Polri)",
};

export const PROTECTION_LEVEL_LABELS: Record<ProtectionLevel, string> = {
  none: "Standar",
  khawatir: "Khawatir Pembalasan",
  ancaman: "Mengalami Ancaman",
};

export const PROTECTION_PRIORITY: Record<ProtectionLevel, number> = {
  ancaman: 3,
  khawatir: 2,
  none: 1,
};

/**
 * Mengembalikan status berikutnya (hanya maju satu tahap).
 * Jika sudah pada `hasil_penanganan`, mengembalikan null.
 */
export function getNextStatus(current: ReportStatus): ReportStatus | null {
  const index = STATUS_ORDER.indexOf(current);
  if (index < 0 || index >= STATUS_ORDER.length - 1) {
    return null;
  }
  return STATUS_ORDER[index + 1];
}

/**
 * Memvalidasi transisi status: hanya boleh maju tepat satu langkah.
 */
export function canTransitionStatus(
  from: ReportStatus,
  to: ReportStatus,
): boolean {
  const fromIdx = STATUS_ORDER.indexOf(from);
  const toIdx = STATUS_ORDER.indexOf(to);
  return fromIdx >= 0 && toIdx === fromIdx + 1;
}

/**
 * Saran lembaga tujuan berdasarkan jenis dugaan (PRD bagian 8).
 * Keputusan akhir tetap dipilih oleh admin saat memajukan ke `diteruskan`.
 */
export function getSuggestedInstitutions(
  issueType: IssueType,
): TargetInstitution[] {
  switch (issueType) {
    case "administrasi":
      return ["ombudsman_ri"];
    case "pidana":
      return ["kpk", "kejaksaan", "polri"];
    case "tidak_yakin":
      return ["ombudsman_ri", "kpk", "kejaksaan", "polri"];
  }
}

export function getRoutingHintText(issueType: IssueType): string {
  switch (issueType) {
    case "administrasi":
      return "Saran rute: Ombudsman RI (ketidaksesuaian administrasi / layanan publik).";
    case "pidana":
      return "Saran rute: KPK, Kejaksaan, atau Polri (dugaan tindak pidana korupsi).";
    case "tidak_yakin":
      return "Kategori belum pasti: tentukan lembaga tujuan sesuai hasil verifikasi awal.";
  }
}

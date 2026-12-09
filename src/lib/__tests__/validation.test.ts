import { describe, expect, it } from "vitest";
import {
  adminAdvanceStatusSchema,
  createReportSchema,
  reportCodeSchema,
} from "@/lib/validation";

const VALID_UUID = "11111111-1111-4111-8111-111111111111";

describe("validation schemas", () => {
  it("menerima payload laporan yang valid", () => {
    const result = createReportSchema.safeParse({
      title: "Kejanggalan spesifikasi pengadaan komputer laboratorium",
      agencyReported: "Dinas Pendidikan Kota Harapan",
      issueType: "pidana",
      narrative:
        "Spesifikasi unit komputer pada dokumen ringkasan tidak sesuai dengan standar harga satuan yang tercantum pada bagian lampiran.",
      documentIds: [VALID_UUID],
      contact: "",
      feelsUnsafe: true,
      factConfirmed: true,
      honeypot: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.contact).toBeNull();
      expect(result.data.feelsUnsafe).toBe(true);
    }
  });

  it("menolak laporan tanpa dokumen, narasi <20 karakter, honeypot terisi, atau belum konfirmasi fakta", () => {
    const invalid = createReportSchema.safeParse({
      title: "Judul laporan valid",
      agencyReported: "Dinas Pendidikan Kota Harapan",
      issueType: "administrasi",
      narrative: "Terlalu singkat",
      documentIds: [],
      feelsUnsafe: false,
      factConfirmed: false,
      honeypot: "bot-filled",
    });

    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      const fields = invalid.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("narrative");
      expect(fields).toContain("documentIds");
      expect(fields).toContain("factConfirmed");
      expect(fields).toContain("honeypot");
    }
  });

  it("mewajibkan targetInstitution ketika status dimajukan ke diteruskan", () => {
    const missingInst = adminAdvanceStatusSchema.safeParse({
      reportId: VALID_UUID,
      nextStatus: "diteruskan",
      publicNote: "Diteruskan untuk penelaahan.",
      targetInstitution: "",
    });
    expect(missingInst.success).toBe(false);

    const validInst = adminAdvanceStatusSchema.safeParse({
      reportId: VALID_UUID,
      nextStatus: "diteruskan",
      publicNote: "Diteruskan untuk penelaahan.",
      targetInstitution: "ombudsman_ri",
    });
    expect(validInst.success).toBe(true);
  });

  it("menormalkan kode lacak yang valid dan menolak yang salah format", () => {
    const ok = reportCodeSchema.safeParse(" stp2ki-k8m4p2r9tx ");
    expect(ok.success).toBe(true);
    if (ok.success) {
      expect(ok.data).toBe("STP2KI-K8M4P2R9TX");
    }

    const bad = reportCodeSchema.safeParse("STP2KI-0O1IL");
    expect(bad.success).toBe(false);
  });
});

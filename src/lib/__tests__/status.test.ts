import { describe, expect, it } from "vitest";
import {
  canTransitionStatus,
  getNextStatus,
  getSuggestedInstitutions,
  PROTECTION_PRIORITY,
} from "@/lib/status";

describe("status transitions & routing", () => {
  it("hanya mengizinkan maju tepat satu tahap secara berurutan", () => {
    expect(getNextStatus("diterima")).toBe("verifikasi_awal");
    expect(getNextStatus("verifikasi_awal")).toBe("diteruskan");
    expect(getNextStatus("diteruskan")).toBe("hasil_penanganan");
    expect(getNextStatus("hasil_penanganan")).toBeNull();

    expect(canTransitionStatus("diterima", "verifikasi_awal")).toBe(true);
    expect(canTransitionStatus("verifikasi_awal", "diteruskan")).toBe(true);
    expect(canTransitionStatus("diteruskan", "hasil_penanganan")).toBe(true);

    // Tidak boleh melompat atau mundur
    expect(canTransitionStatus("diterima", "diteruskan")).toBe(false);
    expect(canTransitionStatus("diterima", "hasil_penanganan")).toBe(false);
    expect(canTransitionStatus("verifikasi_awal", "diterima")).toBe(false);
    expect(canTransitionStatus("hasil_penanganan", "diteruskan")).toBe(false);
  });

  it("memberikan saran rute lembaga sesuai jenis dugaan", () => {
    expect(getSuggestedInstitutions("administrasi")).toEqual(["ombudsman_ri"]);
    expect(getSuggestedInstitutions("pidana")).toEqual([
      "kpk",
      "kejaksaan",
      "polri",
    ]);
    expect(getSuggestedInstitutions("tidak_yakin")).toContain("ombudsman_ri");
  });

  it("mengurutkan prioritas perlindungan ancaman > khawatir > none", () => {
    expect(PROTECTION_PRIORITY.ancaman).toBeGreaterThan(
      PROTECTION_PRIORITY.khawatir,
    );
    expect(PROTECTION_PRIORITY.khawatir).toBeGreaterThan(
      PROTECTION_PRIORITY.none,
    );
  });
});

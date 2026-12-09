import { describe, expect, it } from "vitest";
import {
  generateReportCode,
  hashReportCode,
  isValidReportCodeFormat,
  normalizeReportCode,
  REPORT_CODE_LENGTH,
  REPORT_CODE_PREFIX,
} from "@/lib/report-code";

describe("report-code", () => {
  it("menghasilkan kode acak berformat STP2KI-XXXXXXXXXX tanpa karakter membingungkan", () => {
    const generated = new Set<string>();

    for (let i = 0; i < 50; i++) {
      const code = generateReportCode();
      expect(code.startsWith(REPORT_CODE_PREFIX)).toBe(true);
      expect(code.length).toBe(REPORT_CODE_PREFIX.length + REPORT_CODE_LENGTH);
      expect(isValidReportCodeFormat(code)).toBe(true);

      const suffix = code.slice(REPORT_CODE_PREFIX.length);
      expect(suffix).not.toMatch(/[0O1IL]/);
      generated.add(code);
    }

    expect(generated.size).toBe(50);
  });

  it("menormalkan spasi dan huruf kecil sebelum hashing SHA-256", () => {
    const sample = "stp2ki-k8m4p2r9tx";
    expect(normalizeReportCode(`  ${sample}  `)).toBe("STP2KI-K8M4P2R9TX");
    expect(hashReportCode(`  ${sample}  `)).toBe(
      hashReportCode("STP2KI-K8M4P2R9TX"),
    );
    expect(hashReportCode(sample)).toMatch(/^[a-f0-9]{64}$/);
  });

  it("menolak kode dengan karakter terlarang atau panjang salah", () => {
    expect(isValidReportCodeFormat("STP2KI-0000000000")).toBe(false);
    expect(isValidReportCodeFormat("STP2KI-O1ILABCDEF")).toBe(false);
    expect(isValidReportCodeFormat("STP2KI-ABC")).toBe(false);
    expect(isValidReportCodeFormat("WRONG-ABCDEFGHJK")).toBe(false);
  });
});

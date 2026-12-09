import { z } from "zod";
import { isValidReportCodeFormat, normalizeReportCode } from "./report-code";

export const documentCategorySchema = z.enum(["barang", "konstruksi", "jasa"]);
export const issueTypeSchema = z.enum(["administrasi", "pidana", "tidak_yakin"]);
export const reportStatusSchema = z.enum([
  "diterima",
  "verifikasi_awal",
  "diteruskan",
  "hasil_penanganan",
]);
export const targetInstitutionSchema = z.enum([
  "ombudsman_ri",
  "kpk",
  "kejaksaan",
  "polri",
]);

export const documentFilterSchema = z.object({
  q: z.string().trim().max(120).optional().default(""),
  year: z
    .union([z.coerce.number().int().min(2000).max(2100), z.literal("")])
    .optional()
    .transform((v) => (typeof v === "number" && !Number.isNaN(v) ? v : undefined)),
  agency: z.string().trim().max(120).optional().default(""),
  category: z
    .union([documentCategorySchema, z.literal("")])
    .optional()
    .transform((v) => (v ? v : undefined)),
});

export const createReportSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Judul laporan minimal 5 karakter.")
    .max(120, "Judul laporan maksimal 120 karakter."),
  agencyReported: z
    .string()
    .trim()
    .min(3, "Nama instansi wajib diisi.")
    .max(160, "Nama instansi maksimal 160 karakter."),
  issueType: issueTypeSchema,
  narrative: z
    .string()
    .trim()
    .min(20, "Kronologi atau alasan minimal 20 karakter.")
    .max(1000, "Kronologi atau alasan maksimal 1000 karakter."),
  documentIds: z
    .array(z.string().uuid("ID dokumen tidak valid."))
    .min(1, "Pilih minimal 1 dokumen pendukung.")
    .max(5, "Maksimal 5 dokumen pendukung."),
  contact: z
    .string()
    .trim()
    .max(100, "Kontak maksimal 100 karakter.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  feelsUnsafe: z.boolean().default(false),
  factConfirmed: z
    .boolean()
    .refine((v) => v === true, "Anda harus menyetujui pernyataan kebenaran fakta."),
  honeypot: z
    .string()
    .max(0, "Permintaan tidak valid.")
    .optional()
    .default(""),
});

export const reportCodeSchema = z
  .string()
  .transform((val) => normalizeReportCode(val))
  .refine(
    (val) => isValidReportCodeFormat(val),
    "Laporan tidak ditemukan. Periksa kembali kode lacak Anda.",
  );

export const threatEscalationSchema = z.object({
  code: reportCodeSchema,
  confirmed: z
    .boolean()
    .refine((v) => v === true, "Konfirmasi diperlukan sebelum mengaktifkan status ancaman."),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password wajib diisi.").max(200),
});

export const adminAdvanceStatusSchema = z
  .object({
    reportId: z.string().uuid("ID laporan tidak valid."),
    nextStatus: reportStatusSchema,
    publicNote: z
      .string()
      .trim()
      .max(300, "Catatan publik maksimal 300 karakter.")
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    targetInstitution: z
      .union([targetInstitutionSchema, z.literal(""), z.null()])
      .optional()
      .transform((v) => (v ? v : null)),
  })
  .superRefine((data, ctx) => {
    if (data.nextStatus === "diteruskan" && !data.targetInstitution) {
      ctx.addIssue({
        code: "custom",
        path: ["targetInstitution"],
        message: "Pilih lembaga tujuan saat meneruskan laporan.",
      });
    }
  });

export type CreateReportInput = z.infer<typeof createReportSchema>;
export type AdminAdvanceStatusInput = z.infer<typeof adminAdvanceStatusSchema>;

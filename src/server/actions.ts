"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSessionCookie,
  isAdminAuthenticated,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/admin-session";
import { isDatabaseConfigured } from "@/lib/db";
import type { ProtectionLevel } from "@/lib/schema";
import {
  adminAdvanceStatusSchema,
  adminLoginSchema,
  createReportSchema,
  threatEscalationSchema,
} from "@/lib/validation";
import {
  advanceAdminReportStatus,
  createReport,
  escalateReportThreatByCode,
} from "./reports";

export interface SubmitReportActionResult {
  ok: boolean;
  errorMessage?: string;
  fieldErrors?: Record<string, string>;
  data?: {
    code: string;
    createdAt: string;
    protectionLevel: ProtectionLevel;
  };
}

export async function submitReportAction(
  rawInput: unknown,
): Promise<SubmitReportActionResult> {
  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      errorMessage:
        "Database belum terhubung sehingga laporan belum dapat disimpan. Hubungi pengelola prototipe.",
    };
  }

  const parsed = createReportSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      errorMessage: "Periksa kembali isian formulir yang masih perlu diperbaiki.",
      fieldErrors,
    };
  }

  try {
    const created = await createReport(parsed.data);
    return {
      ok: true,
      data: {
        code: created.code,
        createdAt: created.createdAt.toISOString(),
        protectionLevel: created.protectionLevel,
      },
    };
  } catch (error) {
    return {
      ok: false,
      errorMessage:
        error instanceof Error &&
        error.message.includes("dokumen pendukung tidak ditemukan")
          ? error.message
          : "Gagal mengirim laporan. Silakan coba kembali beberapa saat lagi.",
    };
  }
}

export interface ThreatActionResult {
  ok: boolean;
  errorMessage?: string;
}

export async function reportThreatAction(rawInput: {
  code: string;
  confirmed: boolean;
}): Promise<ThreatActionResult> {
  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      errorMessage:
        "Database belum terhubung. Gunakan panduan dan kontak bantuan di halaman ini.",
    };
  }

  const parsed = threatEscalationSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      errorMessage:
        parsed.error.issues[0]?.message ??
        "Permintaan peningkatan perlindungan tidak valid.",
    };
  }

  try {
    const updated = await escalateReportThreatByCode(parsed.data.code);
    if (!updated) {
      return {
        ok: false,
        errorMessage: "Laporan tidak ditemukan.",
      };
    }

    revalidatePath(`/status/${parsed.data.code}`);
    revalidatePath("/admin");
    return { ok: true };
  } catch {
    return {
      ok: false,
      errorMessage: "Gagal memperbarui level perlindungan. Coba lagi nanti.",
    };
  }
}

export interface AdminLoginState {
  errorMessage: string | null;
}

export async function loginAdminAction(
  _prevState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const password = String(formData.get("password") ?? "");
  const parsed = adminLoginSchema.safeParse({ password });
  if (!parsed.success) {
    return {
      errorMessage: parsed.error.issues[0]?.message ?? "Password wajib diisi.",
    };
  }

  const check = verifyAdminPassword(parsed.data.password);
  if (!check.ok) {
    if (check.reason === "not_configured") {
      return {
        errorMessage:
          "ADMIN_PASSWORD belum dikonfigurasi pada environment server.",
      };
    }
    return { errorMessage: "Password tidak sesuai." };
  }

  try {
    await setAdminSessionCookie();
  } catch {
    return {
      errorMessage:
        "SESSION_SECRET belum siap atau kurang dari 32 karakter di environment server.",
    };
  }

  redirect("/admin");
}

export async function logoutAdminAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}

export interface AdminAdvanceState {
  ok: boolean;
  message: string | null;
}

export async function advanceAdminStatusAction(
  _prevState: AdminAdvanceState,
  formData: FormData,
): Promise<AdminAdvanceState> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return {
      ok: false,
      message: "Sesi admin tidak valid atau telah berakhir. Silakan masuk ulang.",
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      message: "Database belum terhubung.",
    };
  }

  const parsed = adminAdvanceStatusSchema.safeParse({
    reportId: formData.get("reportId"),
    nextStatus: formData.get("nextStatus"),
    publicNote: formData.get("publicNote") ?? "",
    targetInstitution: formData.get("targetInstitution") ?? "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Isian pembaruan status tidak valid.",
    };
  }

  try {
    await advanceAdminReportStatus(parsed.data);
    revalidatePath(`/admin/laporan/${parsed.data.reportId}`);
    revalidatePath("/admin");
    return {
      ok: true,
      message: "Status laporan berhasil diperbarui.",
    };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Gagal memperbarui status laporan.",
    };
  }
}

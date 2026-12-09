"use client";

import { useActionState, useState } from "react";
import type { IssueType, ReportStatus, TargetInstitution } from "@/lib/schema";
import {
  getRoutingHintText,
  getSuggestedInstitutions,
  INSTITUTION_LABELS,
  STATUS_LABELS,
} from "@/lib/status";
import {
  advanceAdminStatusAction,
  type AdminAdvanceState,
} from "@/server/actions";

interface AdminAdvanceFormProps {
  reportId: string;
  currentStatus: ReportStatus;
  nextStatus: ReportStatus | null;
  issueType: IssueType;
}

const INITIAL_STATE: AdminAdvanceState = { ok: false, message: null };

export function AdminAdvanceForm({
  reportId,
  currentStatus,
  nextStatus,
  issueType,
}: AdminAdvanceFormProps) {
  const [state, formAction, pending] = useActionState(
    advanceAdminStatusAction,
    INITIAL_STATE,
  );
  const suggested = getSuggestedInstitutions(issueType);
  const [selectedInstitution, setSelectedInstitution] = useState<
    TargetInstitution | ""
  >(suggested[0] ?? "");
  const [publicNote, setPublicNote] = useState("");

  if (!nextStatus) {
    return (
      <div className="rounded-xl bg-[#ECFDF5] border border-[#065F46]/25 p-4 text-sm font-bold text-[#065F46]">
        Laporan sudah mencapai tahap final ({STATUS_LABELS[currentStatus]}). Tidak ada tahap lanjutan.
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="reportId" value={reportId} />
      <input type="hidden" name="nextStatus" value={nextStatus} />

      {state.message && (
        <div
          role={state.ok ? "status" : "alert"}
          className={`rounded-xl px-4 py-3 text-sm font-bold border ${
            state.ok
              ? "bg-[#ECFDF5] border-[#065F46]/30 text-[#065F46]"
              : "bg-[#FDECEA] border-[#991B1B] text-[#7F1D1D]"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="rounded-xl bg-[#F8F7F6] border border-[#E4E4E7] p-4 space-y-1">
        <p className="text-xs font-bold text-[#52525B]">
          Tahap Berikutnya (Maju 1 Langkah)
        </p>
        <p className="text-base font-bold text-[#991B1B]">
          {STATUS_LABELS[currentStatus]} &rarr; {STATUS_LABELS[nextStatus]}
        </p>
      </div>

      {nextStatus === "diteruskan" && (
        <div className="space-y-2">
          <label
            htmlFor="target-institution"
            className="block text-sm font-bold text-[#18181B]"
          >
            Pilih Lembaga Tujuan (Simulasi){" "}
            <span className="text-[#991B1B]">*</span>
          </label>
          <p className="text-xs text-[#52525B]">
            {getRoutingHintText(issueType)} Penerusan ini hanya simulasi status di prototipe dan tidak mengirim data ke lembaga mana pun.
          </p>
          <select
            id="target-institution"
            name="targetInstitution"
            required
            value={selectedInstitution}
            onChange={(e) =>
              setSelectedInstitution(e.target.value as TargetInstitution)
            }
            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
          >
            <option value="">-- Pilih lembaga tujuan --</option>
            {(Object.keys(INSTITUTION_LABELS) as TargetInstitution[]).map(
              (inst) => (
                <option key={inst} value={inst}>
                  {INSTITUTION_LABELS[inst]}
                  {suggested.includes(inst) ? " (Disarankan)" : ""}
                </option>
              ),
            )}
          </select>
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor="public-note"
          className="block text-sm font-bold text-[#18181B]"
        >
          Catatan Publik Singkat (opsional, tampil di linimasa pelapor)
        </label>
        <p className="text-xs text-[#52525B]">
          Pastikan catatan tidak mengandung nama pribadi, kontak, atau rincian sensitif pelapor.
        </p>
        <textarea
          id="public-note"
          name="publicNote"
          rows={3}
          maxLength={300}
          value={publicNote}
          onChange={(e) => setPublicNote(e.target.value)}
          placeholder="Contoh: Dokumen rujukan telah diperiksa pada verifikasi awal."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
        />
        <p className="text-xs text-[#52525B] text-right tabular-nums">
          {publicNote.length}/300
        </p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-60 text-white text-sm font-bold active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
      >
        {pending
          ? "Menyimpan..."
          : `Majukan ke "${STATUS_LABELS[nextStatus]}"`}
      </button>
    </form>
  );
}

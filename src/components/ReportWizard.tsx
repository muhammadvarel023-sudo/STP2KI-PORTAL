"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  CATEGORY_BADGE_STYLES,
  CATEGORY_LABELS,
  formatDateTimeIndonesia,
  formatRupiah,
} from "@/lib/format";
import type { DocumentCategory, IssueType, ProtectionLevel } from "@/lib/schema";
import { ISSUE_TYPE_LABELS } from "@/lib/status";
import { submitReportAction } from "@/server/actions";
import { HelpResourcesPanel } from "./HelpResourcesPanel";

export interface SelectableDocument {
  id: string;
  title: string;
  agency: string;
  year: number;
  category: DocumentCategory;
  amount_idr: number;
}

interface ReportWizardProps {
  initialSelectedDocuments: SelectableDocument[];
  initialCatalog: SelectableDocument[];
  dbConfigured: boolean;
}

const STEP_TITLES = [
  "1. Isi Laporan",
  "2. Dokumen Pendukung",
  "3. Tinjau & Kirim",
] as const;

export function ReportWizard({
  initialSelectedDocuments,
  initialCatalog,
  dbConfigured,
}: ReportWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 state (in-memory only, never localStorage)
  const [title, setTitle] = useState("");
  const [agencyReported, setAgencyReported] = useState(
    initialSelectedDocuments[0]?.agency ?? "",
  );
  const [issueType, setIssueType] = useState<IssueType | "">("");
  const [narrative, setNarrative] = useState("");

  // Step 2 state
  const [selectedDocs, setSelectedDocs] = useState<SelectableDocument[]>(
    initialSelectedDocuments,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] =
    useState<SelectableDocument[]>(initialCatalog);
  const [searching, setSearching] = useState(false);
  const [replacingDocId, setReplacingDocId] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(
    initialSelectedDocuments.length === 0,
  );

  // Step 3 state
  const [contact, setContact] = useState("");
  const [feelsUnsafe, setFeelsUnsafe] = useState(false);
  const [factConfirmed, setFactConfirmed] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  // Submission & validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    code: string;
    createdAt: string;
    protectionLevel: ProtectionLevel;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  function focusErrorSummary() {
    requestAnimationFrame(() => {
      errorSummaryRef.current?.focus();
    });
  }

  function validateStep1(): boolean {
    const nextErrors: Record<string, string> = {};
    const trimmedTitle = title.trim();
    const trimmedAgency = agencyReported.trim();
    const trimmedNarrative = narrative.trim();

    if (trimmedTitle.length < 5) {
      nextErrors.title = "Judul laporan minimal 5 karakter.";
    } else if (trimmedTitle.length > 120) {
      nextErrors.title = "Judul laporan maksimal 120 karakter.";
    }

    if (trimmedAgency.length < 3) {
      nextErrors.agencyReported = "Nama instansi yang dilaporkan wajib diisi.";
    }

    if (!issueType) {
      nextErrors.issueType = "Pilih jenis dugaan kejanggalan.";
    }

    if (trimmedNarrative.length < 20) {
      nextErrors.narrative = "Kronologi atau alasan minimal 20 karakter.";
    } else if (trimmedNarrative.length > 1000) {
      nextErrors.narrative = "Kronologi atau alasan maksimal 1000 karakter.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusErrorSummary();
      return false;
    }
    return true;
  }

  function validateStep2(): boolean {
    const nextErrors: Record<string, string> = {};
    if (selectedDocs.length < 1) {
      nextErrors.documentIds = "Pilih minimal 1 dokumen pendukung.";
    } else if (selectedDocs.length > 5) {
      nextErrors.documentIds = "Maksimal 5 dokumen pendukung.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusErrorSummary();
      return false;
    }
    return true;
  }

  async function handleDocumentSearch(e?: React.FormEvent) {
    e?.preventDefault();
    setSearching(true);
    try {
      const res = await fetch(
        `/api/documents/search?q=${encodeURIComponent(searchQuery)}`,
      );
      if (res.ok) {
        const json = (await res.json()) as { items?: SelectableDocument[] };
        setSearchResults(json.items ?? []);
      }
    } finally {
      setSearching(false);
    }
  }

  function handlePickDocument(doc: SelectableDocument) {
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.documentIds;
      return copy;
    });

    if (replacingDocId) {
      setSelectedDocs((prev) => {
        const alreadyExists = prev.some(
          (item) => item.id === doc.id && item.id !== replacingDocId,
        );
        if (alreadyExists) {
          return prev.filter((item) => item.id !== replacingDocId);
        }
        return prev.map((item) => (item.id === replacingDocId ? doc : item));
      });
      setReplacingDocId(null);
      setShowPicker(false);
      return;
    }

    setSelectedDocs((prev) => {
      if (prev.some((item) => item.id === doc.id)) {
        return prev;
      }
      if (prev.length >= 5) {
        return prev;
      }
      return [...prev, doc];
    });

    if (!agencyReported.trim()) {
      setAgencyReported(doc.agency);
    }
    setShowPicker(false);
  }

  function handleRemoveDocument(id: string) {
    setSelectedDocs((prev) => prev.filter((item) => item.id !== id));
  }

  function openReplaceDocument(id: string) {
    setReplacingDocId(id);
    setShowPicker(true);
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }

  function openAddDocument() {
    setReplacingDocId(null);
    setShowPicker(true);
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }

  function handleNextFromStep1() {
    if (validateStep1()) {
      setStep(2);
    }
  }

  function handleNextFromStep2() {
    if (validateStep2()) {
      setStep(3);
    }
  }

  async function handleFinalSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (contact.trim().length > 100) {
      nextErrors.contact = "Kontak maksimal 100 karakter.";
    }
    if (!factConfirmed) {
      nextErrors.factConfirmed =
        "Centang pernyataan kebenaran fakta sebelum mengirim laporan.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusErrorSummary();
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await submitReportAction({
        title,
        agencyReported,
        issueType,
        narrative,
        documentIds: selectedDocs.map((d) => d.id),
        contact,
        feelsUnsafe,
        factConfirmed,
        honeypot,
      });

      if (!response.ok || !response.data) {
        setSubmitError(
          response.errorMessage ?? "Gagal mengirim laporan. Coba lagi nanti.",
        );
        if (response.fieldErrors) {
          setErrors(response.fieldErrors);
        }
        focusErrorSummary();
        return;
      }

      setSubmittedResult(response.data);
    } catch {
      setSubmitError("Terjadi gangguan jaringan saat mengirim laporan.");
      focusErrorSummary();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode() {
    if (!submittedResult?.code) return;
    try {
      await navigator.clipboard.writeText(submittedResult.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  }

  // Success Screen
  if (submittedResult) {
    return (
      <div className="space-y-8">
        <section
          aria-live="polite"
          className="surface-card rounded-2xl p-6 sm:p-10 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] text-[#065F46] px-3.5 py-1.5 text-sm font-bold">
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
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Laporan Berhasil Dikirim</span>
          </div>

          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
              Simpan Kode Lacak Anda Sekarang
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] tabular-nums">
              Tanggal kirim: {formatDateTimeIndonesia(submittedResult.createdAt)}
            </p>
          </div>

          <div className="surface-inset rounded-2xl border-2 border-[#991B1B]/60 p-5 sm:p-6 space-y-4">
            <p className="text-xs font-bold text-[#52525B]">Kode Lacak Privat</p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-[#991B1B] select-all break-all">
                {submittedResult.code}
              </p>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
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
                  {copiedCode ? (
                    <polyline points="20 6 9 17 4 12" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </>
                  )}
                </svg>
                <span>{copiedCode ? "Tersalin" : "Salin Kode"}</span>
              </button>
            </div>

            <div
              role="note"
              className="rounded-lg bg-[#FDECEA] text-[#7F1D1D] px-4 py-3 text-sm font-bold"
            >
              Simpan kode ini. Kode tidak bisa dipulihkan karena sistem hanya menyimpan hash satu arah untuk melindungi privasi Anda.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/status/${submittedResult.code}`}
              className="btn-tactile-primary inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              Lihat Status Laporan
            </Link>
            <Link
              href="/transparansi"
              className="btn-tactile-secondary inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              Kembali ke Transparansi
            </Link>
          </div>
        </section>

        {submittedResult.protectionLevel === "khawatir" && (
          <HelpResourcesPanel
            heading="Anda Menandai Rasa Khawatir atas Pembalasan"
            intro="Berikut langkah perlindungan diri dan daftar lembaga yang relevan untuk menjaga keselamatan Anda."
          />
        )}
      </div>
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="space-y-6">
      {/* Stepper Header + Progress Indicator */}
      <nav aria-label="Tahapan formulir pengaduan" className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-[#52525B] tabular-nums">
          <span>Langkah {step} dari 3</span>
          <span>{Math.round((step / 3) * 100)}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={3}
          aria-label="Progres pengisian laporan"
          className="h-2 w-full rounded-full bg-[#E4E4E7] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#991B1B] transition-[width] duration-300 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {STEP_TITLES.map((label, index) => {
            const stepNum = (index + 1) as 1 | 2 | 3;
            const active = step === stepNum;
            const completed = step > stepNum;
            return (
              <li
                key={label}
                aria-current={active ? "step" : undefined}
                className={`rounded-xl border px-4 py-3 text-sm font-bold flex items-center gap-2.5 transition-[background-color,border-color,color] duration-200 ease-out ${
                  active
                    ? "bg-[#FDECEA] border-[#991B1B] text-[#7F1D1D]"
                    : completed
                      ? "bg-white border-[#991B1B]/40 text-[#991B1B]"
                      : "bg-white border-[#E4E4E7] text-[#52525B]"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs tabular-nums shrink-0 transition-colors duration-200 ${
                    active || completed
                      ? "bg-[#991B1B] text-white"
                      : "bg-[#F4F4F5] text-[#52525B]"
                  }`}
                >
                  {completed ? "✓" : stepNum}
                </span>
                <span>{label.replace(/^\d+\.\s*/, "")}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Error Summary */}
      {(submitError || errorEntries.length > 0) && (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          className="bg-[#FDECEA] border border-[#991B1B] rounded-2xl p-4 sm:p-5 text-[#7F1D1D] space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
        >
          <p className="text-sm font-bold">
            {submitError ?? "Terdapat isian yang perlu diperbaiki:"}
          </p>
          {errorEntries.length > 0 && (
            <ul className="list-disc pl-5 text-sm space-y-1">
              {errorEntries.map(([key, msg]) => (
                <li key={key}>{msg}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Step 1: Isi Laporan */}
      {step === 1 && (
        <section
          key="step-1"
          className="animate-step-enter surface-card rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#18181B]">
              Langkah 1: Isi Laporan
            </h2>
            <p className="text-sm text-[#52525B]">
              Tulis fakta yang kamu ketahui. Hindari menyebut nama pribadi.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="report-title"
                className="block text-sm font-bold text-[#18181B]"
              >
                Judul laporan <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="report-title"
                type="text"
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Ketidaksesuaian spesifikasi pengadaan komputer"
                aria-invalid={Boolean(errors.title)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
              />
              <div className="flex justify-between text-xs text-[#52525B]">
                <span className="text-[#B91C1C]">{errors.title ?? ""}</span>
                <span className="tabular-nums">{title.length}/120</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="report-agency"
                className="block text-sm font-bold text-[#18181B]"
              >
                Instansi yang dilaporkan <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="report-agency"
                type="text"
                maxLength={160}
                value={agencyReported}
                onChange={(e) => setAgencyReported(e.target.value)}
                placeholder="Contoh: Dinas Pendidikan Kota Harapan"
                aria-invalid={Boolean(errors.agencyReported)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
              />
              {errors.agencyReported && (
                <p className="text-xs text-[#B91C1C]">{errors.agencyReported}</p>
              )}
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-sm font-bold text-[#18181B]">
                Jenis dugaan <span className="text-[#991B1B]">*</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5">
                {(Object.keys(ISSUE_TYPE_LABELS) as IssueType[]).map((key) => (
                  <label
                    key={key}
                    className={`flex items-center gap-3 min-h-[44px] px-4 py-3 rounded-xl border cursor-pointer transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                      issueType === key
                        ? "bg-[#FDECEA]/75 border-[#991B1B] text-[#7F1D1D] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_-2px_rgba(153,27,27,0.18)]"
                        : "surface-inset text-[#18181B] hover:bg-white hover:border-[#991B1B]/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="issueType"
                      value={key}
                      checked={issueType === key}
                      onChange={() => setIssueType(key)}
                      className="w-4 h-4 accent-[#991B1B]"
                    />
                    <span className="text-sm font-bold">
                      {ISSUE_TYPE_LABELS[key]}
                    </span>
                  </label>
                ))}
              </div>
              {errors.issueType && (
                <p className="text-xs text-[#B91C1C]">{errors.issueType}</p>
              )}
            </fieldset>

            <div className="space-y-1.5">
              <label
                htmlFor="report-narrative"
                className="block text-sm font-bold text-[#18181B]"
              >
                Kronologi / alasan dugaan kejanggalan{" "}
                <span className="text-[#991B1B]">*</span>
              </label>
              <p className="text-xs text-[#52525B]">
                Tulis fakta yang kamu ketahui. Hindari menyebut nama pribadi.
              </p>
              <textarea
                id="report-narrative"
                rows={5}
                maxLength={1000}
                value={narrative}
                onChange={(e) => setNarrative(e.target.value)}
                placeholder="Jelaskan bagian anggaran, selisih harga, atau kejanggalan prosedur yang Anda amati (20–1000 karakter)..."
                aria-invalid={Boolean(errors.narrative)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] leading-relaxed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
              />
              <div className="flex justify-between text-xs text-[#52525B]">
                <span className="text-[#B91C1C]">{errors.narrative ?? ""}</span>
                <span className="tabular-nums font-bold">
                  {narrative.trim().length} / 1000 karakter (min. 20)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleNextFromStep1}
              className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              Lanjut ke Dokumen Pendukung
            </button>
          </div>
        </section>
      )}

      {/* Step 2: Dokumen Pendukung */}
      {step === 2 && (
        <section
          key="step-2"
          className="animate-step-enter surface-card rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#18181B]">
              Langkah 2: Dokumen Pendukung
            </h2>
            <p className="text-sm text-[#52525B]">
              Pilih minimal 1 dan maksimal 5 dokumen anggaran dari Portal Transparansi sebagai rujukan laporan Anda.
            </p>
          </div>

          {/* Selected Documents List */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#18181B] tabular-nums">
                Dokumen Terpilih ({selectedDocs.length}/5)
              </p>
              {selectedDocs.length > 0 && selectedDocs.length < 5 && (
                <button
                  type="button"
                  onClick={openAddDocument}
                  className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-xs font-bold text-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                >
                  + Tambah dokumen lain
                </button>
              )}
            </div>

            {selectedDocs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#71717A] bg-[#F8F7F6] p-5 text-sm text-[#52525B]">
                Belum ada dokumen yang dipilih. Gunakan pencarian di bawah untuk memilih dokumen rujukan.
              </div>
            ) : (
              <ul className="space-y-3">
                {selectedDocs.map((doc) => (
                  <li
                    key={doc.id}
                    className="surface-inset rounded-xl border border-[#991B1B]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${CATEGORY_BADGE_STYLES[doc.category]}`}
                        >
                          {CATEGORY_LABELS[doc.category]}
                        </span>
                        <span className="text-xs font-bold text-[#52525B] tabular-nums">
                          {doc.year} • {formatRupiah(doc.amount_idr)}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#18181B] break-words">
                        {doc.title}
                      </p>
                      <p className="text-xs text-[#52525B]">{doc.agency}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openReplaceDocument(doc.id)}
                        className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-xs font-bold text-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                      >
                        Ganti Dokumen
                      </button>
                      {selectedDocs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDocument(doc.id)}
                          aria-label={`Hapus ${doc.title}`}
                          className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#FDECEA] text-xs font-bold text-[#991B1B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Document Picker */}
          {(showPicker || selectedDocs.length === 0) && (
            <div className="surface-inset rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#18181B]">
                  {replacingDocId
                    ? "Pilih dokumen pengganti:"
                    : "Cari & pilih dokumen dari Portal Transparansi:"}
                </p>
                {selectedDocs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowPicker(false);
                      setReplacingDocId(null);
                    }}
                    className="text-xs font-bold text-[#52525B] hover:text-[#18181B] min-h-[36px] px-2 cursor-pointer"
                  >
                    Tutup pencarian
                  </button>
                )}
              </div>

              <form onSubmit={handleDocumentSearch} className="flex gap-2">
                <label htmlFor="doc-picker-search" className="sr-only">
                  Cari dokumen anggaran
                </label>
                <input
                  ref={searchInputRef}
                  id="doc-picker-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul, instansi, atau tahun..."
                  className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                />
                <button
                  type="submit"
                  disabled={searching}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-60 text-white text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
                >
                  {searching ? "Mencari..." : "Cari"}
                </button>
              </form>

              {!dbConfigured ? (
                <p className="text-sm text-[#7F1D1D]">
                  Daftar dokumen belum tersedia karena database belum terhubung (`DATABASE_URL`).
                </p>
              ) : searchResults.length === 0 ? (
                <p className="text-sm text-[#52525B]">
                  Tidak ada dokumen yang cocok dengan pencarian tersebut.
                </p>
              ) : (
                <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {searchResults.map((doc) => {
                    const alreadySelected = selectedDocs.some(
                      (s) => s.id === doc.id,
                    );
                    return (
                      <li
                        key={doc.id}
                        className="rounded-lg border border-[#E4E4E7] bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-sm font-bold text-[#18181B] break-words">
                            {doc.title}
                          </p>
                          <p className="text-xs text-[#52525B] tabular-nums">
                            {doc.agency} • {doc.year} • {CATEGORY_LABELS[doc.category]} •{" "}
                            {formatRupiah(doc.amount_idr)}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={alreadySelected && !replacingDocId}
                          onClick={() => handlePickDocument(doc)}
                          className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FDECEA] hover:bg-[#991B1B] text-[#7F1D1D] hover:text-white disabled:opacity-50 disabled:pointer-events-none text-xs font-bold shrink-0 cursor-pointer transition-colors duration-150"
                        >
                          {alreadySelected
                            ? "Sudah dipilih"
                            : replacingDocId
                              ? "Jadikan Pengganti"
                              : "Pilih Dokumen"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              Kembali ke Langkah 1
            </button>
            <button
              type="button"
              onClick={handleNextFromStep2}
              className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              Lanjut ke Tinjau &amp; Kirim
            </button>
          </div>
        </section>
      )}

      {/* Step 3: Tinjau & Kirim */}
      {step === 3 && (
        <form
          key="step-3"
          onSubmit={handleFinalSubmit}
          className="animate-step-enter surface-card rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#18181B]">
              Langkah 3: Tinjau &amp; Kirim
            </h2>
            <p className="text-sm text-[#52525B]">
              Periksa kembali ringkasan isian sebelum dikirim. Draf tidak disimpan di browser Anda.
            </p>
          </div>

          {/* Summary Card */}
          <div className="surface-inset rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#991B1B]">
                Ringkasan Laporan
              </h3>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-bold text-[#991B1B] underline underline-offset-4 min-h-[36px] px-2 cursor-pointer"
              >
                Ubah Isi Laporan
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-bold text-[#52525B]">Judul</dt>
                <dd className="font-bold text-[#18181B]">{title}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#52525B]">
                  Instansi yang dilaporkan
                </dt>
                <dd className="font-bold text-[#18181B]">{agencyReported}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#52525B]">
                  Jenis dugaan
                </dt>
                <dd className="font-bold text-[#18181B]">
                  {issueType ? ISSUE_TYPE_LABELS[issueType] : "-"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#52525B]">
                  Kronologi / alasan
                </dt>
                <dd className="text-[#18181B] whitespace-pre-wrap leading-relaxed">
                  {narrative}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#E4E4E7] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#52525B]">
                  Dokumen Pendukung ({selectedDocs.length})
                </p>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-bold text-[#991B1B] underline underline-offset-4 min-h-[36px] px-2 cursor-pointer"
                >
                  Ubah Dokumen
                </button>
              </div>
              <ul className="list-disc pl-5 text-sm text-[#18181B] space-y-1">
                {selectedDocs.map((doc) => (
                  <li key={doc.id}>
                    <span className="font-bold">{doc.title}</span> ({doc.agency},{" "}
                    {doc.year})
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Optional Contact */}
          <div className="space-y-1.5">
            <label
              htmlFor="report-contact"
              className="block text-sm font-bold text-[#18181B]"
            >
              Kontak (opsional)
            </label>
            <p className="text-xs text-[#52525B]">
              Hanya dipakai admin untuk tindak lanjut, tidak pernah ditampilkan publik. Boleh dikosongkan.
            </p>
            <input
              id="report-contact"
              type="text"
              maxLength={100}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Boleh dikosongkan"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-[#FAF8F6] focus:bg-white text-base sm:text-sm text-[#18181B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            />
          </div>

          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="report-website">Jangan isi kolom ini</label>
            <input
              id="report-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Protection & Fact Checkboxes */}
          <div className="space-y-3 pt-1">
            <label
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                feelsUnsafe
                  ? "bg-[#FDECEA]/75 border-[#991B1B] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_-2px_rgba(153,27,27,0.18)]"
                  : "surface-inset hover:bg-white hover:border-[#991B1B]/40"
              }`}
            >
              <input
                type="checkbox"
                checked={feelsUnsafe}
                onChange={(e) => setFeelsUnsafe(e.target.checked)}
                className="w-5 h-5 mt-0.5 accent-[#991B1B] shrink-0"
              />
              <span className="text-sm font-bold text-[#18181B] leading-snug">
                Saya merasa tidak aman / khawatir akan pembalasan.
              </span>
            </label>

            <label
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                factConfirmed
                  ? "bg-[#FDECEA]/75 border-[#991B1B] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_-2px_rgba(153,27,27,0.18)]"
                  : "surface-inset border-[#991B1B]/30 hover:bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={factConfirmed}
                onChange={(e) => setFactConfirmed(e.target.checked)}
                className="w-5 h-5 mt-0.5 accent-[#991B1B] shrink-0"
              />
              <span className="text-sm font-bold text-[#18181B] leading-snug">
                Isi laporan ini berdasarkan fakta yang saya ketahui.{" "}
                <span className="text-[#991B1B]">*</span>
              </span>
            </label>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              Kembali ke Langkah 2
            </button>
            <button
              type="submit"
              disabled={submitting || !dbConfigured}
              className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg text-sm font-bold disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              {submitting ? "Mengirim Laporan..." : "Kirim Laporan"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

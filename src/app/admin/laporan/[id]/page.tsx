import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminAdvanceForm } from "@/components/AdminAdvanceForm";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { isAdminAuthenticated } from "@/lib/admin-session";
import {
  CATEGORY_LABELS,
  formatDateTimeIndonesia,
  formatRupiah,
} from "@/lib/format";
import {
  getNextStatus,
  INSTITUTION_LABELS,
  ISSUE_TYPE_LABELS,
  PROTECTION_LEVEL_LABELS,
  STATUS_LABELS,
} from "@/lib/status";
import { getAdminReportDetail } from "@/server/reports";

export const metadata: Metadata = {
  title: "Detail Laporan Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface AdminReportDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminReportDetailPage({
  params,
}: AdminReportDetailPageProps) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const { report, dbConfigured, errorMessage } = await getAdminReportDetail(id);

  if (!dbConfigured || errorMessage) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link
          href="/admin"
          className="text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D]"
        >
          &larr; Kembali ke Dashboard Admin
        </Link>
        <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />
      </div>
    );
  }

  if (!report) {
    notFound();
  }

  const nextStatus = getNextStatus(report.status);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <nav aria-label="Breadcrumb admin">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D] underline underline-offset-4 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Kembali ke Daftar Laporan</span>
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Report Details (Read-Only) */}
      <section className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
              report.protectionLevel === "ancaman"
                ? "bg-[#991B1B] text-white"
                : report.protectionLevel === "khawatir"
                  ? "bg-[#FDECEA] text-[#7F1D1D]"
                  : "bg-[#F4F4F5] text-[#52525B]"
            }`}
          >
            Level Perlindungan: {PROTECTION_LEVEL_LABELS[report.protectionLevel]}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#F4F4F5] text-[#18181B] px-3 py-1 text-xs font-bold">
            Status: {STATUS_LABELS[report.status]}
          </span>
          {report.targetInstitution && (
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1E40AF] px-3 py-1 text-xs font-bold">
              Lembaga: {INSTITUTION_LABELS[report.targetInstitution]}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
            {report.title}
          </h1>
          <p className="text-sm text-[#52525B] tabular-nums">
            Diterima: {formatDateTimeIndonesia(report.createdAt)} • Diperbarui:{" "}
            {formatDateTimeIndonesia(report.updatedAt)}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4E4E7]">
          <div className="rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">
              Instansi yang Dilaporkan
            </dt>
            <dd className="text-sm font-bold text-[#18181B]">
              {report.agencyReported}
            </dd>
          </div>
          <div className="rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">Jenis Dugaan</dt>
            <dd className="text-sm font-bold text-[#18181B]">
              {ISSUE_TYPE_LABELS[report.issueType]}
            </dd>
          </div>
          <div className="sm:col-span-2 rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">
              Kronologi / Alasan (Hanya Baca)
            </dt>
            <dd className="text-sm text-[#18181B] whitespace-pre-wrap leading-relaxed">
              {report.narrative}
            </dd>
          </div>
          <div className="sm:col-span-2 rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">
              Kontak Pelapor (Opsional, Tidak Pernah Publik)
            </dt>
            <dd className="text-sm font-bold text-[#18181B]">
              {report.contact ?? "Tidak dicantumkan"}
            </dd>
          </div>
        </dl>

        {/* Linked Documents */}
        <div className="space-y-3 pt-2 border-t border-[#E4E4E7]">
          <h2 className="text-base font-bold text-[#18181B]">
            Dokumen Terkait ({report.documents.length})
          </h2>
          <ul className="space-y-2">
            {report.documents.map((doc) => (
              <li
                key={doc.id}
                className="rounded-xl border border-[#E4E4E7] bg-[#F8F7F6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-bold text-[#18181B]">{doc.title}</p>
                  <p className="text-xs text-[#52525B] tabular-nums">
                    {doc.agency} • {doc.year} • {CATEGORY_LABELS[doc.category]} •{" "}
                    {formatRupiah(doc.amount_idr)}
                  </p>
                </div>
                <Link
                  href={`/transparansi/${doc.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-xs font-bold text-[#18181B] shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Lihat Dokumen
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="lg:col-span-5 space-y-6 min-w-0">
      {/* Advance Status Section */}
      <section className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#18181B]">
            Pembaruan Status Penanganan
          </h2>
          <p className="text-sm text-[#52525B]">
            Admin hanya dapat memajukan status satu tahap ke depan dan tidak dapat mengubah atau menghapus isi laporan.
          </p>
        </div>

        <AdminAdvanceForm
          reportId={report.id}
          currentStatus={report.status}
          nextStatus={nextStatus}
          issueType={report.issueType}
        />
      </section>

      {/* Event History */}
      <section className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#18181B]">
          Riwayat Linimasa Status
        </h2>
        <ol className="space-y-3">
          {report.events.map((ev) => (
            <li
              key={ev.id}
              className="rounded-xl border border-[#E4E4E7] bg-[#F8F7F6] p-4 space-y-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#991B1B]">
                  {STATUS_LABELS[ev.status]}
                </span>
                <span className="text-xs text-[#52525B] tabular-nums">
                  {formatDateTimeIndonesia(ev.createdAt)}
                </span>
              </div>
              {ev.publicNote && (
                <p className="text-sm text-[#18181B]">{ev.publicNote}</p>
              )}
            </li>
          ))}
        </ol>
      </section>
      </div>
      </div>
    </div>
  );
}

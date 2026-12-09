import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import {
  CATEGORY_BADGE_STYLES,
  CATEGORY_LABELS,
  formatDateTimeIndonesia,
  formatRupiah,
} from "@/lib/format";
import { getDocumentById } from "@/server/documents";

export const dynamic = "force-dynamic";

interface DocumentDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: DocumentDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const { document } = await getDocumentById(id);
  if (!document) {
    return { title: "Dokumen Tidak Ditemukan" };
  }
  return {
    title: document.title,
    description: document.description,
  };
}

export default async function DocumentDetailPage({
  params,
}: DocumentDetailPageProps) {
  const { id } = await params;
  const { document, dbConfigured, errorMessage } = await getDocumentById(id);

  if (!dbConfigured || errorMessage) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link
          href="/transparansi"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D]"
        >
          <span>Kembali ke Portal Transparansi</span>
        </Link>
        <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />
      </div>
    );
  }

  if (!document) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <nav aria-label="Breadcrumb">
        <Link
          href="/transparansi"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D] underline decoration-[#991B1B]/40 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 rounded-md px-1"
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
          <span>Kembali ke Daftar Dokumen</span>
        </Link>
      </nav>

      {/* Metadata Card */}
      <section className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${CATEGORY_BADGE_STYLES[document.category]}`}
          >
            {CATEGORY_LABELS[document.category]}
          </span>
          <span className="text-sm text-[#52525B] tabular-nums">
            Dipublikasikan: {formatDateTimeIndonesia(document.created_at)}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] leading-[1.2] text-balance">
            {document.title}
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed max-w-[68ch] text-pretty">
            {document.description}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E4E4E7]">
          <div className="rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">Instansi</dt>
            <dd className="text-sm font-bold text-[#18181B]">
              {document.agency}
            </dd>
          </div>
          <div className="rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">Tahun Anggaran</dt>
            <dd className="text-sm font-bold text-[#18181B] tabular-nums">
              {document.year}
            </dd>
          </div>
          <div className="rounded-xl bg-[#F8F7F6] p-4 space-y-1">
            <dt className="text-xs font-bold text-[#52525B]">Nilai Anggaran</dt>
            <dd className="text-base font-bold text-[#991B1B] tabular-nums">
              {formatRupiah(document.amount_idr)}
            </dd>
          </div>
        </dl>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href={`/pengawasan/lapor?dokumen=${document.id}`}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>Laporkan Kejanggalan</span>
          </Link>

          <a
            href={document.file_url}
            download
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Unduh PDF Dummy</span>
          </a>
        </div>
      </section>

      {/* PDF Preview */}
      <section
        aria-label="Pratinjau dokumen PDF"
        className="bg-white border border-[#E4E4E7] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#18181B]">
            Pratinjau Dokumen PDF
          </h2>
          <a
            href={document.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-[#991B1B] hover:text-[#7F1D1D] underline underline-offset-4"
          >
            Buka di tab baru
          </a>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#E4E4E7] bg-[#F4F4F5]">
          <iframe
            src={document.file_url}
            title={`Pratinjau PDF ${document.title}`}
            className="w-full h-[540px]"
          />
        </div>
      </section>
    </div>
  );
}

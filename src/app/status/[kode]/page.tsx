import type { Metadata } from "next";
import Link from "next/link";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { StatusLookupForm } from "@/components/StatusLookupForm";
import { ThreatEscalationBox } from "@/components/ThreatEscalationBox";
import { formatDateTimeIndonesia } from "@/lib/format";
import { normalizeReportCode } from "@/lib/report-code";
import {
  INSTITUTION_LABELS,
  STATUS_DESCRIPTIONS,
  STATUS_LABELS,
  STATUS_ORDER,
} from "@/lib/status";
import { getPublicReportStatusByCode } from "@/server/reports";

export const metadata: Metadata = {
  title: "Status Laporan",
  description: "Linimasa status penanganan laporan STP2KI.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

interface StatusDetailPageProps {
  params: Promise<{ kode: string }>;
}

export default async function StatusDetailPage({
  params,
}: StatusDetailPageProps) {
  const { kode } = await params;
  const normalizedCode = normalizeReportCode(decodeURIComponent(kode));
  const { data, dbConfigured, errorMessage } =
    await getPublicReportStatusByCode(normalizedCode);

  if (!dbConfigured || errorMessage) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />
        <Link
          href="/bantuan"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] text-white text-sm font-bold"
        >
          Buka Halaman Bantuan (Tetap Tersedia)
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        <section className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
              Laporan tidak ditemukan
            </h1>
            <p className="text-base text-[#52525B] text-pretty">
              Laporan tidak ditemukan. Periksa kembali kode lacak Anda dan pastikan seluruh huruf serta angka sudah sesuai.
            </p>
          </div>
          <StatusLookupForm />
        </section>
      </div>
    );
  }

  const currentStageIdx = STATUS_ORDER.indexOf(data.status);
  const eventsByStatus = new Map(data.events.map((ev) => [ev.status, ev]));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#991B1B]">
            Linimasa Penanganan Privat
          </p>
          <span className="text-xs font-bold text-[#52525B] tabular-nums">
            Diperbarui: {formatDateTimeIndonesia(data.updatedAt)}
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Status: {STATUS_LABELS[data.status]}
        </h1>
        <p className="text-sm text-[#52525B]">
          Demi privasi pelapor, halaman ini tidak menampilkan judul laporan, kronologi, dokumen rujukan, maupun data kontak.
        </p>
      </header>

      {/* Institution Target Banner once diteruskan / hasil_penanganan */}
      {data.targetInstitution && (
        <section
          aria-label="Lembaga tujuan penanganan"
          className="bg-[#EFF6FF] border border-[#1E40AF]/25 rounded-2xl p-5 text-[#1E40AF] space-y-1"
        >
          <p className="text-xs font-bold uppercase tracking-wider">
            Lembaga Tujuan (Simulasi Prototipe)
          </p>
          <p className="text-lg font-bold">
            {INSTITUTION_LABELS[data.targetInstitution]}
          </p>
        </section>
      )}

      {/* Vertical 4-Stage Timeline */}
      <section
        aria-label="Linimasa 4 tahap status laporan"
        className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <ol className="space-y-6">
          {STATUS_ORDER.map((stage, idx) => {
            const event = eventsByStatus.get(stage);
            const reached = idx <= currentStageIdx || Boolean(event);
            const isCurrent = stage === data.status;

            return (
              <li key={stage} className="relative flex items-start gap-4">
                {idx < STATUS_ORDER.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-[13px] top-8 bottom-[-24px] w-0.5 ${
                      idx < currentStageIdx ? "bg-[#991B1B]" : "bg-[#E4E4E7]"
                    }`}
                  />
                )}

                <span
                  aria-hidden="true"
                  className="relative w-7 h-7 flex items-center justify-center shrink-0 z-10"
                >
                  {isCurrent && (
                    <span className="absolute inset-0 rounded-full bg-[#B91C1C]/45 animate-status-pulse" />
                  )}
                  <span
                    className={`relative w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                      isCurrent
                        ? "bg-[#B91C1C] text-white ring-4 ring-[#FDECEA]"
                        : reached
                          ? "bg-[#991B1B] text-white"
                          : "bg-[#F4F4F5] text-[#52525B] border border-[#E4E4E7]"
                    }`}
                  >
                    {reached ? "✓" : idx + 1}
                  </span>
                </span>

                <div className="min-w-0 flex-1 space-y-1 pb-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2
                      className={`text-base font-bold ${
                        reached ? "text-[#18181B]" : "text-[#52525B]"
                      }`}
                    >
                      {STATUS_LABELS[stage]}
                    </h2>
                    {event && (
                      <span className="text-xs font-bold text-[#52525B] tabular-nums">
                        {formatDateTimeIndonesia(event.createdAt)}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {STATUS_DESCRIPTIONS[stage]}
                  </p>

                  {event?.publicNote && (
                    <div className="mt-2 rounded-lg bg-[#F8F7F6] border border-[#E4E4E7] px-3.5 py-2.5 text-sm text-[#18181B]">
                      <span className="font-bold text-[#991B1B]">
                        Catatan publik:{" "}
                      </span>
                      {event.publicNote}
                    </div>
                  )}

                  {stage === "diteruskan" &&
                    reached &&
                    data.targetInstitution && (
                      <p className="text-xs font-bold text-[#1E40AF] pt-1">
                        Diteruskan ke: {INSTITUTION_LABELS[data.targetInstitution]}{" "}
                        (Simulasi)
                      </p>
                    )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <ThreatEscalationBox
        code={normalizedCode}
        initialProtectionLevel={data.protectionLevel}
      />
    </div>
  );
}

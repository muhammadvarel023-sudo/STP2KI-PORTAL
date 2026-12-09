import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { formatDateTimeIndonesia } from "@/lib/format";
import type { ProtectionLevel, ReportStatus } from "@/lib/schema";
import {
  INSTITUTION_LABELS,
  ISSUE_TYPE_LABELS,
  PROTECTION_LEVEL_LABELS,
  STATUS_LABELS,
  STATUS_ORDER,
} from "@/lib/status";
import { reportStatusSchema } from "@/lib/validation";
import { logoutAdminAction } from "@/server/actions";
import { listAdminReports } from "@/server/reports";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const PROTECTION_BADGE_STYLE: Record<ProtectionLevel, string> = {
  ancaman: "bg-[#991B1B] text-white",
  khawatir: "bg-[#FDECEA] text-[#7F1D1D] border border-[#991B1B]/30",
  none: "bg-[#F4F4F5] text-[#52525B]",
};

const STATUS_BADGE_STYLE: Record<ReportStatus, string> = {
  diterima: "bg-[#F4F4F5] text-[#27272A]",
  verifikasi_awal: "bg-[#FEF3C7] text-[#92400E]",
  diteruskan: "bg-[#EFF6FF] text-[#1E40AF]",
  hasil_penanganan: "bg-[#ECFDF5] text-[#065F46]",
};

interface AdminPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AdminDashboardPage({
  searchParams,
}: AdminPageProps) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const params = await searchParams;
  const rawStatus = Array.isArray(params.status)
    ? params.status[0]
    : params.status;
  const parsedStatus = reportStatusSchema.safeParse(rawStatus);
  const activeFilter = parsedStatus.success ? parsedStatus.data : undefined;

  const { items, dbConfigured, errorMessage } =
    await listAdminReports(activeFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-bold text-[#991B1B]">
            Dashboard Verifikator STP2KI
          </p>
          <h1 className="font-display text-3xl font-bold text-[#18181B]">
            Daftar Laporan Masuk
          </h1>
          <p className="text-sm text-[#52525B]">
            Diurutkan otomatis berdasarkan prioritas perlindungan: Ancaman, Khawatir Pembalasan, lalu terbaru.
          </p>
        </div>

        <form action={logoutAdminAction}>
          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
          >
            Keluar
          </button>
        </form>
      </header>

      <DatabaseNotice dbConfigured={dbConfigured} errorMessage={errorMessage} />

      {/* Filter Status */}
      <nav aria-label="Filter status laporan" className="flex flex-wrap gap-2">
        <Link
          href="/admin"
          aria-current={!activeFilter ? "page" : undefined}
          className={`inline-flex items-center min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold border transition-[background-color,border-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 ${
            !activeFilter
              ? "bg-[#991B1B] border-[#991B1B] text-white"
              : "bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#F4F4F5]"
          }`}
        >
          Semua Status
        </Link>
        {STATUS_ORDER.map((status) => (
          <Link
            key={status}
            href={`/admin?status=${status}`}
            aria-current={activeFilter === status ? "page" : undefined}
            className={`inline-flex items-center min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold border transition-[background-color,border-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 ${
              activeFilter === status
                ? "bg-[#991B1B] border-[#991B1B] text-white"
                : "bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#F4F4F5]"
            }`}
          >
            {STATUS_LABELS[status]}
          </Link>
        ))}
      </nav>

      {/* Reports List */}
      {items.length === 0 ? (
        <section className="bg-white border border-[#E4E4E7] rounded-2xl p-8 text-center space-y-2 shadow-sm">
          <h2 className="text-lg font-bold text-[#18181B]">
            Belum ada laporan pada filter ini
          </h2>
          <p className="text-sm text-[#52525B]">
            Laporan yang dikirim melalui formulir pengawasan akan muncul di sini sesuai prioritas perlindungan.
          </p>
        </section>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => {
            const priorityBorder =
              item.protectionLevel === "ancaman"
                ? "border-l-4 border-l-[#991B1B] bg-[#FDECEA]/25"
                : item.protectionLevel === "khawatir"
                  ? "border-l-4 border-l-[#B91C1C]/60"
                  : "";

            return (
              <li
                key={item.id}
                className={`bg-white border border-[#E4E4E7] ${priorityBorder} rounded-2xl p-5 sm:p-6 shadow-sm hover:border-[#991B1B]/35 hover:shadow-md transition-[border-color,box-shadow] duration-150 ease-out flex flex-col md:flex-row md:items-center justify-between gap-4`}
              >
                <div className="min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${PROTECTION_BADGE_STYLE[item.protectionLevel]}`}
                    >
                      Perlindungan: {PROTECTION_LEVEL_LABELS[item.protectionLevel]}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${STATUS_BADGE_STYLE[item.status]}`}
                    >
                      {STATUS_LABELS[item.status]}
                    </span>
                    {item.targetInstitution && (
                      <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1E40AF] px-2.5 py-0.5 text-xs font-bold">
                        {INSTITUTION_LABELS[item.targetInstitution]}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-[#18181B] break-words leading-snug">
                    {item.title}
                  </h2>

                  <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#52525B] tabular-nums">
                    <div>
                      <dt className="sr-only">Instansi dilaporkan</dt>
                      <dd className="font-bold text-[#18181B]">
                        {item.agencyReported}
                      </dd>
                    </div>
                    <div>
                      <dt className="sr-only">Jenis dugaan</dt>
                      <dd>{ISSUE_TYPE_LABELS[item.issueType]}</dd>
                    </div>
                    <div>
                      <dt className="sr-only">Waktu masuk</dt>
                      <dd>Masuk: {formatDateTimeIndonesia(item.createdAt)}</dd>
                    </div>
                  </dl>
                </div>

                <Link
                  href={`/admin/laporan/${item.id}`}
                  className="w-full md:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold shrink-0 active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
                >
                  Periksa Detail
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

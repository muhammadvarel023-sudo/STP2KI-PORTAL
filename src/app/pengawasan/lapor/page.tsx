import type { Metadata } from "next";
import { DatabaseNotice } from "@/components/DatabaseNotice";
import { ReportWizard } from "@/components/ReportWizard";
import { isDatabaseConfigured } from "@/lib/db";
import { getDocumentById, searchDocumentsBrief } from "@/server/documents";

export const metadata: Metadata = {
  title: "Buat Laporan Dugaan",
  description:
    "Formulir pengaduan 3 langkah dengan rujukan dokumen anggaran dan kode lacak privat.",
};

export const dynamic = "force-dynamic";

interface LaporPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LaporPage({ searchParams }: LaporPageProps) {
  const params = await searchParams;
  const rawDocId = Array.isArray(params.dokumen)
    ? params.dokumen[0]
    : params.dokumen;

  const dbConfigured = isDatabaseConfigured();
  const [preselectedResult, catalogResult] = await Promise.all([
    rawDocId ? getDocumentById(rawDocId) : Promise.resolve({ document: null }),
    searchDocumentsBrief(""),
  ]);

  const initialSelectedDocuments = preselectedResult.document
    ? [
        {
          id: preselectedResult.document.id,
          title: preselectedResult.document.title,
          agency: preselectedResult.document.agency,
          year: preselectedResult.document.year,
          category: preselectedResult.document.category,
          amount_idr: preselectedResult.document.amount_idr,
        },
      ]
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-bold text-[#991B1B]">
          Formulir Pengaduan Terpadu
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#18181B] leading-[1.2] text-balance">
          Buat Laporan Dugaan Kejanggalan
        </h1>
        <p className="text-base text-[#52525B] text-pretty">
          Lengkapi 3 langkah berikut secara objektif. Setelah dikirim, Anda akan menerima kode lacak acak yang hanya tampil satu kali.
        </p>
      </header>

      <DatabaseNotice dbConfigured={dbConfigured} />

      <ReportWizard
        initialSelectedDocuments={initialSelectedDocuments}
        initialCatalog={catalogResult.items}
        dbConfigured={dbConfigured}
      />
    </div>
  );
}

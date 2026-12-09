import { asc, desc, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { generateReportCode, hashReportCode } from "@/lib/report-code";
import {
  documents,
  reportDocuments,
  reportEvents,
  reports,
  type DocumentRow,
  type IssueType,
  type ProtectionLevel,
  type ReportStatus,
  type TargetInstitution,
} from "@/lib/schema";
import { canTransitionStatus } from "@/lib/status";
import {
  reportCodeSchema,
  type AdminAdvanceStatusInput,
  type CreateReportInput,
} from "@/lib/validation";

export interface PublicReportStatusView {
  status: ReportStatus;
  targetInstitution: TargetInstitution | null;
  protectionLevel: ProtectionLevel;
  createdAt: Date;
  updatedAt: Date;
  events: {
    id: string;
    status: ReportStatus;
    publicNote: string | null;
    createdAt: Date;
  }[];
}

export interface AdminReportListItem {
  id: string;
  title: string;
  agencyReported: string;
  issueType: IssueType;
  status: ReportStatus;
  targetInstitution: TargetInstitution | null;
  protectionLevel: ProtectionLevel;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminReportDetailView {
  id: string;
  title: string;
  agencyReported: string;
  issueType: IssueType;
  narrative: string;
  contact: string | null;
  status: ReportStatus;
  targetInstitution: TargetInstitution | null;
  protectionLevel: ProtectionLevel;
  createdAt: Date;
  updatedAt: Date;
  documents: DocumentRow[];
  events: {
    id: string;
    status: ReportStatus;
    publicNote: string | null;
    createdAt: Date;
  }[];
}

export async function createReport(input: CreateReportInput): Promise<{
  code: string;
  createdAt: Date;
  protectionLevel: ProtectionLevel;
}> {
  const db = getDb();

  const existingDocs = await db
    .select({ id: documents.id })
    .from(documents)
    .where(inArray(documents.id, input.documentIds));

  if (existingDocs.length !== input.documentIds.length) {
    throw new Error(
      "Salah satu dokumen pendukung tidak ditemukan di portal transparansi.",
    );
  }

  const rawCode = generateReportCode();
  const codeHash = hashReportCode(rawCode);
  const protectionLevel: ProtectionLevel = input.feelsUnsafe
    ? "khawatir"
    : "none";

  const created = await db.transaction(async (tx) => {
    const [insertedReport] = await tx
      .insert(reports)
      .values({
        code_hash: codeHash,
        title: input.title,
        agency_reported: input.agencyReported,
        issue_type: input.issueType,
        narrative: input.narrative,
        contact: input.contact,
        status: "diterima",
        protection_level: protectionLevel,
      })
      .returning({
        id: reports.id,
        created_at: reports.created_at,
      });

    await tx.insert(reportDocuments).values(
      input.documentIds.map((docId) => ({
        report_id: insertedReport.id,
        document_id: docId,
      })),
    );

    await tx.insert(reportEvents).values({
      report_id: insertedReport.id,
      status: "diterima",
      public_note: "Laporan berhasil diterima dan dicatat dengan kode lacak privat.",
    });

    return insertedReport;
  });

  return {
    code: rawCode,
    createdAt: created.created_at,
    protectionLevel,
  };
}

export async function getPublicReportStatusByCode(rawCode: string): Promise<{
  data: PublicReportStatusView | null;
  dbConfigured: boolean;
  errorMessage: string | null;
}> {
  const parsedCode = reportCodeSchema.safeParse(rawCode);
  if (!parsedCode.success) {
    return {
      data: null,
      dbConfigured: isDatabaseConfigured(),
      errorMessage: null,
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      data: null,
      dbConfigured: false,
      errorMessage: null,
    };
  }

  try {
    const db = getDb();
    const codeHash = hashReportCode(parsedCode.data);

    const [reportRow] = await db
      .select({
        id: reports.id,
        status: reports.status,
        target_institution: reports.target_institution,
        protection_level: reports.protection_level,
        created_at: reports.created_at,
        updated_at: reports.updated_at,
      })
      .from(reports)
      .where(eq(reports.code_hash, codeHash))
      .limit(1);

    if (!reportRow) {
      return { data: null, dbConfigured: true, errorMessage: null };
    }

    const events = await db
      .select({
        id: reportEvents.id,
        status: reportEvents.status,
        public_note: reportEvents.public_note,
        created_at: reportEvents.created_at,
      })
      .from(reportEvents)
      .where(eq(reportEvents.report_id, reportRow.id))
      .orderBy(asc(reportEvents.created_at));

    return {
      data: {
        status: reportRow.status,
        targetInstitution: reportRow.target_institution,
        protectionLevel: reportRow.protection_level,
        createdAt: reportRow.created_at,
        updatedAt: reportRow.updated_at,
        events: events.map((ev) => ({
          id: ev.id,
          status: ev.status,
          publicNote: ev.public_note,
          createdAt: ev.created_at,
        })),
      },
      dbConfigured: true,
      errorMessage: null,
    };
  } catch {
    return {
      data: null,
      dbConfigured: true,
      errorMessage: "Terjadi kendala saat memeriksa status laporan.",
    };
  }
}

export async function escalateReportThreatByCode(
  rawCode: string,
): Promise<boolean> {
  const parsedCode = reportCodeSchema.safeParse(rawCode);
  if (!parsedCode.success || !isDatabaseConfigured()) {
    return false;
  }

  const db = getDb();
  const codeHash = hashReportCode(parsedCode.data);

  const updated = await db
    .update(reports)
    .set({
      protection_level: "ancaman",
      updated_at: new Date(),
    })
    .where(eq(reports.code_hash, codeHash))
    .returning({ id: reports.id });

  return updated.length > 0;
}

export async function listAdminReports(
  statusFilter?: ReportStatus,
): Promise<{
  items: AdminReportListItem[];
  dbConfigured: boolean;
  errorMessage: string | null;
}> {
  if (!isDatabaseConfigured()) {
    return {
      items: [],
      dbConfigured: false,
      errorMessage: null,
    };
  }

  try {
    const db = getDb();
    const priorityExpr = sql<number>`CASE ${reports.protection_level} WHEN 'ancaman' THEN 3 WHEN 'khawatir' THEN 2 ELSE 1 END`;

    const rows = await db
      .select({
        id: reports.id,
        title: reports.title,
        agency_reported: reports.agency_reported,
        issue_type: reports.issue_type,
        status: reports.status,
        target_institution: reports.target_institution,
        protection_level: reports.protection_level,
        created_at: reports.created_at,
        updated_at: reports.updated_at,
      })
      .from(reports)
      .where(statusFilter ? eq(reports.status, statusFilter) : undefined)
      .orderBy(desc(priorityExpr), desc(reports.created_at));

    return {
      items: rows.map((r) => ({
        id: r.id,
        title: r.title,
        agencyReported: r.agency_reported,
        issueType: r.issue_type,
        status: r.status,
        targetInstitution: r.target_institution,
        protectionLevel: r.protection_level,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      })),
      dbConfigured: true,
      errorMessage: null,
    };
  } catch {
    return {
      items: [],
      dbConfigured: true,
      errorMessage: "Gagal memuat daftar laporan dari database.",
    };
  }
}

export async function getAdminReportDetail(id: string): Promise<{
  report: AdminReportDetailView | null;
  dbConfigured: boolean;
  errorMessage: string | null;
}> {
  const parsedId = z.string().uuid().safeParse(id);
  if (!parsedId.success) {
    return {
      report: null,
      dbConfigured: isDatabaseConfigured(),
      errorMessage: null,
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      report: null,
      dbConfigured: false,
      errorMessage: null,
    };
  }

  try {
    const db = getDb();
    const [row] = await db
      .select()
      .from(reports)
      .where(eq(reports.id, parsedId.data))
      .limit(1);

    if (!row) {
      return { report: null, dbConfigured: true, errorMessage: null };
    }

    const [linkedDocs, events] = await Promise.all([
      db
        .select({ document: documents })
        .from(reportDocuments)
        .innerJoin(documents, eq(reportDocuments.document_id, documents.id))
        .where(eq(reportDocuments.report_id, row.id)),
      db
        .select({
          id: reportEvents.id,
          status: reportEvents.status,
          public_note: reportEvents.public_note,
          created_at: reportEvents.created_at,
        })
        .from(reportEvents)
        .where(eq(reportEvents.report_id, row.id))
        .orderBy(asc(reportEvents.created_at)),
    ]);

    return {
      report: {
        id: row.id,
        title: row.title,
        agencyReported: row.agency_reported,
        issueType: row.issue_type,
        narrative: row.narrative,
        contact: row.contact,
        status: row.status,
        targetInstitution: row.target_institution,
        protectionLevel: row.protection_level,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        documents: linkedDocs.map((d) => d.document),
        events: events.map((ev) => ({
          id: ev.id,
          status: ev.status,
          publicNote: ev.public_note,
          createdAt: ev.created_at,
        })),
      },
      dbConfigured: true,
      errorMessage: null,
    };
  } catch {
    return {
      report: null,
      dbConfigured: true,
      errorMessage: "Gagal memuat detail laporan.",
    };
  }
}

export async function advanceAdminReportStatus(
  input: AdminAdvanceStatusInput,
): Promise<void> {
  const db = getDb();

  await db.transaction(async (tx) => {
    const [current] = await tx
      .select({
        id: reports.id,
        status: reports.status,
      })
      .from(reports)
      .where(eq(reports.id, input.reportId))
      .limit(1);

    if (!current) {
      throw new Error("Laporan tidak ditemukan.");
    }

    if (!canTransitionStatus(current.status, input.nextStatus)) {
      throw new Error(
        "Transisi status tidak diizinkan. Status hanya dapat dimajukan satu tahap.",
      );
    }

    await tx
      .update(reports)
      .set({
        status: input.nextStatus,
        target_institution:
          input.nextStatus === "diteruskan"
            ? input.targetInstitution
            : undefined,
        updated_at: new Date(),
      })
      .where(eq(reports.id, current.id));

    await tx.insert(reportEvents).values({
      report_id: current.id,
      status: input.nextStatus,
      public_note: input.publicNote,
    });
  });
}

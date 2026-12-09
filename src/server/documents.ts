import { and, asc, desc, eq, ilike, inArray, or, sql, type SQL } from "drizzle-orm";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import { documents, type DocumentCategory, type DocumentRow } from "@/lib/schema";

export interface DocumentListFilters {
  q?: string;
  year?: number;
  agency?: string;
  category?: DocumentCategory;
}

export interface DocumentListResult {
  items: DocumentRow[];
  agencies: string[];
  years: number[];
  dbConfigured: boolean;
  errorMessage: string | null;
}

export async function listDocuments(
  filters: DocumentListFilters = {},
): Promise<DocumentListResult> {
  if (!isDatabaseConfigured()) {
    return {
      items: [],
      agencies: [],
      years: [],
      dbConfigured: false,
      errorMessage: null,
    };
  }

  try {
    const db = getDb();
    const conditions: SQL[] = [];

    const queryText = filters.q?.trim();
    if (queryText) {
      const pattern = `%${queryText}%`;
      const maybeYear = Number.parseInt(queryText, 10);
      if (/^\d{4}$/.test(queryText) && !Number.isNaN(maybeYear)) {
        conditions.push(
          or(
            ilike(documents.title, pattern),
            ilike(documents.agency, pattern),
            eq(documents.year, maybeYear),
          )!,
        );
      } else {
        conditions.push(
          or(ilike(documents.title, pattern), ilike(documents.agency, pattern))!,
        );
      }
    }

    if (typeof filters.year === "number") {
      conditions.push(eq(documents.year, filters.year));
    }

    if (filters.agency?.trim()) {
      conditions.push(eq(documents.agency, filters.agency.trim()));
    }

    if (filters.category) {
      conditions.push(eq(documents.category, filters.category));
    }

    const [items, agencyRows, yearRows] = await Promise.all([
      db
        .select()
        .from(documents)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(documents.year), asc(documents.title)),
      db
        .selectDistinct({ agency: documents.agency })
        .from(documents)
        .orderBy(asc(documents.agency)),
      db
        .selectDistinct({ year: documents.year })
        .from(documents)
        .orderBy(desc(documents.year)),
    ]);

    return {
      items,
      agencies: agencyRows.map((r) => r.agency),
      years: yearRows.map((r) => r.year),
      dbConfigured: true,
      errorMessage: null,
    };
  } catch {
    return {
      items: [],
      agencies: [],
      years: [],
      dbConfigured: true,
      errorMessage:
        "Gagal memuat daftar dokumen dari database. Periksa koneksi database lalu coba lagi.",
    };
  }
}

export async function getDocumentById(id: string): Promise<{
  document: DocumentRow | null;
  dbConfigured: boolean;
  errorMessage: string | null;
}> {
  const parsedId = z.string().uuid().safeParse(id);
  if (!parsedId.success) {
    return {
      document: null,
      dbConfigured: isDatabaseConfigured(),
      errorMessage: null,
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      document: null,
      dbConfigured: false,
      errorMessage: null,
    };
  }

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(documents)
      .where(eq(documents.id, parsedId.data))
      .limit(1);

    return {
      document: rows[0] ?? null,
      dbConfigured: true,
      errorMessage: null,
    };
  } catch {
    return {
      document: null,
      dbConfigured: true,
      errorMessage: "Gagal memuat detail dokumen dari database.",
    };
  }
}

export async function getDocumentsByIds(ids: string[]): Promise<DocumentRow[]> {
  if (!isDatabaseConfigured() || ids.length === 0) {
    return [];
  }

  const validIds = ids.filter((id) => z.string().uuid().safeParse(id).success);
  if (validIds.length === 0) {
    return [];
  }

  try {
    const db = getDb();
    return await db
      .select()
      .from(documents)
      .where(inArray(documents.id, validIds));
  } catch {
    return [];
  }
}

export async function searchDocumentsBrief(query: string): Promise<{
  items: Pick<DocumentRow, "id" | "title" | "agency" | "year" | "category" | "amount_idr">[];
  dbConfigured: boolean;
}> {
  if (!isDatabaseConfigured()) {
    return { items: [], dbConfigured: false };
  }

  try {
    const db = getDb();
    const clean = query.trim();
    const condition = clean
      ? or(
          ilike(documents.title, `%${clean}%`),
          ilike(documents.agency, `%${clean}%`),
          /^\d{4}$/.test(clean)
            ? eq(documents.year, Number.parseInt(clean, 10))
            : sql`false`,
        )
      : undefined;

    const items = await db
      .select({
        id: documents.id,
        title: documents.title,
        agency: documents.agency,
        year: documents.year,
        category: documents.category,
        amount_idr: documents.amount_idr,
      })
      .from(documents)
      .where(condition)
      .orderBy(desc(documents.year), asc(documents.title))
      .limit(20);

    return { items, dbConfigured: true };
  } catch {
    return { items: [], dbConfigured: true };
  }
}

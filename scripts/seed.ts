import { eq } from "drizzle-orm";
import { getDb } from "../src/lib/db";
import { DUMMY_DOCUMENTS } from "../src/lib/dummy-documents";
import { documents } from "../src/lib/schema";

async function main() {
  if (!process.env.DATABASE_URL?.trim()) {
    throw new Error(
      "DATABASE_URL wajib diisi sebelum menjalankan seed (cek .env.local atau environment).",
    );
  }

  const db = getDb();
  let insertedCount = 0;

  for (const doc of DUMMY_DOCUMENTS) {
    const existing = await db
      .select({ id: documents.id })
      .from(documents)
      .where(eq(documents.file_url, doc.file_url))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(documents).values(doc);
      insertedCount += 1;
    }
  }

  console.log(
    `Seed selesai: ${insertedCount} dokumen baru ditambahkan (total referensi: ${DUMMY_DOCUMENTS.length}).`,
  );
  process.exit(0);
}

main().catch((error) => {
  console.error("Gagal menjalankan seed:", error instanceof Error ? error.message : error);
  process.exit(1);
});

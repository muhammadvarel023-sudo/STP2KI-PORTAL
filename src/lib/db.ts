import { Pool } from "@neondatabase/serverless";
import { drizzle, type NeonDatabase } from "drizzle-orm/neon-serverless";
import * as schema from "./schema";

export type Database = NeonDatabase<typeof schema>;

let cachedDb: Database | null = null;

/**
 * Mengecek apakah environment variable DATABASE_URL sudah tersedia.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/**
 * Mengembalikan instance koneksi Drizzle ORM ke Postgres (Neon).
 * Diinisialisasi secara lazy agar build statis tetap berjalan meski env belum diisi.
 */
export function getDb(): Database {
  if (cachedDb) {
    return cachedDb;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL belum dikonfigurasi. Tambahkan ke .env.local atau environment Vercel.",
    );
  }

  const pool = new Pool({ connectionString: databaseUrl });
  cachedDb = drizzle(pool, { schema });
  return cachedDb;
}

import {
  bigint,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const documentCategoryEnum = pgEnum("document_category", [
  "barang",
  "konstruksi",
  "jasa",
]);

export const issueTypeEnum = pgEnum("issue_type", [
  "administrasi",
  "pidana",
  "tidak_yakin",
]);

export const reportStatusEnum = pgEnum("report_status", [
  "diterima",
  "verifikasi_awal",
  "diteruskan",
  "hasil_penanganan",
]);

export const targetInstitutionEnum = pgEnum("target_institution", [
  "ombudsman_ri",
  "kpk",
  "kejaksaan",
  "polri",
]);

export const protectionLevelEnum = pgEnum("protection_level", [
  "none",
  "khawatir",
  "ancaman",
]);

export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  agency: text("agency").notNull(),
  year: integer("year").notNull(),
  category: documentCategoryEnum("category").notNull(),
  amount_idr: bigint("amount_idr", { mode: "number" }).notNull(),
  description: text("description").notNull(),
  file_url: text("file_url").notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const reports = pgTable("reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  code_hash: text("code_hash").notNull().unique(),
  title: text("title").notNull(),
  agency_reported: text("agency_reported").notNull(),
  issue_type: issueTypeEnum("issue_type").notNull(),
  narrative: text("narrative").notNull(),
  contact: text("contact"),
  status: reportStatusEnum("status").default("diterima").notNull(),
  target_institution: targetInstitutionEnum("target_institution"),
  protection_level: protectionLevelEnum("protection_level")
    .default("none")
    .notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const reportDocuments = pgTable(
  "report_documents",
  {
    report_id: uuid("report_id")
      .notNull()
      .references(() => reports.id, { onDelete: "cascade" }),
    document_id: uuid("document_id")
      .notNull()
      .references(() => documents.id, { onDelete: "restrict" }),
  },
  (table) => [primaryKey({ columns: [table.report_id, table.document_id] })],
);

export const reportEvents = pgTable("report_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  report_id: uuid("report_id")
    .notNull()
    .references(() => reports.id, { onDelete: "cascade" }),
  status: reportStatusEnum("status").notNull(),
  public_note: text("public_note"),
  created_at: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type DocumentRow = typeof documents.$inferSelect;
export type NewDocumentRow = typeof documents.$inferInsert;
export type ReportRow = typeof reports.$inferSelect;
export type ReportEventRow = typeof reportEvents.$inferSelect;
export type DocumentCategory = (typeof documentCategoryEnum.enumValues)[number];
export type IssueType = (typeof issueTypeEnum.enumValues)[number];
export type ReportStatus = (typeof reportStatusEnum.enumValues)[number];
export type TargetInstitution =
  (typeof targetInstitutionEnum.enumValues)[number];
export type ProtectionLevel = (typeof protectionLevelEnum.enumValues)[number];

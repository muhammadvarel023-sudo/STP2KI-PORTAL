# Arsitektur & Keputusan Teknis — STP2KI

Prinsip: **sesederhana mungkin**, satu aplikasi Next.js, satu database, tanpa layanan tambahan.

## 1. Stack & Alasan

| Bagian | Pilihan | Alasan |
|---|---|---|
| Framework | Next.js App Router + TypeScript | Satu codebase untuk UI dan server; cocok untuk Vercel. |
| Database | Postgres (Neon, lewat Vercel Marketplace) | Filesystem Vercel tidak persisten, jadi SQLite tidak cocok. Neon dipasang dari dashboard Vercel dan otomatis mengisi `DATABASE_URL`. |
| ORM | Drizzle + `@neondatabase/serverless` | Ringan, cocok serverless, skema berupa file TypeScript. |
| Validasi | Zod | Satu skema dipakai untuk klien dan server. |
| Auth admin | Password env + cookie sesi (`jose`) | Hanya satu admin; tidak perlu sistem akun. |
| PDF dokumen | File statis di `public/dokumen/` | Tanpa object storage. Upload dokumen oleh admin di luar scope MVP. |
| Bantuan | File konfigurasi statis | Tetap tampil walau database bermasalah. |

## 2. Struktur Folder

```
.
├── AGENTS.md  CLAUDE.md  MULAI-DI-SINI.md  .env.example
├── docs/                         # PRD, arsitektur, feature-map, gambar referensi
├── drizzle/                      # migrasi (jika dipakai)
├── drizzle.config.ts
├── public/dokumen/               # PDF dummy
├── scripts/seed.ts               # isi dokumen dummy
└── src/
    ├── app/
    │   ├── layout.tsx            # banner prototipe + navigasi global
    │   ├── page.tsx              # Beranda
    │   ├── transparansi/         # page.tsx (daftar), [id]/page.tsx (detail)
    │   ├── pengawasan/           # page.tsx (info), lapor/page.tsx (form 3 langkah)
    │   ├── status/               # page.tsx (input kode), [kode]/page.tsx (linimasa)
    │   ├── bantuan/page.tsx
    │   ├── tentang/page.tsx
    │   └── admin/                # login/page.tsx, page.tsx, laporan/[id]/page.tsx
    ├── components/               # komponen UI (tanpa akses database langsung)
    ├── config/help-resources.ts  # konten bantuan statis (TODO_VERIFY untuk kontak)
    ├── lib/
    │   ├── db.ts                 # koneksi Drizzle
    │   ├── schema.ts             # definisi tabel (sumber kebenaran skema)
    │   ├── validation.ts         # skema Zod
    │   ├── report-code.ts        # buat kode lacak + hash
    │   ├── status.ts             # aturan transisi status
    │   └── admin-session.ts      # sign/verify cookie admin
    └── server/                   # fungsi data & server action
        ├── documents.ts          # query dokumen
        ├── reports.ts            # buat laporan, status publik, update status
        └── actions.ts            # server action (submit laporan, ancaman, admin)
```

Jika folder berbeda sedikit karena versi Next.js, pertahankan **pemisahan peran**: UI → server action → fungsi data.

## 3. Alur Data Penting

**Kirim laporan:** form (klien) → server action → Zod validate → buat kode acak → simpan `reports` (dengan `code_hash`) + `report_documents` + event `diterima` dalam satu transaksi → kembalikan kode asli sekali → layar sukses.

**Lihat status:** input kode → hash SHA-256 → cari `reports.code_hash` → kembalikan hanya `status`, `target_institution`, dan daftar `report_events`.

**Admin ubah status:** cek sesi di server → validasi transisi (`src/lib/status.ts`) → update `reports` + tambah `report_events` dalam satu transaksi.

**Ancaman:** dari `/status/[kode]` → server action memverifikasi kode → set `protection_level = 'ancaman'`.

## 4. Environment Variable

```
DATABASE_URL=         # dari Neon (otomatis jika memakai Vercel Marketplace)
ADMIN_PASSWORD=       # password admin (panjang, acak)
SESSION_SECRET=       # string acak minimal 32 karakter untuk menandatangani cookie
```
Simpan di Vercel (Project → Settings → Environment Variables) dan `.env.local` untuk lokal. `.env.example` hanya berisi nama variabel tanpa nilai.

## 5. Deploy ke Vercel (ringkas)

1. Push repo ke GitHub, impor ke Vercel.
2. Di Vercel: **Storage / Marketplace → Neon (Postgres)** → sambungkan ke project (mengisi `DATABASE_URL`).
3. Tambahkan `ADMIN_PASSWORD` dan `SESSION_SECRET`.
4. Jalankan `npm run db:push` dan `npm run db:seed` sekali dari lokal dengan `DATABASE_URL` yang sama.
5. Deploy dan jalankan skenario demo di PRD bagian 10.

## 6. Keamanan (ringkasan; detail wajib di AGENTS.md bagian 5)

- Validasi server-side untuk semua input; error ramah tanpa stack trace.
- Kode lacak acak, hanya hash disimpan; tidak ada log isi laporan/kontak.
- Rute admin dilindungi di server (middleware/proxy dan pengecekan ulang di tiap server action).
- Header untuk halaman status: `noindex`, `Referrer-Policy: no-referrer`.
- Perlindungan spam sederhana pada form laporan: field jebakan tersembunyi (honeypot) dan batas panjang. Captcha/rate-limit lanjutan di luar scope MVP.

## 7. Gaya Visual

Mengikuti `docs/referensi-alur-stp2ki.png`: warna utama merah tua, latar putih/abu muda, kartu bersudut membulat, logo teks "STP2KI", badge kategori berwarna lembut, tombol utama merah, linimasa status vertikal. Font sistem atau satu font Google yang bersih.

# AGENTS.md — STP2KI (Portal Transparansi & Pengawasan, Prototipe)

> Website pelaporan dugaan kejanggalan anggaran: pengguna melihat dokumen anggaran, melaporkan dengan memilih dokumen tersebut, lalu memantau status laporan tanpa membuka identitas.
> `CLAUDE.md` mengimpor file ini. File ini adalah satu-satunya sumber aturan kerja.

## 1. Tech Stack (TERKUNCI)

- **Framework:** Next.js (App Router) + TypeScript, versi stabil terbaru saat setup.
- **Styling:** Tailwind CSS.
- **Database:** Postgres (Neon via Vercel Marketplace) + **Drizzle ORM** + `@neondatabase/serverless`.
- **Validasi:** Zod (di server, untuk semua input).
- **Auth admin:** satu password dari env + cookie sesi bertanda tangan (`jose`). Tanpa library auth besar.
- **Test:** Vitest.
- **Package manager:** npm. **Deploy:** Vercel.
- Jangan menambah library besar, ORM lain, UI kit, atau layanan eksternal tanpa persetujuan eksplisit. Jika ragu, tanyakan.

## 2. Perintah

```
npm install
npm run dev          # dev server
npm run lint
npm run test         # vitest
npm run build        # harus lolos sebelum tugas dianggap selesai
npm run db:push      # sinkronkan skema ke database (drizzle-kit push)
npm run db:seed      # isi dokumen dummy (tsx scripts/seed.ts)
```
Env yang dibutuhkan ada di `.env.example`: `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET`. Jangan pernah commit `.env*` selain `.env.example`.

## 3. Cara Kerja

- **Satu tahap per sesi** mengikuti urutan di `docs/PRD.md` bagian 9. Setelah selesai, **berhenti** dan jangan lanjut ke tahap berikutnya sebelum diminta.
- Sebelum menulis kode, tulis rencana singkat (file yang dibuat/diubah) dan tunggu persetujuan untuk tahap yang besar.
- Bila ada hal yang tidak tercantum di PRD, **tanyakan, jangan berasumsi** dan jangan menambah fitur "sekalian".
- Di akhir tiap tahap, laporkan: apa yang dibuat, file yang berubah, cara mengeceknya, dan apa yang belum selesai.
- Tahap dianggap selesai hanya jika `npm run lint`, `npm run test`, dan `npm run build` lolos dan kriteria "Selesai jika" fitur terkait di PRD terpenuhi.

## 4. Konvensi Kode

- Struktur ada di `docs/architecture.md`. Ikuti, jangan membuat struktur baru.
- Pisahkan: halaman/komponen (UI) → server action / route handler → fungsi data di `src/server/` (query Drizzle). Komponen UI tidak boleh query database langsung.
- Semua input pengguna divalidasi dengan Zod **di server**, termasuk yang sudah divalidasi di klien. Kembalikan pesan error ramah, tanpa stack trace.
- Teks antarmuka berbahasa Indonesia; nama variabel, tipe, dan kolom database berbahasa Inggris (`snake_case` untuk kolom).
- Aksesibilitas dasar: label pada input, kontras cukup, bisa dipakai di layar ponsel.
- Tulis unit test untuk logika murni: pembuat kode lacak, skema Zod, aturan transisi status.

## 5. Guardrails Privasi & Keamanan (WAJIB)

- **Kode lacak** dibuat dengan `crypto.randomBytes`, acak, dan hanya **hash SHA-256**-nya yang disimpan. Dilarang memakai ID berurutan atau menyimpan kode asli.
- **Dilarang** mencatat (`console.log`, logger, analytics) isi laporan, kontak pelapor, atau kode lacak. Dilarang menambah analytics/pelacak pihak ketiga.
- **Dilarang** mengirim isi laporan atau kontak ke layanan pihak ketiga (Telegram, LINE, email, webhook).
- Halaman publik tidak boleh menampilkan kronologi, kontak, atau daftar laporan. Halaman `/status/[kode]` hanya menampilkan status, tanggal, catatan publik, dan lembaga tujuan.
- Semua rute dan server action `/admin` dicek di **server**, bukan hanya disembunyikan di UI. Tidak ada tautan admin di navigasi atau footer publik.
- Pesan "kode tidak ditemukan" harus seragam. Halaman status memakai `noindex` dan `Referrer-Policy: no-referrer`.
- Jangan hardcode secret. Jangan simpan draf form pelapor di `localStorage`/cookie.
- **Dilarang mengarang nomor hotline, alamat, atau kontak lembaga.** Isi hanya dari `src/config/help-resources.ts`; yang belum terverifikasi dibiarkan bertanda `TODO_VERIFY`.
- Bahasa netral: "dugaan", "kejanggalan". Jangan "pelaku" atau "koruptor", dan jangan buat fitur menyebut/menghakimi pihak tertentu.
- Banner prototipe ("Prototipe untuk tugas Pendidikan Kewarganegaraan. Jangan masukkan data pribadi atau laporan nyata.") wajib muncul di semua halaman. Semua data dokumen adalah dummy fiktif, jangan memakai nama instansi atau kasus nyata.
- Penerusan ke lembaga adalah **simulasi** (hanya ubah status). Jangan membuat integrasi ke lembaga mana pun.

## 6. Jangan Lakukan

- Jangan mengerjakan fitur di luar `docs/PRD.md`. Cek bagian **Scope** dan **Non-Goals** sebelum menambah modul.
- Jangan mengubah tech stack atau struktur folder tanpa persetujuan eksplisit.
- Jangan menghapus test, melewati validasi, atau mematikan lint hanya agar build hijau.
- Jangan menambah tabel/kolom di luar `docs/PRD.md` bagian 7 tanpa persetujuan.
- Jangan membuat upload file, login pengguna umum, notifikasi, atau dashboard analitik.
- Jangan menjalankan banyak tugas paralel yang menyentuh file yang sama.

## 7. Indeks Pengetahuan Proyek (BACA SESUAI KEBUTUHAN)

Jangan membaca semua file sekaligus. Baca hanya yang dibutuhkan tugas aktif:

- `docs/PRD.md`: fitur, kriteria selesai, model data, aturan bisnis, urutan pengerjaan, non-goals.
- `docs/architecture.md`: struktur folder, keputusan teknis, deploy, contoh pola kode. Baca sebelum menulis kode.
- `docs/feature-map.md`: alur layar dan navigasi. Baca saat membuat halaman.
- `docs/referensi-alur-stp2ki.png`: acuan visual layar (gaya, tata letak form 3 langkah, linimasa status).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

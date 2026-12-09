# PRD — STP2KI: Portal Transparansi & Pengawasan (Prototipe MVP)

> Sistem Terpadu Pencegahan dan Pemulihan Korupsi Indonesia (STP2KI).
> Dokumen ini adalah **sumber kebenaran untuk scope**. Jika sesuatu tidak tertulis di sini, jangan dibuat; tanyakan dulu.
> Acuan visual alur: `docs/referensi-alur-stp2ki.png`.

## 1. Latar Belakang & Tujuan

Indeks Persepsi Korupsi Indonesia turun dari 37 (2024) menjadi 34 (2025). Essay PKn Kelompok 2 mengusulkan STP2KI: keadilan hukum bagi tindak pidana korupsi tidak cukup lewat hukuman penjara, tetapi juga lewat pencegahan yang transparan, pengawasan yang bisa diakses masyarakat, dan pemulihan kerugian negara.

Website ini adalah **prototipe** yang mewujudkan dua dari tiga tahap STP2KI:

| Tahap STP2KI | Status di website |
|---|---|
| 1. Transparansi (pencegahan): portal dokumen anggaran & pengadaan publik | **Dibangun** |
| 2. Pengawasan (deteksi): pengaduan terpadu, identitas pelapor dilindungi, status bisa dipantau, diteruskan ke lembaga berwenang | **Dibangun** (penerusan ke lembaga bersifat simulasi) |
| 3. Penindakan & pemulihan (perampasan aset, pencabutan hak jabatan, pidana, sanksi sosial) | **Tidak dibangun.** Ini kebijakan hukum, bukan fitur web. Cukup dijelaskan di halaman Tentang. |

**Nilai inti:** masyarakat bisa melihat dokumen anggaran, melaporkan kejanggalan dengan langsung memilih dokumen tersebut sebagai rujukan (tanpa mencari ulang), memantau status laporannya tanpa membuka identitas, dan menemukan jalur bantuan jika merasa tidak aman.

## 2. Pengguna

- **Warga / pelapor:** memeriksa dokumen anggaran, membuat laporan, memantau status. Tanpa akun.
- **Jurnalis, akademisi, NGO:** mencari dan membaca dokumen anggaran dengan cepat (pencarian + filter).
- **Admin / verifikator:** memeriksa laporan masuk dan memperbarui statusnya. Wajib login sederhana.

## 3. Prinsip Produk (berlaku untuk semua fitur)

1. **Prototipe, bukan layanan resmi.** Banner permanen di semua halaman: *"Prototipe untuk tugas Pendidikan Kewarganegaraan. Jangan masukkan data pribadi atau laporan nyata."* Semua data dokumen adalah dummy fiktif.
2. **Privasi pelapor di atas segalanya.** Kontak bersifat opsional, tidak pernah ditampilkan publik, tidak dikirim ke layanan pihak ketiga, dan tidak masuk log.
3. **Laporan tidak pernah publik.** Tidak ada halaman, daftar, atau pencarian yang menampilkan isi laporan kepada pengunjung.
4. **Bahasa netral.** Gunakan "dugaan" dan "kejanggalan", jangan "pelaku" atau "koruptor". Tidak ada fitur menyebut nama atau menghakimi pihak tertentu (sejalan dengan catatan kritis essay tentang sanksi sosial tanpa dasar hukum).
5. **Tidak mengarang kontak resmi.** Nomor hotline/lembaga hanya boleh dari konfigurasi yang diisi tim setelah diverifikasi ke situs resmi.

## 4. Fitur

### F1. Portal Transparansi (Tahap 1)
Rute: `/transparansi`, `/transparansi/[id]`

Selesai jika:
- Daftar dokumen tampil dengan: judul, instansi, tahun, kategori (Barang / Konstruksi / Jasa), nilai anggaran (Rp), dan tombol **Lihat Dokumen**.
- Ada kolom pencarian (judul/instansi/tahun) dan filter **Tahun**, **Instansi**, **Kategori**, dengan tombol **Cari**.
- Halaman detail menampilkan metadata, preview PDF (atau tautan unduh), dan tombol **Laporkan Kejanggalan** yang membuka form laporan dengan dokumen itu sudah terpilih.
- Ada keadaan kosong ("Dokumen tidak ditemukan") dan keadaan memuat.
- Data dari database, terisi **minimal 8 dokumen dummy** (≥3 instansi, ≥2 tahun, ≥3 kategori) lewat seed script.

### F2. Formulir Pengaduan 3 Langkah (Tahap 2)
Rute: `/pengawasan` (penjelasan + tombol mulai), `/pengawasan/lapor` (form; opsional `?dokumen=<id>`)

Langkah **1. Isi Laporan**:
- Judul laporan (wajib, maks 120 karakter).
- Instansi yang dilaporkan (wajib; otomatis terisi dari dokumen terpilih, boleh diubah).
- Jenis dugaan (wajib): *Ketidaksesuaian administrasi/layanan publik* | *Dugaan tindak pidana korupsi* | *Tidak yakin*.
- Kronologi/alasan (wajib, 20–1000 karakter, dengan penghitung karakter seperti di gambar).
- Teks panduan: "Tulis fakta yang kamu ketahui. Hindari menyebut nama pribadi."

Langkah **2. Dokumen Pendukung**:
- Pilih dokumen dari portal transparansi (pencarian singkat); tombol **Ganti Dokumen**; **Tambah dokumen lain** (opsional, total maks 5).
- Minimal 1 dokumen wajib. Jika datang dari tombol "Laporkan Kejanggalan", dokumen pertama sudah terisi.

Langkah **3. Tinjau & Kirim**:
- Ringkasan semua isian, dengan tombol kembali untuk mengubah.
- Kontak (opsional, satu kolom teks bebas maks 100 karakter) dengan catatan "Hanya dipakai admin untuk tindak lanjut, tidak pernah ditampilkan publik. Boleh dikosongkan."
- Checkbox opsional: **"Saya merasa tidak aman / khawatir akan pembalasan."**
- Checkbox wajib: "Isi laporan ini berdasarkan fakta yang saya ketahui."
- Pengiriman divalidasi di server. Draf form hanya disimpan di memori halaman (tanpa localStorage).

Setelah kirim berhasil, layar sukses menampilkan **kode lacak** (format `STP2KI-XXXXXXXXXX`, lihat bagian 7), tanggal kirim, tombol salin, peringatan "Simpan kode ini. Kode tidak bisa dipulihkan", dan tombol **Lihat Status Laporan**. Laporan baru berstatus `diterima`. Jika checkbox "tidak aman" dicentang, panel Bantuan (F4) ikut ditampilkan di layar sukses.

### F3. Pantau Status Laporan (Tahap 2)
Rute: `/status` (input kode), `/status/[kode]`

Selesai jika:
- Pengguna memasukkan kode lacak untuk melihat linimasa 4 tahap: **Laporan diterima → Dalam verifikasi awal → Diteruskan ke lembaga berwenang → Hasil penanganan**, lengkap dengan tanggal/jam tiap tahap yang sudah tercapai dan catatan singkat dari admin.
- Setelah tahap "Diteruskan", tampil nama lembaga tujuan.
- Halaman **tidak** menampilkan kronologi, kontak, atau data pribadi apa pun.
- Kode salah/tidak ditemukan menampilkan pesan umum yang sama (tanpa membocorkan apakah kode "hampir benar").
- Halaman berisi tombol **"Saya mengalami ancaman"** (lihat F4).
- Halaman diberi `noindex` dan `Referrer-Policy: no-referrer`.

### F4. Bantuan & Perlindungan Pelapor
Rute: `/bantuan`; item navigasi global **"Butuh Bantuan?"** di semua halaman.

Selesai jika:
- `/bantuan` menampilkan: lembaga yang relevan (perlindungan saksi/korban, Ombudsman RI, KPK), langkah awal perlindungan diri (simpan bukti dengan aman, jangan menghadapi pihak yang mengancam sendirian, hubungi orang tepercaya, hubungi polisi/layanan darurat bila ancaman bersifat langsung), dan tombol **Keluar Cepat** (pindah ke situs netral).
- Isi halaman berasal dari **file konfigurasi statis** (`src/config/help-resources.ts`) sehingga tetap tampil walau database bermasalah.
- Di `/status/[kode]`, tombol "Saya mengalami ancaman" meminta konfirmasi, lalu menaikkan `protection_level` laporan menjadi `ancaman` dan menampilkan panel bantuan.
- Tidak ada modal "apakah Anda diancam?" sesaat setelah submit; ancaman biasanya muncul setelah pelaporan, bukan saat itu juga.
- Isian nomor/kontak yang belum diverifikasi diberi penanda `TODO_VERIFY`. Agent **dilarang** mengisi nomor sendiri.

### F5. Dashboard Admin
Rute: `/admin/login`, `/admin`, `/admin/laporan/[id]`

Selesai jika:
- Login dengan satu password dari environment variable. Semua rute `/admin/*` terlindungi di sisi server. Tidak ada tautan admin di navigasi atau footer publik.
- Daftar laporan terurut: `ancaman` dulu, lalu `khawatir`, lalu terbaru. Ada filter status.
- Halaman detail menampilkan judul, instansi, jenis dugaan, kronologi, kontak (jika ada), dokumen terkait, dan level perlindungan.
- Admin bisa memajukan status **satu tahap ke depan** (tanpa melompat, tanpa mundur) dengan catatan singkat yang aman dibaca publik. Saat memilih "Diteruskan", admin memilih lembaga tujuan (lihat aturan routing di bagian 8). Penerusan ini **simulasi**: hanya mencatat status, tidak mengirim apa pun ke lembaga mana pun.
- Admin tidak dapat mengubah atau menghapus isi laporan.

### F6. Halaman Informasi
- **Beranda** (`/`): hero, ringkasan alur 4 langkah (lihat dokumen → buat laporan → kirim → pantau), tombol ke Transparansi dan Pengawasan.
- **Tentang** (`/tentang`): penjelasan 3 tahap STP2KI dan batas cakupan prototipe, kaitan singkat dengan sila ke-2 dan ke-5 Pancasila, serta disclaimer prototipe.
- Navigasi global: Beranda, Transparansi, Pengawasan, Tentang, Butuh Bantuan?.

## 5. Scope MVP (Boleh dikerjakan)

- Browsing dokumen tanpa login; form laporan tanpa login.
- Database Postgres, seed script dokumen dummy, file PDF dummy di `public/dokumen/`.
- Login admin sederhana (satu password) hanya untuk `/admin`.
- UI responsif berbahasa Indonesia, gaya mengikuti gambar referensi.
- Deploy ke Vercel.

## 6. Non-Goals (Dilarang dikerjakan)

- Registrasi/login pengguna umum, akun pelapor, OAuth.
- Upload dokumen oleh admin lewat UI (dokumen cukup lewat seed script).
- Upload file bukti oleh pelapor (rujukan bukti hanya dokumen dari portal).
- Pengiriman nyata ke KPK/Ombudsman/Kejaksaan/Polri atau API lembaga mana pun.
- Notifikasi lewat Telegram/LINE/email/WhatsApp yang memuat isi laporan atau kontak.
- Menampilkan laporan individual ke publik, komentar publik, forum, atau fitur menyebut nama terduga pelaku.
- Fitur tahap 3 (perampasan aset, sanksi, pencabutan jabatan, sanksi sosial), termasuk dashboard hasil pemulihan aset.
- Dashboard analitik, grafik anggaran, chatbot AI, aplikasi mobile native, multi-bahasa.
- Integrasi pelacakan/analytics pihak ketiga.

## 7. Model Data

Tipe konseptual; nama kolom `snake_case`.

**documents**: `id` (uuid), `title`, `agency`, `year` (int), `category` (`barang`|`konstruksi`|`jasa`), `amount_idr` (bigint), `description`, `file_url`, `created_at`.

**reports**: `id` (uuid), `code_hash` (unik; SHA-256 dari kode lacak), `title`, `agency_reported`, `issue_type` (`administrasi`|`pidana`|`tidak_yakin`), `narrative` (maks 1000), `contact` (nullable), `status` (`diterima`|`verifikasi_awal`|`diteruskan`|`hasil_penanganan`), `target_institution` (nullable: `ombudsman_ri`|`kpk`|`kejaksaan`|`polri`), `protection_level` (`none`|`khawatir`|`ancaman`, default `none`), `created_at`, `updated_at`.

**report_documents**: `report_id` (FK), `document_id` (FK); kunci gabungan.

**report_events**: `id`, `report_id` (FK), `status`, `public_note` (nullable, aman dibaca publik), `created_at`. Satu baris dibuat setiap status tercapai (termasuk `diterima` saat laporan dibuat). Dipakai untuk linimasa di F3.

**Kode lacak:** `STP2KI-` + 10 karakter acak dari alfabet tanpa karakter membingungkan (tanpa `0 O 1 I L`), dibuat dengan `crypto.randomBytes`. Hanya hash-nya yang disimpan; kode asli hanya ditampilkan sekali saat submit. **Dilarang** memakai nomor berurutan.

Bantuan (hotline/panduan) **bukan tabel**; disimpan di `src/config/help-resources.ts`.

## 8. Aturan Bisnis

**Transisi status:** `diterima` → `verifikasi_awal` → `diteruskan` → `hasil_penanganan`. Hanya maju satu langkah; `hasil_penanganan` final.

**Routing lembaga (saran, admin yang memutuskan saat "Diteruskan"):**
- `administrasi` → Ombudsman RI
- `pidana` → KPK, Kejaksaan, atau Polri (dipilih admin)
- `tidak_yakin` → ditentukan admin saat verifikasi awal

**Prioritas perlindungan:** `ancaman` > `khawatir` > `none` untuk urutan di dashboard admin. Level perlindungan terpisah dari status penanganan; keduanya tidak boleh saling menimpa.

## 9. Urutan Pengerjaan (satu tahap per sesi, berhenti dan lapor tiap selesai)

0. **Setup**: Next.js + Tailwind + koneksi database + layout (banner prototipe, navigasi, gaya merah sesuai gambar). Belum ada fitur.
1. **Skema DB & seed**: tabel di bagian 7, seed ≥8 dokumen dummy, PDF dummy.
2. **F1** Transparansi.
3. **F2** Form 3 langkah + kode lacak + layar sukses.
4. **F3** Halaman status.
5. **F4** Bantuan & perlindungan.
6. **F5** Admin.
7. **F6** Beranda & Tentang, lalu perapian responsif dan deploy.

## 10. Kriteria MVP Selesai (skenario demo)

1. Buka Beranda → Transparansi → cari "komputer", filter tahun 2024 → buka detail → klik **Laporkan Kejanggalan**.
2. Form terbuka dengan dokumen terpilih → isi 3 langkah → kirim → muncul kode lacak.
3. Buka `/status`, masukkan kode → linimasa menunjukkan "Laporan diterima".
4. Login `/admin` → laporan muncul → majukan ke "Verifikasi awal" lalu "Diteruskan" (pilih lembaga) → status publik ikut berubah.
5. Kembali ke status → klik "Saya mengalami ancaman" → panel bantuan tampil → laporan naik ke atas daftar admin.
6. Tidak ada isi laporan atau kontak yang terlihat di halaman publik mana pun.

## 11. Hal yang Harus Diisi Tim (bukan tugas agent)

- Kontak dan nomor resmi untuk `help-resources.ts` (cek situs resmi LPSK, Ombudsman RI, KPK).
- Password admin dan `SESSION_SECRET` di environment Vercel.
- Daftar instansi/dokumen dummy tambahan bila ingin lebih beragam.

# Peta Fitur & Alur Layar — STP2KI

Acuan visual: `docs/referensi-alur-stp2ki.png`. Detail kriteria ada di `docs/PRD.md`.

## 1. Navigasi Global

Beranda · Transparansi · Pengawasan · Tentang · **Butuh Bantuan?**
Banner prototipe tampil di semua halaman. Tidak ada tautan admin di navigasi publik.

## 2. Alur Pelapor (Publik)

```mermaid
flowchart TD
  start(["Buka Beranda"]):::terminal
  trans["Transparansi: cari & filter dokumen"]
  detail["Detail dokumen + preview PDF"]
  report_btn["Laporkan Kejanggalan"]
  pengawasan["Pengawasan: Buat Laporan"]

  subgraph FORM["Formulir Pengaduan (3 langkah)"]
    s1["1. Isi Laporan"]
    s2["2. Dokumen Pendukung (wajib min. 1)"]
    s3["3. Tinjau & Kirim"]
    s1 --> s2 --> s3
  end

  safe{"Centang: merasa tidak aman?"}:::decision
  help_panel["Tampilkan panel Bantuan"]
  success(["Laporan terkirim + kode lacak"]):::terminal
  status_page["Status Laporan: linimasa 4 tahap"]
  threat_btn["Tombol: Saya mengalami ancaman"]
  help_page["Halaman Bantuan"]

  start --> trans --> detail --> report_btn --> s1
  start --> pengawasan --> s1
  s3 --> safe
  safe -->|Ya| help_panel --> success
  safe -->|Tidak| success
  success --> status_page
  status_page --> threat_btn --> help_page

  classDef terminal fill:#b91c1c,stroke:#7f1d1d,color:#ffffff,stroke-width:2px;
  classDef decision fill:#fdecea,stroke:#e0605c,color:#1f2421,stroke-width:2px;
```

## 3. Siklus Status Laporan

```mermaid
stateDiagram-v2
  [*] --> diterima: laporan dikirim
  diterima --> verifikasi_awal: admin
  verifikasi_awal --> diteruskan: admin pilih lembaga (simulasi)
  diteruskan --> hasil_penanganan: admin
  hasil_penanganan --> [*]
```
Hanya maju satu tahap. `protection_level` (`none` / `khawatir` / `ancaman`) berjalan terpisah dan tidak mengubah status penanganan.

## 4. Alur Admin

```mermaid
flowchart LR
  login["/admin/login"] --> list["Daftar laporan (ancaman dulu)"]
  list --> detail["Detail laporan"]
  detail --> advance["Majukan status + catatan publik"]
  advance --> list
```

## 5. Daftar Halaman

| Rute | Isi | Fitur |
|---|---|---|
| `/` | Hero + ringkasan alur 4 langkah | F6 |
| `/transparansi` | Daftar dokumen, pencarian, filter | F1 |
| `/transparansi/[id]` | Detail + preview PDF + Laporkan Kejanggalan | F1 |
| `/pengawasan` | Penjelasan + mulai laporan | F2 |
| `/pengawasan/lapor` | Form 3 langkah (`?dokumen=<id>` opsional) | F2 |
| `/status` | Input kode lacak | F3 |
| `/status/[kode]` | Linimasa status + tombol ancaman | F3, F4 |
| `/bantuan` | Panduan, lembaga, Keluar Cepat | F4 |
| `/tentang` | Penjelasan STP2KI + disclaimer | F6 |
| `/admin/login`, `/admin`, `/admin/laporan/[id]` | Dashboard admin | F5 |

# Design System Master File — STP2KI

> **LOGIC:** When building a specific page, first check `design-system/stp2ki/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** STP2KI (Portal Transparansi & Pengawasan — Prototipe)
**Generated:** 2026-12-09
**Pipeline:** `ui-ux-pro-max` (`Accessible & Ethical` + `Minimal Single Column`) + `better-layout` + `better-typography` + `better-ui` + `better-motion` + `better-interface`
**Visual Reference:** `architecture.md` §7 (Merah Tua, latar putih/abu muda, kartu bersudut membulat, logo teks "STP2KI", badge kategori berwarna lembut, tombol utama merah, linimasa status vertikal) & `feature-map.md`.
**Token files:** `tokens.json` (W3C Design Tokens), `tokens.css` (`:root` custom properties).

---

## Global Rules

### 1. Color Palette (Gaya Visual Merah Tua & High Contrast)

Semua pasangan teks/latar memenuhi rasio kontras minimal **4.5:1** (WCAG AA), dan border input memenuhi minimal **3:1** non-text contrast. Jangan menggunakan warna hex acak di luar token ini.

| Role | Hex | CSS Variable | Contrast / Usage |
|------|-----|--------------|------------------|
| Primary (Merah Tua) | `#991B1B` | `--color-primary` | Tombol utama, aksen brand, banner prototipe (`8.31:1` vs putih) |
| Primary Hover | `#7F1D1D` | `--color-primary-hover` | Hover tombol utama, penekanan banner/border aktif (`10.02:1` vs putih) |
| On Primary | `#FFFFFF` | `--color-on-primary` | Teks di atas warna primary |
| Secondary | `#27272A` | `--color-secondary` | Tombol sekunder, badge netral |
| On Secondary | `#FFFFFF` | `--color-on-secondary` | Teks di atas warna secondary |
| Accent / CTA | `#B91C1C` | `--color-accent` | CTA penting, indikator aktif linimasa (`6.47:1` vs putih) |
| On Accent | `#FFFFFF` | `--color-on-accent` | Teks di atas warna accent |
| Accent Soft | `#FDECEA` | `--color-accent-soft` | Latar panel peringatan/bantuan/step aktif |
| Accent Soft Foreground | `#7F1D1D` | `--color-accent-soft-foreground` | Teks di atas `accent-soft` |
| Background | `#F8F7F6` | `--color-background` | Latar halaman abu muda hangat |
| Foreground | `#18181B` | `--color-foreground` | Teks utama (`16.56:1` vs background) |
| Card | `#FFFFFF` | `--color-card` | Permukaan kartu utama |
| Card Foreground | `#18181B` | `--color-card-foreground` | Teks dalam kartu |
| Muted | `#F4F4F5` | `--color-muted` | Permukaan sekunder / state disabled / header tabel |
| Muted Foreground | `#52525B` | `--color-muted-foreground` | Teks deskriptif & metadata (`7.22:1` vs bg, `7.73:1` vs card) |
| Border | `#E4E4E7` | `--color-border` | Pembatas kartu, divider, separator |
| Input Border | `#71717A` | `--color-input-border` | Batas input form (`4.83:1` vs putih, lolos 3:1 non-text) |
| Destructive | `#B91C1C` | `--color-destructive` | Aksi destruktif / error validasi |
| On Destructive | `#FFFFFF` | `--color-on-destructive` | Teks di atas destructive |
| Ring | `#991B1B` | `--color-ring` | Focus ring keyboard (`focus-visible`) |

#### Category & Status Badges (Lembut, Tetap Kontras ≥ 4.5:1)

| Badge | Background | Text | Ratio | Usage |
|-------|------------|------|-------|-------|
| Kategori: Barang | `#EFF6FF` | `#1E40AF` | `8.01:1` | Dokumen pengadaan barang |
| Kategori: Konstruksi | `#FEF3C7` | `#92400E` | `6.37:1` | Dokumen pekerjaan konstruksi |
| Kategori: Jasa | `#ECFDF5` | `#065F46` | `7.29:1` | Dokumen pengadaan jasa |
| Status: Diterima | `#F4F4F5` | `#27272A` | `13.4:1` | Tahap 1 linimasa |
| Status: Verifikasi Awal | `#FEF3C7` | `#92400E` | `6.37:1` | Tahap 2 linimasa |
| Status: Diteruskan | `#EFF6FF` | `#1E40AF` | `8.01:1` | Tahap 3 linimasa |
| Status: Hasil Penanganan | `#ECFDF5` | `#065F46` | `7.29:1` | Tahap 4 linimasa (final) |
| Perlindungan: Khawatir / Ancaman | `#FDECEA` | `#991B1B` | `7.27:1` | Penanda prioritas admin & panel bantuan |

---

### 2. Typography (`better-typography`)

- **Display / Heading Font:** `Newsreader` (serif editorial berwibawa untuk `h1` dan `h2` utama, via `next/font/google`, weights `600`, `700`), fallback `Georgia, serif`.
- **Body / UI Font:** `Atkinson Hyperlegible` (via `next/font/google` di `src/app/layout.tsx`, weights `400`, `700`), fallback `system-ui, sans-serif`.
- **Root Smoothing:** Terapkan `antialiased` hanya sekali pada root (`<body>`), jangan per komponen.
- **Type Scale & Line-Height (unitless):**
  - Hero / H1 (`2rem`–`2.5rem` / `32px`–`40px`): weight `700`, line-height `1.2`, letter-spacing `-0.02em`, `text-wrap: balance`.
  - Section / H2 (`1.5rem` / `24px`): weight `700`, line-height `1.25`, letter-spacing `-0.01em`, `text-wrap: balance`.
  - Card Title / H3 (`1.125rem` / `18px`): weight `700`, line-height `1.3`.
  - Body (`1rem` / `16px`): weight `400`, line-height `1.5`, `text-wrap: pretty`, max measure `65ch` untuk teks panjang.
  - UI / Metadata (`0.875rem` / `14px`): weight `400` atau `700` (jangan pernah di bawah `400` untuk teks < 18px).
  - Caption / Overline (`0.8125rem` / `13px`): weight `700` jika uppercase (`letter-spacing: 0.05em`).
- **Tabular Numbers:** Wajib `tabular-nums` pada nominal anggaran (`Rp ...`), tahun, penghitung karakter (`0/1000`), dan tanggal/jam linimasa.
- **Mobile Input Floor:** Semua `<input>`, `<select>`, dan `<textarea>` memakai minimal `16px` (`text-base sm:text-sm` atau `text-base`) di layar mobile agar iOS Safari tidak zoom otomatis.
- **Overflow Safety:** Terapkan `overflow-wrap: break-word` pada judul dokumen/laporan panjang dan `min-width: 0` pada flex child yang berisi teks.

---

### 3. Layout & Spacing (`better-layout`)

- **Max Container:** `max-w-6xl mx-auto px-4 sm:px-6` (lebar konten konsisten di semua halaman, garis tepi sejajar antara banner, navbar, konten, dan footer).
- **Group with Space:** Jarak antar grup ≥ 2× jarak di dalam grup (misal `gap-3` / `12px` di dalam grup field, `gap-6` / `24px` antar bagian form).
- **Flex/Grid Guards:**
  - Gunakan `minmax(0, 1fr)` pada kolom grid CSS yang menampung teks panjang atau tabel.
  - Gunakan `min-w-0` pada flex child teks dan `shrink-0` pada ikon SVG, badge, atau lingkaran linimasa.
- **Sticky Chrome Safety:** Jika header navigasi dibuat `sticky`, pasang `scroll-padding-top` pada `html` sesuai tinggi banner + navbar agar anchor link & fokus keyboard tidak tertutup.
- **Touch Targets & Clearance:** Semua tombol, link navigasi, checkbox, dan kontrol interaktif minimal `44×44px` hit area (atau `min-h-11`), dengan jarak antar kontrol bersebelahan ≥ `8px`–`12px`.
- **Satu Aksi Utama per Tampilan:** Setiap layar memiliki satu tombol aksi primer berwarna merah tua (`--color-primary`); aksi sekunder memakai outline/ghost yang jelas berbeda dari teks statis.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Jarak ikon & teks mikro |
| `--space-sm` | `8px` / `0.5rem` | Gap dalam chip/badge, antar item rapat |
| `--space-md` | `16px` / `1rem` | Padding standar kontrol & gap dalam grup |
| `--space-lg` | `24px` / `1.5rem` | Padding kartu (`p-6`), jarak antar grup |
| `--space-xl` | `32px` / `2rem` | Jarak antar bagian halaman |
| `--space-2xl` | `48px` / `3rem` | Margin section utama |

---

### 4. Surfaces, Radius & Icons (`better-ui`)

- **Concentric Border Radius:**
  - Kartu utama: `rounded-2xl` (`16px`) dengan padding `p-6` (`24px`).
  - Elemen nested di dalam padding `16px`: `rounded-lg` (`8px`).
  - Tombol & input: `rounded-lg` (`8px`).
  - Badge kategori/status: `rounded-full` (`9999px`) dengan `whitespace-nowrap`.
- **Elevation vs Structure:**
  - Kartu menggunakan kombinasi border tipis `1px solid var(--color-border)` + `var(--shadow-sm)` atau `var(--shadow-md)` (hindari shadow tebal berlebihan).
  - Input form selalu memakai border eksplisit `1px solid var(--color-input-border)` agar batas input jelas (≥ 3:1).
- **Icons:**
  - Gunakan satu set ikon SVG konsisten (inline SVG bergaya Lucide/Heroicons, `strokeWidth={1.75}` atau `2`, `currentColor`, `aria-hidden="true"` untuk ikon dekoratif).
  - **Dilarang keras** menggunakan emoji sebagai ikon UI.
- **Hover Gating:** Efek `:hover` hanya diterapkan untuk pointer yang mendukung hover (Tailwind v4 `hover:` sudah otomatis membungkus dengan `@media (hover: hover)`).

---

### 5. Motion & Interaction (`better-motion`)

- **Prinsip:** Tenang, cepat, dan fungsional (portal sipil/pelaporan, bukan situs hiburan).
- **Transitions:**
  - Jangan pernah memakai `transition-all`. Sebutkan properti spesifik: `transition-[background-color,border-color,color,transform,opacity]`.
  - Durasi: `150ms` untuk tombol, link, dan state hover; `200ms` untuk panel disclosure/accordion.
  - Easing: `cubic-bezier(0.2, 0, 0, 1)` (`ease-out`).
- **Press Feedback:** Tombol interaktif aktif menggunakan `active:scale-[0.98]` (kecuali `:disabled`).
- **Reduced Motion:** Wajib ada global `@media (prefers-reduced-motion: reduce)` di `globals.css` yang menonaktifkan durasi transisi/animasi pergerakan.
- **Static State Cue:** Perubahan state (step aktif, status linimasa, error validasi) selalu menyertakan warna, ikon SVG, dan label teks — tidak pernah mengandalkan animasi atau warna saja.

---

### 6. Component Specs (Acuan Implementasi)

- **Banner Prototipe Permanen (Wajib di semua halaman, termasuk `/admin`):**
  - Latar `#7F1D1D` (merah sangat tua) dengan teks `#FFFFFF` (`10.02:1`), teks: *"Prototipe untuk tugas Pendidikan Kewarganegaraan. Jangan masukkan data pribadi atau laporan nyata."*
- **Navigasi Global:**
  - Logo teks: **STP2KI** (ikon perisai SVG sederhana + teks tebal).
  - Link publik: `Beranda` (`/`), `Transparansi` (`/transparansi`), `Pengawasan` (`/pengawasan`), `Tentang` (`/tentang`), dan item menonjol `Butuh Bantuan?` (`/bantuan`).
  - **Tidak ada** tautan `/admin` di navigasi maupun footer publik.
  - Menu mobile memakai drawer/panel lipat yang mudah diakses keyboard dengan tombol toggle berlabel `aria-expanded` dan `aria-label`.
- **Tombol:**
  - Primary: `bg-[#991B1B] hover:bg-[#7F1D1D] text-white font-bold px-5 py-2.5 min-h-[44px] rounded-lg`
  - Secondary: `bg-white hover:bg-[#F4F4F5] text-[#18181B] border border-[#71717A] font-bold px-5 py-2.5 min-h-[44px] rounded-lg`
  - Focus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2`
- **Form & Validasi:**
  - Label selalu terlihat di atas input (bukan hanya placeholder).
  - Tampilkan pesan error inline di bawah field dan ringkasan error yang dapat difokuskan (`role="alert"`) di atas form saat submit gagal.
  - Nilai form dipertahankan saat error server/validasi terjadi.

---

## Anti-Patterns (Do NOT Use)

- ❌ Emoji sebagai ikon UI (gunakan SVG).
- ❌ Warna hex ad-hoc di komponen di luar palet `MASTER.md`.
- ❌ `transition-all` atau animasi berat yang mengabaikan `prefers-reduced-motion`.
- ❌ Kontras teks < 4.5:1 atau batas input < 3:1.
- ❌ Menghilangkan focus ring (`outline-none` tanpa `focus-visible:ring-*`).
- ❌ Bahasa menuduh ("pelaku", "koruptor"); selalu gunakan "dugaan", "kejanggalan".
- ❌ Tautan `/admin` atau informasi laporan/kontak di UI publik.

---

## Pre-Delivery Checklist (`better-interface`)

- [ ] Kontras warna ≥ 4.5:1 untuk teks dan ≥ 3:1 untuk kontrol/border input.
- [ ] Semua kontrol interaktif punya `focus-visible` ring, accessible name, dan min hit target `44×44px`.
- [ ] Tidak ada horizontal scroll di `320px` / `375px`, `768px`, `1024px`, `1440px`, maupun zoom `200%`.
- [ ] Typography mengikuti skala, `tabular-nums` pada angka/Rp/tanggal, input ≥ `16px` di mobile.
- [ ] Semua ikon SVG seragam (`currentColor`, `aria-hidden` bila dekoratif), tanpa emoji.
- [ ] `prefers-reduced-motion` dihormati dan tidak ada `transition-all`.
- [ ] Banner prototipe tampil di setiap halaman termasuk admin.

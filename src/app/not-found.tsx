import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <p className="text-sm font-bold text-[#991B1B]">
          404 • Halaman Tidak Ditemukan
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] leading-[1.25] text-balance">
          Halaman yang Anda cari tidak ditemukan
        </h1>
        <p className="text-base text-[#52525B] text-pretty">
          Periksa kembali alamat URL atau gunakan navigasi untuk membuka Portal Transparansi, Pengawasan, atau Beranda.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/transparansi"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Buka Transparansi
          </Link>
        </div>
      </div>
    </div>
  );
}

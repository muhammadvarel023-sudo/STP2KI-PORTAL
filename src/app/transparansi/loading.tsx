export default function TransparansiLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat daftar dokumen transparansi"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8"
    >
      <div className="space-y-3 max-w-2xl">
        <div className="h-4 w-40 rounded bg-[#E4E4E7] animate-pulse" />
        <div className="h-9 w-80 max-w-full rounded bg-[#E4E4E7] animate-pulse" />
        <div className="h-5 w-full rounded bg-[#E4E4E7] animate-pulse" />
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 h-36 animate-pulse" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E4E4E7] rounded-2xl p-6 h-52 animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

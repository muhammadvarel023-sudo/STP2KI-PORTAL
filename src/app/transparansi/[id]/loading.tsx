export default function DocumentDetailLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Memuat detail dokumen"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6"
    >
      <div className="h-5 w-48 rounded bg-[#E4E4E7] animate-pulse" />
      <div className="bg-white border border-[#E4E4E7] rounded-2xl p-8 h-72 animate-pulse" />
      <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 h-96 animate-pulse" />
    </div>
  );
}

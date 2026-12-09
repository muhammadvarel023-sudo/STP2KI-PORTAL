export function PrototypeBanner() {
  return (
    <div
      role="region"
      aria-label="Pemberitahuan prototipe"
      className="bg-[#7F1D1D] text-white border-b border-[#991B1B]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-start sm:items-center gap-2.5 text-sm leading-snug">
        <svg
          className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#FDECEA]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="min-w-0 font-normal">
          Prototipe untuk tugas Pendidikan Kewarganegaraan. Jangan masukkan data pribadi atau laporan nyata.
        </p>
      </div>
    </div>
  );
}

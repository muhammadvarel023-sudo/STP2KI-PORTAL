"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { normalizeReportCode } from "@/lib/report-code";

export function StatusLookupForm({ initialCode = "" }: { initialCode?: string }) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = normalizeReportCode(code);
    if (!cleaned) {
      setError("Masukkan kode lacak terlebih dahulu.");
      return;
    }
    setError(null);
    router.push(`/status/${encodeURIComponent(cleaned)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="tracking-code-input"
          className="block text-sm font-bold text-[#18181B]"
        >
          Kode Lacak Laporan
        </label>
        <p className="text-xs text-[#52525B]">
          Masukkan kode berformat <span className="font-mono font-bold">STP2KI-XXXXXXXXXX</span> yang Anda terima saat mengirim laporan.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="tracking-code-input"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Contoh: STP2KI-K8M4P2R9TX"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-white font-mono text-base sm:text-sm text-[#18181B] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Cek Status
          </button>
        </div>
        {error && (
          <p role="alert" className="text-xs font-bold text-[#B91C1C]">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

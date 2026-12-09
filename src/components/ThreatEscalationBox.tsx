"use client";

import { useState } from "react";
import type { ProtectionLevel } from "@/lib/schema";
import { reportThreatAction } from "@/server/actions";
import { HelpResourcesPanel } from "./HelpResourcesPanel";

interface ThreatEscalationBoxProps {
  code: string;
  initialProtectionLevel: ProtectionLevel;
}

export function ThreatEscalationBox({
  code,
  initialProtectionLevel,
}: ThreatEscalationBoxProps) {
  const [protectionLevel, setProtectionLevel] = useState<ProtectionLevel>(
    initialProtectionLevel,
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirmThreat() {
    setLoading(true);
    setError(null);
    try {
      const res = await reportThreatAction({ code, confirmed: true });
      if (!res.ok) {
        setError(res.errorMessage ?? "Gagal menaikkan status perlindungan.");
        return;
      }
      setProtectionLevel("ancaman");
      setConfirmOpen(false);
    } catch {
      setError("Terjadi kendala jaringan. Anda tetap dapat melihat panduan bantuan di halaman Bantuan.");
    } finally {
      setLoading(false);
    }
  }

  if (protectionLevel === "ancaman") {
    return (
      <div className="space-y-6">
        <div
          role="status"
          className="bg-[#FDECEA] border border-[#991B1B] rounded-2xl p-5 text-[#7F1D1D] space-y-1.5"
        >
          <p className="text-sm font-bold">
            Status Perlindungan Prioritas Aktif (Ancaman)
          </p>
          <p className="text-sm leading-relaxed">
            Laporan ini telah ditandai dengan prioritas perlindungan tinggi agar verifikator mendahulukan peninjauannya. Gunakan panduan berikut untuk menjaga keselamatan Anda.
          </p>
        </div>

        <HelpResourcesPanel
          heading="Bantuan Darurat & Perlindungan Pelapor"
          intro="Ikuti langkah awal perlindungan diri dan rujuk lembaga resmi di bawah ini."
        />
      </div>
    );
  }

  return (
    <section
      aria-label="Opsi perlindungan pelapor"
      className="bg-white border border-[#E4E4E7] rounded-2xl p-6 shadow-sm space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <h2 className="text-base font-bold text-[#18181B]">
            Mengalami intimidasi atau ancaman terkait laporan ini?
          </h2>
          <p className="text-sm text-[#52525B]">
            Jika Anda menghadapi tekanan atau ancaman setelah melapor, naikkan level perlindungan laporan ini dan buka panduan bantuan cepat.
          </p>
        </div>

        {!confirmOpen && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Saya mengalami ancaman
          </button>
        )}
      </div>

      {confirmOpen && (
        <div
          role="region"
          aria-label="Konfirmasi pelaporan ancaman"
          className="rounded-xl border border-[#991B1B]/40 bg-[#FDECEA] p-4 sm:p-5 space-y-4"
        >
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#7F1D1D]">
              Konfirmasi Peningkatan Level Perlindungan
            </p>
            <p className="text-sm text-[#7F1D1D]/90 leading-relaxed">
              Tindakan ini akan menandai laporan Anda sebagai prioritas ancaman di sistem admin dan menampilkan panel bantuan serta tombol Keluar Cepat. Lanjutkan?
            </p>
          </div>

          {error && (
            <p role="alert" className="text-xs font-bold text-[#991B1B]">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={handleConfirmThreat}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-60 text-white text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              {loading ? "Memproses..." : "Ya, Aktifkan Perlindungan Ancaman"}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => setConfirmOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#71717A] bg-white hover:bg-[#F4F4F5] text-sm font-bold text-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

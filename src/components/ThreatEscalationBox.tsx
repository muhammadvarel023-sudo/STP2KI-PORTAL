"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!confirmOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !loading) {
        setConfirmOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirmOpen, loading]);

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
      setError(
        "Terjadi kendala jaringan. Anda tetap dapat melihat panduan bantuan di halaman Bantuan.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (protectionLevel === "ancaman") {
    return (
      <div className="space-y-6 animate-step-enter">
        <div
          role="status"
          className="surface-card border-l-4 border-l-[#991B1B] bg-[#FDECEA] rounded-2xl p-5 text-[#7F1D1D] space-y-1.5"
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
    <>
      <section
        aria-label="Opsi perlindungan pelapor"
        className="surface-card rounded-2xl p-6 space-y-4"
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

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            Saya mengalami ancaman
          </button>
        </div>
      </section>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-xs animate-backdrop-enter"
          onClick={() => {
            if (!loading) setConfirmOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="threat-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="surface-floating animate-modal-enter rounded-2xl p-6 sm:p-8 max-w-lg w-full space-y-5"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full bg-[#FDECEA] text-[#7F1D1D] px-3 py-1 text-xs font-bold">
                Konfirmasi Perlindungan
              </span>
              <h3
                id="threat-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#18181B]"
              >
                Aktifkan Status Prioritas Ancaman?
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                Tindakan ini akan menandai laporan Anda sebagai prioritas ancaman di sistem verifikator serta menampilkan panel bantuan darurat dan tombol Keluar Cepat.
              </p>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-[#FDECEA] border border-[#991B1B]/40 px-3.5 py-2.5 text-xs font-bold text-[#7F1D1D]"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={loading}
                onClick={() => setConfirmOpen(false)}
                className="btn-tactile-secondary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={handleConfirmThreat}
                className="btn-tactile-primary w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-bold disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
              >
                {loading ? "Memproses..." : "Ya, Aktifkan Perlindungan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

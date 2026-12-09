import {
  HELP_INSTITUTIONS,
  SELF_PROTECTION_STEPS,
} from "@/config/help-resources";
import { QuickExitButton } from "./QuickExitButton";

interface HelpResourcesPanelProps {
  heading?: string;
  intro?: string;
  showQuickExit?: boolean;
}

function formatInstitutionContact(value: string): string {
  return value === "TODO_VERIFY" ? "Dalam verifikasi tim" : value;
}

export function HelpResourcesPanel({
  heading = "Jalur Bantuan & Perlindungan Pelapor",
  intro = "Jika Anda merasa tidak aman atau menghadapi tekanan setelah menyampaikan dugaan kejanggalan, ikuti langkah perlindungan diri berikut dan hubungi lembaga resmi yang relevan.",
  showQuickExit = true,
}: HelpResourcesPanelProps) {
  return (
    <section
      aria-label="Informasi bantuan dan perlindungan pelapor"
      className="bg-white border border-[#E4E4E7] border-l-4 border-l-[#991B1B] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-bold text-[#991B1B]">
            Perlindungan &amp; Keselamatan
          </p>
          <h2 className="font-display text-2xl font-bold text-[#18181B] leading-snug text-balance">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed text-pretty">
            {intro}
          </p>
        </div>

        {showQuickExit && <QuickExitButton className="shrink-0" />}
      </div>

      {/* Langkah Awal Perlindungan Diri */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-[#18181B]">
          Langkah Awal Perlindungan Diri
        </h3>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SELF_PROTECTION_STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-xl border border-[#E4E4E7] bg-[#F8F7F6] p-4 flex items-start gap-3"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#991B1B] text-white text-sm font-bold shrink-0 tabular-nums">
                {item.step}
              </span>
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-bold text-[#18181B]">{item.title}</p>
                <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Lembaga Terkait */}
      <div className="space-y-3 pt-2 border-t border-[#E4E4E7]">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[#18181B]">
            Lembaga yang Relevan
          </h3>
          <p className="text-xs text-[#52525B]">
            Saluran kontak resmi bertanda &ldquo;Dalam verifikasi tim&rdquo; sedang dilengkapi dan diverifikasi langsung dari situs resmi masing-masing lembaga.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HELP_INSTITUTIONS.map((inst) => (
            <article
              key={inst.id}
              className="rounded-xl border border-[#E4E4E7] bg-white p-4 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-[#18181B] leading-snug">
                  {inst.name}
                </h4>
                <p className="text-xs font-bold text-[#991B1B]">{inst.role}</p>
                <p className="text-sm text-[#52525B] leading-relaxed text-pretty">
                  {inst.scope}
                </p>
              </div>

              <dl className="pt-2 border-t border-[#F4F4F5] space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#52525B]">Hotline:</dt>
                  <dd className="font-bold text-[#7F1D1D] bg-[#FDECEA] px-2.5 py-0.5 rounded-full">
                    {formatInstitutionContact(inst.hotline)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#52525B]">Situs resmi:</dt>
                  <dd className="font-bold text-[#7F1D1D] bg-[#FDECEA] px-2.5 py-0.5 rounded-full">
                    {formatInstitutionContact(inst.website)}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

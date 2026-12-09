"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  CATEGORY_BADGE_STYLES,
  CATEGORY_LABELS,
  formatRupiah,
} from "@/lib/format";
import type { DocumentCategory } from "@/lib/schema";

interface SpotlightDocumentCardProps {
  id: string;
  title: string;
  agency: string;
  year: number;
  category: DocumentCategory;
  amountIdr: number;
  description: string;
}

export function SpotlightDocumentCard({
  id,
  title,
  agency,
  year,
  category,
  amountIdr,
  description,
}: SpotlightDocumentCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <Link
      ref={cardRef}
      href={`/transparansi/${id}`}
      onMouseMove={handleMouseMove}
      className="group relative surface-card surface-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5 min-w-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
    >
      {/* Subtle Spotlight Glow Overlay on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out"
        style={{
          background:
            "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(153, 27, 27, 0.065), transparent 70%)",
        }}
      />

      <div className="relative space-y-3 min-w-0">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 ${CATEGORY_BADGE_STYLES[category]}`}
          >
            {CATEGORY_LABELS[category]}
          </span>
          <span className="text-xs font-bold text-[#52525B] tabular-nums bg-[#FAF8F6] border border-[#18181B]/10 rounded-full px-2.5 py-0.5">
            Tahun {year}
          </span>
        </div>

        <h2 className="text-lg font-bold text-[#18181B] group-hover:text-[#991B1B] transition-colors duration-150 ease-out leading-snug break-words">
          {title}
        </h2>

        <p className="text-sm text-[#52525B] line-clamp-2 text-pretty">
          {description}
        </p>
      </div>

      <div className="relative surface-inset rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="text-xs text-[#52525B] truncate">{agency}</p>
          <p className="text-base sm:text-lg font-bold text-[#18181B] tabular-nums">
            {formatRupiah(amountIdr)}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#991B1B] shrink-0">
          <span>Lihat Dokumen</span>
          <svg
            className="w-4 h-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

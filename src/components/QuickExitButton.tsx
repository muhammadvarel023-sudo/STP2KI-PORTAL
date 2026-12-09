"use client";

import { QUICK_EXIT_URL } from "@/config/help-resources";

interface QuickExitButtonProps {
  className?: string;
}

export function QuickExitButton({ className = "" }: QuickExitButtonProps) {
  function handleQuickExit() {
    window.location.replace(QUICK_EXIT_URL);
  }

  return (
    <button
      type="button"
      onClick={handleQuickExit}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#27272A] hover:bg-[#18181B] text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 ${className}`}
    >
      <svg
        className="w-4 h-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
      <span>Keluar Cepat</span>
    </button>
  );
}

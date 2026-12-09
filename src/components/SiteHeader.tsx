"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/transparansi", label: "Transparansi" },
  { href: "/pengawasan", label: "Pengawasan" },
  { href: "/status", label: "Pantau Status" },
  { href: "/tentang", label: "Tentang" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] px-1 rounded-lg text-[#18181B] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#991B1B] text-white shrink-0">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="text-lg font-bold tracking-tight text-[#991B1B]">
                STP2KI
              </span>
              <span className="text-xs text-[#52525B] hidden sm:inline lg:hidden xl:inline whitespace-nowrap">
                Portal Transparansi &amp; Pengawasan
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[44px] px-3 inline-flex items-center rounded-lg text-sm font-bold whitespace-nowrap transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 ${
                    active
                      ? "bg-[#FDECEA] text-[#7F1D1D]"
                      : "text-[#18181B] hover:bg-[#F4F4F5] hover:text-[#991B1B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/bantuan"
              aria-current={isActive("/bantuan") ? "page" : undefined}
              className="ml-2 min-h-[44px] px-4 inline-flex items-center gap-2 rounded-lg text-sm font-bold whitespace-nowrap bg-[#991B1B] text-white hover:bg-[#7F1D1D] active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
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
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>Butuh Bantuan?</span>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#E4E4E7] bg-white text-[#18181B] hover:bg-[#F4F4F5] active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
          >
            {mobileOpen ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            className="lg:hidden pb-4 pt-2 border-t border-[#E4E4E7] flex flex-col gap-1.5 animate-step-enter"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[44px] px-3.5 inline-flex items-center rounded-lg text-base font-bold transition-[background-color,color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2 ${
                    active
                      ? "bg-[#FDECEA] text-[#7F1D1D]"
                      : "text-[#18181B] hover:bg-[#F4F4F5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/bantuan"
              onClick={() => setMobileOpen(false)}
              aria-current={isActive("/bantuan") ? "page" : undefined}
              className="mt-1 min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-lg text-base font-bold bg-[#991B1B] text-white hover:bg-[#7F1D1D] active:scale-[0.99] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
            >
              <span>Butuh Bantuan?</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

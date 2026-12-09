import type { DocumentCategory } from "./schema";

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function formatDateTimeIndonesia(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return "-";
  }
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date) + " WIB";
}

export const CATEGORY_LABELS: Record<DocumentCategory, string> = {
  barang: "Barang",
  konstruksi: "Konstruksi",
  jasa: "Jasa",
};

export const CATEGORY_BADGE_STYLES: Record<DocumentCategory, string> = {
  barang: "bg-[#EFF6FF] text-[#1E40AF]",
  konstruksi: "bg-[#FEF3C7] text-[#92400E]",
  jasa: "bg-[#ECFDF5] text-[#065F46]",
};

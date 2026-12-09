import { createHash, randomBytes } from "node:crypto";

/**
 * Alfabet kode lacak tanpa karakter membingungkan (tanpa 0, O, 1, I, L).
 */
export const REPORT_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const REPORT_CODE_LENGTH = 10;
export const REPORT_CODE_PREFIX = "STP2KI-";

const REPORT_CODE_PATTERN = new RegExp(
  `^STP2KI-[${REPORT_CODE_ALPHABET}]{${REPORT_CODE_LENGTH}}$`,
);

/**
 * Menormalkan input kode lacak dari pengguna sebelum divalidasi atau di-hash.
 */
export function normalizeReportCode(input: string): string {
  return input.trim().toUpperCase();
}

/**
 * Memeriksa apakah format kode lacak sesuai pola STP2KI-XXXXXXXXXX.
 */
export function isValidReportCodeFormat(input: string): boolean {
  return REPORT_CODE_PATTERN.test(normalizeReportCode(input));
}

/**
 * Menghasilkan kode lacak acak dengan crypto.randomBytes tanpa bias modulo.
 * Kode asli hanya ditampilkan sekali saat submit dan tidak pernah disimpan.
 */
export function generateReportCode(): string {
  const alphabetLen = REPORT_CODE_ALPHABET.length; // 31
  const maxUnbiasedByte = Math.floor(256 / alphabetLen) * alphabetLen; // 248
  let chars = "";

  while (chars.length < REPORT_CODE_LENGTH) {
    const buf = randomBytes(16);
    for (let i = 0; i < buf.length && chars.length < REPORT_CODE_LENGTH; i++) {
      const byte = buf[i];
      if (byte < maxUnbiasedByte) {
        chars += REPORT_CODE_ALPHABET[byte % alphabetLen];
      }
    }
  }

  return `${REPORT_CODE_PREFIX}${chars}`;
}

/**
 * Menghasilkan hash SHA-256 hex dari kode lacak untuk penyimpanan & pencarian.
 */
export function hashReportCode(code: string): string {
  return createHash("sha256").update(normalizeReportCode(code)).digest("hex");
}

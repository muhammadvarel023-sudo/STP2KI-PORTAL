import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

export const ADMIN_SESSION_COOKIE = "stp2ki_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 4; // 4 jam

function getSessionSecretBytes(): Uint8Array | null {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

/**
 * Memverifikasi password admin terhadap env ADMIN_PASSWORD secara aman (timing-safe).
 */
export function verifyAdminPassword(inputPassword: string): {
  ok: boolean;
  reason?: "not_configured" | "invalid_password";
} {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword || configuredPassword.length === 0) {
    return { ok: false, reason: "not_configured" };
  }

  const inputDigest = createHash("sha256").update(inputPassword).digest();
  const targetDigest = createHash("sha256").update(configuredPassword).digest();

  if (!timingSafeEqual(inputDigest, targetDigest)) {
    return { ok: false, reason: "invalid_password" };
  }

  return { ok: true };
}

/**
 * Menandatangani token sesi admin dengan jose (HS256).
 */
export async function signAdminSessionToken(): Promise<string> {
  const secretBytes = getSessionSecretBytes();
  if (!secretBytes) {
    throw new Error(
      "SESSION_SECRET belum dikonfigurasi atau kurang dari 32 karakter.",
    );
  }

  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(secretBytes);
}

/**
 * Memverifikasi token sesi admin dari string cookie.
 */
export async function verifyAdminSessionToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false;
  const secretBytes = getSessionSecretBytes();
  if (!secretBytes) return false;

  try {
    const { payload } = await jwtVerify(token, secretBytes, {
      algorithms: ["HS256"],
    });
    return payload.role === "admin";
  } catch {
    return false;
  }
}

/**
 * Mengecek sesi admin di server (untuk Server Component & Server Action).
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

/**
 * Menyimpan cookie sesi admin yang bertanda tangan.
 */
export async function setAdminSessionCookie(): Promise<void> {
  const token = await signAdminSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/**
 * Menghapus cookie sesi admin.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

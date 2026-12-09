"use client";

import { useActionState } from "react";
import { loginAdminAction, type AdminLoginState } from "@/server/actions";

const INITIAL_STATE: AdminLoginState = { errorMessage: null };

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAdminAction,
    INITIAL_STATE,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.errorMessage && (
        <div
          role="alert"
          className="rounded-xl bg-[#FDECEA] border border-[#991B1B] px-4 py-3 text-sm font-bold text-[#7F1D1D]"
        >
          {state.errorMessage}
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor="admin-password"
          className="block text-sm font-bold text-[#18181B]"
        >
          Password Admin
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Masukkan password admin"
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#71717A] bg-white text-base sm:text-sm text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B]"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#991B1B] hover:bg-[#7F1D1D] disabled:opacity-60 text-white text-sm font-bold active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B1B] focus-visible:ring-offset-2"
      >
        {pending ? "Memverifikasi..." : "Masuk ke Dashboard Admin"}
      </button>
    </form>
  );
}

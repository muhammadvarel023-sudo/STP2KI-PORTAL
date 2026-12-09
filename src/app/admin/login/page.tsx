import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-session";

export const metadata: Metadata = {
  title: "Login Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const authed = await isAdminAuthenticated();
  if (authed) {
    redirect("/admin");
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <section className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-bold text-[#991B1B]">
            Area Verifikator Internal
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
            Masuk Dashboard Admin
          </h1>
          <p className="text-sm text-[#52525B] text-pretty">
            Gunakan password admin dari environment server untuk meninjau laporan masuk dan memperbarui status penanganan.
          </p>
        </div>

        <AdminLoginForm />
      </section>
    </div>
  );
}

interface DatabaseNoticeProps {
  dbConfigured: boolean;
  errorMessage?: string | null;
}

export function DatabaseNotice({
  dbConfigured,
  errorMessage,
}: DatabaseNoticeProps) {
  if (dbConfigured && !errorMessage) {
    return null;
  }

  return (
    <div
      role="status"
      className="bg-[#FDECEA] border border-[#991B1B]/30 rounded-2xl p-5 text-[#7F1D1D] space-y-1.5"
    >
      <p className="text-sm font-bold">
        {!dbConfigured
          ? "Database belum terhubung di environment ini"
          : "Kendala koneksi database"}
      </p>
      <p className="text-sm leading-relaxed">
        {!dbConfigured
          ? "Untuk menampilkan data dokumen dan menyimpan laporan secara nyata, isi DATABASE_URL di .env.local lalu jalankan npm run db:push dan npm run db:seed."
          : errorMessage}
      </p>
    </div>
  );
}

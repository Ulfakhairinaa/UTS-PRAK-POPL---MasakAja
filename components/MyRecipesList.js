import Link from "next/link";

const LABEL = {
  APPROVED: "Disetujui",
  PENDING: "Menunggu review",
  REJECTED: "Ditolak",
};

const WARNA = {
  APPROVED: "text-green-700",
  PENDING: "text-amber-700",
  REJECTED: "text-red-700",
};

export default function MyRecipesList({ recipes }) {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-bold">Resep Saya</h1>
        <Link
          href="/kirim-resep"
          className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
        >
          + Kirim Resep
        </Link>
      </div>

      {recipes.length === 0 ? (
        <p className="text-gray-500">Kamu belum mengirim resep.</p>
      ) : (
        <ul className="grid gap-3">
          {recipes.map((r) => (
            <li key={r.id} className="rounded-xl border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">{r.judul}</p>
                  <p className="text-sm capitalize text-gray-500">
                    {r.kategori} · dikirim {r.tanggal}
                  </p>
                </div>
                <span className={`text-sm font-semibold ${WARNA[r.status] ?? ""}`}>
                  {LABEL[r.status] ?? r.status}
                </span>
              </div>

              {r.status === "REJECTED" && r.alasanTolak && (
                <p className="mt-2 text-sm text-red-700">
                  Alasan penolakan: {r.alasanTolak}
                </p>
              )}

              {r.status === "APPROVED" && (
                <Link
                  href={`/resep/${r.id}`}
                  className="mt-2 inline-block text-sm text-orange-600 hover:underline"
                >
                  Lihat resep
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
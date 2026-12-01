import Link from "next/link";

export default function ReviewList({ recipes }) {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-bold">Review Resep</h1>
        <Link href="/admin" className="text-sm text-orange-600 hover:underline">
          ← Panel Admin
        </Link>
      </div>

      {recipes.length === 0 ? (
        <p className="text-gray-500">Tidak ada resep yang menunggu review.</p>
      ) : (
        <ul className="grid gap-3">
          {recipes.map((r) => (
            <li key={r.id}>
              <Link
                href={`/admin/review/${r.id}`}
                className="flex items-center justify-between rounded-xl border p-4 transition hover:shadow-md"
              >
                <div>
                  <p className="font-semibold">{r.judul}</p>
                  <p className="text-sm text-gray-500">
                    Dikirim oleh {r.pengirim} · {r.tanggal}
                  </p>
                </div>
                <span className="text-sm font-semibold text-orange-600">Tinjau</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
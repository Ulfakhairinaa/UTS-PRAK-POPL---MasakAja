import Link from "next/link";

export default function ReviewDetail({
  recipe, approveAction, rejectAction, error, reason, pending,
}) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/admin/review" className="text-sm text-orange-600 hover:underline">
        ← Kembali ke daftar review
      </Link>

      {recipe.foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/uploads/${recipe.foto}`}
          alt={recipe.judul}
          className="mt-4 h-64 w-full rounded-xl object-cover"
        />
      )}

      <h1 className="mt-4 text-3xl font-bold">{recipe.judul}</h1>
      <p className="mt-1 text-sm capitalize text-gray-500">
        {recipe.kategori} · {recipe.waktuMasak} menit · {recipe.porsi} porsi
      </p>
      <p className="text-sm text-gray-500">Dikirim oleh {recipe.pengirim}</p>

      <h2 className="mt-6 text-xl font-semibold">Bahan</h2>
      <ul className="mt-2 divide-y rounded-lg border">
        {recipe.bahan.map((b) => (
          <li key={b.nama} className="flex justify-between p-3">
            <span>
              {b.nama} <span className="text-gray-500">({b.jumlah})</span>
            </span>
            <span>{b.harga}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-6 text-xl font-semibold">Langkah</h2>
      <ol className="mt-2 list-decimal space-y-2 pl-6">
        {recipe.langkah.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>

      <div className="mt-8 grid gap-6 rounded-lg border p-4">
        <form action={approveAction}>
          <button className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800">
            Setujui dan tampilkan
          </button>
        </form>

        <form action={rejectAction} className="grid gap-2">
          <label className="flex flex-col text-sm">
            Alasan penolakan
            <textarea
              name="reason"
              rows={3}
              defaultValue={reason ?? ""}
              className="mt-1 rounded border p-2"
            />
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            disabled={pending}
            className="w-fit rounded-lg bg-red-700 px-4 py-2 text-white hover:bg-red-800 disabled:opacity-60"
          >
            Tolak
          </button>
        </form>
      </div>
    </main>
  );
}
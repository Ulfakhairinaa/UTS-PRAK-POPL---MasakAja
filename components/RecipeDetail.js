
import Link from "next/link";
import { addCommentAction, deleteCommentAction } from "@/app/actions/comments";

export default function RecipeDetail({
  recipeId,
  judul,
  kategori,
  waktuMasak,
  porsi,
  totalBiaya,
  bahan,
  langkah,
  kalkulator,
  foto,
  komentar,
  user,
  ratingRataRata,
  jumlahRating,
  ratingForm,
}) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="text-sm text-orange-600 hover:underline">
        ← Kembali
      </Link>

      {foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/uploads/${foto}`}
          alt={judul}
          className="mt-4 h-64 w-full rounded-xl object-cover"
        />
      )}

      <h1 className="mt-4 text-3xl font-bold">{judul}</h1>

      <p className="mt-1 text-sm capitalize text-gray-500">
        {kategori} · {waktuMasak} menit · {porsi} porsi · Total {totalBiaya}
      </p>

      {/* Ringkasan Rating */}
      <section className="mt-4 rounded-xl bg-orange-50 p-4">
        <h2 className="font-semibold">Rating Resep</h2>

        {jumlahRating > 0 ? (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-2xl text-orange-500">★</span>
            <span className="text-xl font-bold">
              {ratingRataRata.toFixed(1)}
            </span>
            <span className="text-sm text-gray-600">
              dari 5 ({jumlahRating} rating)
            </span>
          </div>
        ) : (
          <p className="mt-2 text-sm text-gray-600">
            Belum ada rating untuk resep ini.
          </p>
        )}
      </section>

      {/* Form Rating */}
      {ratingForm}

      {kalkulator}

      <h2 className="mt-6 text-xl font-semibold">Bahan</h2>
      <ul className="mt-2 divide-y rounded-lg border">
        {bahan.map((b) => (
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
        {langkah.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>

      {/* Bagian Komentar */}
      <section className="mt-10 border-t pt-6">
        <h2 className="text-2xl font-semibold">
          Komentar ({komentar.length})
        </h2>

        {/* Form komentar */}
        {user ? (
          <form action={addCommentAction} className="mt-4 space-y-3">
            <input type="hidden" name="recipeId" value={recipeId} />

            <textarea
              name="content"
              required
              maxLength={1000}
              rows={4}
              placeholder="Tulis komentar kamu tentang resep ini..."
              className="w-full rounded-lg border p-3"
            />

            <button
              type="submit"
              className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
            >
              Kirim Komentar
            </button>
          </form>
        ) : (
          <p className="mt-4 rounded-lg bg-gray-100 p-4 text-sm text-gray-700">
            Silakan{" "}
            <Link
              href="/login"
              className="font-semibold text-orange-600 hover:underline"
            >
              login
            </Link>{" "}
            terlebih dahulu untuk menulis komentar.
          </p>
        )}

        {/* Daftar komentar */}
        <div className="mt-6 space-y-4">
          {komentar.length === 0 ? (
            <p className="text-sm text-gray-500">
              Belum ada komentar pada resep ini.
            </p>
          ) : (
            komentar.map((comment) => (
              <article key={comment.id} className="rounded-xl border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{comment.user.name}</p>

                  <time className="text-xs text-gray-500">
                    {new Date(comment.createdAt).toLocaleString("id-ID")}
                  </time>
                </div>

                <p className="mt-2 whitespace-pre-wrap break-words text-sm">
                  {comment.content}
                </p>

                {/* Tombol hapus hanya untuk admin */}
                {user?.role === "ADMIN" && (
                  <form action={deleteCommentAction} className="mt-3">
                    <input
                      type="hidden"
                      name="commentId"
                      value={comment.id}
                    />
                    <input
                      type="hidden"
                      name="recipeId"
                      value={recipeId}
                    />

                    <button
                      type="submit"
                      className="text-sm text-red-600 hover:underline"
                    >
                      Hapus Komentar
                    </button>
                  </form>
                )}
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

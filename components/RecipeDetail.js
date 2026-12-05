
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
    <main className="recipe-detail-page">
      <Link href="/" className="text-sm text-orange-600 hover:underline">
        ← Kembali
      </Link>

      {foto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/uploads/${foto}`}
          alt={judul}
          className="recipe-detail-photo"
        />
      )}

      <div className="recipe-detail-heading"><div><span className="eyebrow">RESEP HARI INI</span><h1>{judul}</h1></div><p className="recipe-detail-meta">{kategori} <span>·</span> {waktuMasak} menit <span>·</span> {porsi} porsi <span>·</span> Total {totalBiaya}</p></div>


      {/* Ringkasan Rating */}
      <section className="recipe-rating-summary">
        <h2>Rating Resep</h2>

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

      <section className="recipe-content-section"><h2>Bahan yang kamu butuhkan</h2>
      <ul className="recipe-ingredients">
        {bahan.map((b) => (
          <li key={b.nama} className="flex justify-between p-3">
            <span>
              {b.nama} <span className="text-gray-500">({b.jumlah})</span>
            </span>
            <span>{b.harga}</span>
          </li>
        ))}
      </ul>

      </section><section className="recipe-content-section"><h2>Langkah memasak</h2>
      <ol className="recipe-steps">
        {langkah.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>
      </section>

      {/* Bagian Komentar */}
      <section className="recipe-comments">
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

import Link from "next/link";
import { addRatingAction } from "@/app/actions/ratings";

export default function RatingForm({ recipeId, user, ratingSaya }) {
  return (
    <section className="mt-8 rounded-xl border p-5">
      <h2 className="text-xl font-semibold">Beri Rating</h2>

      {user ? (
        <form action={addRatingAction} className="mt-4 space-y-3">
          <input type="hidden" name="recipeId" value={recipeId} />

          <p className="text-sm text-gray-600">
            {ratingSaya
              ? `Rating kamu sebelumnya: ${ratingSaya} bintang`
              : "Seberapa bagus resep ini menurutmu?"}
          </p>

          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((nilai) => (
              <label
                key={nilai}
                className="flex cursor-pointer flex-col items-center gap-1"
              >
                <input
                  type="radio"
                  name="score"
                  value={nilai}
                  defaultChecked={ratingSaya === nilai}
                  required
                  className="accent-orange-600"
                />

                <span className="text-sm">{nilai}</span>
              </label>
            ))}
          </div>

          <button
            type="submit"
            className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
          >
            {ratingSaya ? "Perbarui Rating" : "Kirim Rating"}
          </button>
        </form>
      ) : (
        <p className="mt-3 text-sm text-gray-600">
          Silakan{" "}
          <Link href="/login" className="font-semibold text-orange-600 hover:underline">
            login
          </Link>{" "}
          terlebih dahulu untuk memberikan rating.
        </p>
      )}
    </section>
  );
}
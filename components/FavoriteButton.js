import Link from "next/link";
import {
  addFavoriteAction,
  removeFavoriteAction,
} from "@/app/actions/favorites";

export default function FavoriteButton({ recipeId, isFavorite, user }) {
  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-lg border px-3 py-2 text-sm text-orange-600 hover:bg-orange-50"
      >
        ♡ Favorit
      </Link>
    );
  }

  return (
    <form
      action={isFavorite ? removeFavoriteAction : addFavoriteAction}
    >
      <input type="hidden" name="recipeId" value={recipeId} />

      <button
        type="submit"
        className={`rounded-lg border px-3 py-2 text-sm transition ${
          isFavorite
            ? "border-orange-600 bg-orange-50 text-orange-600"
            : "hover:bg-orange-50"
        }`}
      >
        {isFavorite ? "♥ Hapus Favorit" : "♡ Favorit"}
      </button>
    </form>
  );
}
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

export default function RecipeCard({ recipe, isFavorite = false, user = false }) {
  return (
    <div className="overflow-hidden rounded-xl border transition hover:shadow-md">
      <Link href={`/resep/${recipe.id}`} className="block">
        {recipe.foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/uploads/${recipe.foto}`}
            alt={recipe.judul}
            className="h-40 w-full object-cover"
          />
        ) : (
          <div className="flex h-40 w-full items-center justify-center bg-orange-50 text-sm text-gray-400">
            Belum ada foto
          </div>
        )}

        <div className="p-4">
          <p className="text-xs uppercase text-orange-600">{recipe.kategori}</p>
          <h3 className="mt-1 text-lg font-semibold">{recipe.judul}</h3>
          <p className="mt-2 text-sm text-gray-500">
            {recipe.waktuMasak} menit | {recipe.porsi} porsi
          </p>
          <p className="mt-1 font-medium">
            {rupiah(recipe.biayaPerPorsi)} / porsi
          </p>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <FavoriteButton
          recipeId={recipe.id}
          isFavorite={isFavorite}
          user={user}
        />
      </div>
    </div>
  );
}
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { toRecipeData } from "@/lib/recipes";
import RecipeList from "@/components/RecipeList";

export const dynamic = "force-dynamic";

export default async function FavoritPage() {
  const user = await requireUser();

  const favorites = await prisma.favorite.findMany({
    where: { userId: user.id },
    include: {
      recipe: {
        include: {
          ingredients: true,
          steps: {
            orderBy: { order: "asc" },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const recipes = favorites.map((f) => toRecipeData(f.recipe));
  const favoriteIds = recipes.map((r) => r.id);

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Resep Favorit</h1>

      {recipes.length === 0 ? (
        <p className="text-gray-500">
          Belum ada resep yang kamu simpan sebagai favorit.
        </p>
      ) : (
        <RecipeList
          recipes={recipes}
          favoriteIds={favoriteIds}
          user={true}
        />
      )}
    </main>
  );
}
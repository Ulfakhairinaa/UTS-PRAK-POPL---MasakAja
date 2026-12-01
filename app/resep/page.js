import { getApprovedRecipes } from "@/lib/recipes";
import RecipeListContainer from "@/containers/RecipeListContainer";
import { getSessionUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DaftarResepPage({ searchParams }) {
  const { q } = await searchParams;
  const recipes = await getApprovedRecipes();
  const user = await getSessionUser();

  let favoriteIds = [];

  if (user) {
    const favorites = await prisma.favorite.findMany({
      where: { userId: user.id },
      select: { recipeId: true },
    });

    favoriteIds = favorites.map((f) => f.recipeId);
  }

  return (
    <RecipeListContainer
      recipes={recipes}
      kataAwal={q ?? ""}
      favoriteIds={favoriteIds}
      user={!!user}
    />
  );
}
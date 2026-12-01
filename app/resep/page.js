import { getApprovedRecipes } from "@/lib/recipes";
import RecipeListContainer from "@/containers/RecipeListContainer";

export const dynamic = "force-dynamic";

export default async function DaftarResepPage({ searchParams }) {
  const { q } = await searchParams;
  const recipes = await getApprovedRecipes();
  return <RecipeListContainer recipes={recipes} kataAwal={q ?? ""} />;
}
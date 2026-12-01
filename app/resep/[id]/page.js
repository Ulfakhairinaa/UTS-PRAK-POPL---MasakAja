import { notFound } from "next/navigation";
import { getRecipeById } from "@/lib/recipes";
import { Recipe } from "@/models/Recipe";
import RecipeDetailContainer from "@/containers/RecipeDetailContainer";

export const dynamic = "force-dynamic";

export default async function DetailResepPage({ params }) {
  const { id } = await params;
  const data = await getRecipeById(id);
  if (!data || data.status !== "APPROVED") notFound();

  return <RecipeDetailContainer recipe={new Recipe(data)} />;
}
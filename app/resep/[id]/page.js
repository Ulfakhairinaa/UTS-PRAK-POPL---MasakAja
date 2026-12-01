
import { notFound } from "next/navigation";
import { getRecipeById } from "@/lib/recipes";
import { Recipe } from "@/models/Recipe";
import RecipeDetailContainer from "@/containers/RecipeDetailContainer";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DetailResepPage({ params }) {
  const { id } = await params;
  const data = await getRecipeById(id);

  if (!data || data.status !== "APPROVED") notFound();

  const comments = await prisma.comment.findMany({
    where: { recipeId: id },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <RecipeDetailContainer
      recipe={new Recipe(data)}
      comments={comments}
    />
  );
}

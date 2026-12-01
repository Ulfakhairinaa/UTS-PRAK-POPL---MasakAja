import { prisma } from "@/lib/prisma";
import { toRecipeData } from "@/lib/recipes";

const include = {
  ingredients: true,
  steps: { orderBy: { order: "asc" } },
  author: { select: { name: true } },
};

function withAuthor(row) {
  return {
    ...toRecipeData(row),
    pengirim: row.author?.name ?? "Tidak diketahui",
    dikirim: row.createdAt.toISOString(),
  };
}

export async function getPendingRecipes() {
  const rows = await prisma.recipe.findMany({
    where: { status: "PENDING" },
    include,
    orderBy: { createdAt: "asc" },
  });
  return rows.map(withAuthor);
}

export async function getPendingRecipeById(id) {
  const row = await prisma.recipe.findUnique({ where: { id }, include });
  if (!row || row.status !== "PENDING") return null;
  return withAuthor(row);
}
import { prisma } from "@/lib/prisma";

const include = {
  ingredients: true,
  steps: { orderBy: { order: "asc" } },
};

export function toRecipeData(r) {
  const totalBiaya = r.ingredients.reduce(
    (total, bahan) => total + bahan.price,
    0
  );

  const biayaPerPorsi =
    r.servings > 0 ? Math.round(totalBiaya / r.servings) : 0;

  return {
    id: r.id,
    judul: r.title,
    kategori: r.category,
    waktuMasak: r.cookingTime,
    porsi: r.servings, biayaPerPorsi,
    foto: r.imagePath ?? null,
    status: r.status,
    bahan: r.ingredients.map((b) => ({
      nama: b.name,
      jumlah: b.quantity,
      harga: b.price,
    })),
    langkah: r.steps.map((s) => s.content),
  };
}

export async function getApprovedRecipes() {
  const rows = await prisma.recipe.findMany({
    where: { status: "APPROVED" },
    include,
    orderBy: { createdAt: "asc" },
  });
  return rows.map(toRecipeData);
}

export async function getAllRecipesAdmin() {
  const rows = await prisma.recipe.findMany({
    include,
    orderBy: { createdAt: "desc" },
  });
  return rows.map(toRecipeData);
}

export async function getRecipeById(id) {
  const row = await prisma.recipe.findUnique({ where: { id }, include });
  return row ? toRecipeData(row) : null;
}
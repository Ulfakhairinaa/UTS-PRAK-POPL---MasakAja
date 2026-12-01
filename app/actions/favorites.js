"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function addFavoriteAction(formData) {
  const user = await requireUser();
  const recipeId = String(formData.get("recipeId") ?? "").trim();

  if (!recipeId) return;

  const recipe = await prisma.recipe.findUnique({
    where: { id: recipeId },
    select: { id: true, status: true },
  });

  if (!recipe || recipe.status !== "APPROVED") return;

  await prisma.favorite.upsert({
    where: {
      userId_recipeId: {
        userId: user.id,
        recipeId: recipe.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      recipeId: recipe.id,
    },
  });

  revalidatePath("/resep");
  revalidatePath("/");
  revalidatePath("/favorit");
  revalidatePath(`/resep/${recipeId}`);
}

export async function removeFavoriteAction(formData) {
  const user = await requireUser();
  const recipeId = String(formData.get("recipeId") ?? "").trim();

  if (!recipeId) return;

  await prisma.favorite.deleteMany({
    where: {
      userId: user.id,
      recipeId,
    },
  });

  revalidatePath("/resep");
  revalidatePath("/");
  revalidatePath("/favorit");
  revalidatePath(`/resep/${recipeId}`);
}
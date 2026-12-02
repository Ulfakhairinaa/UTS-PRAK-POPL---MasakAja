"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function addRatingAction(formData) {
  const user = await requireUser();

  const recipeId = String(formData.get("recipeId") ?? "").trim();
  const score = Number(formData.get("score"));

  if (!recipeId || !Number.isInteger(score) || score < 1 || score > 5) {
    return;
  }

  const recipe = await prisma.recipe.findFirst({
    where: {
      id: recipeId,
      status: "APPROVED",
    },
    select: {
      id: true,
    },
  });

  if (!recipe) {
    return;
  }

  await prisma.rating.upsert({
    where: {
      userId_recipeId: {
        userId: user.id,
        recipeId: recipe.id,
      },
    },
    update: {
      score,
    },
    create: {
      score,
      userId: user.id,
      recipeId: recipe.id,
    },
  });

  revalidatePath(`/resep/${recipeId}`);
}
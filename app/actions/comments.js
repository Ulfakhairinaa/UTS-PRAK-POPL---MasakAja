
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser, requireAdmin } from "@/lib/session";

export async function addCommentAction(formData) {
  const user = await requireUser();

  const recipeId = String(formData.get("recipeId") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!recipeId || !content) {
    return;
  }

  if (content.length > 1000) {
    return;
  }

  const recipe = await prisma.recipe.findUnique({
    where: { id: recipeId },
    select: { id: true, status: true },
  });

  if (!recipe || recipe.status !== "APPROVED") {
    return;
  }

  await prisma.comment.create({
    data: {
      content,
      userId: user.id,
      recipeId: recipe.id,
    },
  });

  revalidatePath(`/resep/${recipeId}`);
}

export async function deleteCommentAction(formData) {
  await requireAdmin();

  const commentId = String(formData.get("commentId") ?? "").trim();
  const recipeId = String(formData.get("recipeId") ?? "").trim();

  if (!commentId || !recipeId) {
    return;
  }

  await prisma.comment.deleteMany({
    where: {
      id: commentId,
      recipeId,
    },
  });

  revalidatePath(`/resep/${recipeId}`);
}

"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { readValues, validate } from "@/lib/recipeForm";
import { validateImage, saveImage } from "@/lib/uploads";

const MAKS_MENUNGGU = 5;

export async function submitRecipeAction(prevState, formData) {
  const user = await requireUser();
  const values = readValues(formData);

  const result = validate(values);
  if (result.error) return { error: result.error, values };

  const file = formData.get("image");
  const cekFoto = validateImage(file);
  if (cekFoto.error) return { error: cekFoto.error, values };

  const menunggu = await prisma.recipe.count({
    where: { authorId: user.id, status: "PENDING" },
  });
  if (menunggu >= MAKS_MENUNGGU) {
    return {
      error: `Kamu masih punya ${MAKS_MENUNGGU} resep yang menunggu review. Tunggu sampai ditinjau admin.`,
      values,
    };
  }

  const imagePath = cekFoto.ok ? await saveImage(file) : null;
  const { title, category, cookingTime, servings, ingredients, steps } = result.data;

  await prisma.recipe.create({
    data: {
      title,
      category,
      cookingTime,
      servings,
      imagePath,
      status: "PENDING",
      authorId: user.id,
      ingredients: { create: ingredients },
      steps: { create: steps.map((content, i) => ({ order: i + 1, content })) },
    },
  });

  revalidatePath("/resep-saya");
  revalidatePath("/admin");
  revalidatePath("/admin/review");
  redirect("/resep-saya");
}
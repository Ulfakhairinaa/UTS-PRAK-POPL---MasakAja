"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { validateImage, saveImage, deleteImage } from "@/lib/uploads";

function readValues(formData) {
  return {
    title: String(formData.get("title") ?? "").trim(),
    category: String(formData.get("category") ?? "").trim(),
    cookingTime: String(formData.get("cookingTime") ?? "").trim(),
    servings: String(formData.get("servings") ?? "").trim(),
    ingredients: String(formData.get("ingredients") ?? ""),
    steps: String(formData.get("steps") ?? ""),
  };
}

function validate(v) {
  const cookingTime = Number(v.cookingTime);
  const servings = Number(v.servings);

  const ingredients = v.ingredients
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, quantity, price] = line.split("|").map((s) => s.trim());
      return { name: name ?? "", quantity: quantity ?? "", price: Number(price) || 0 };
    });

  const steps = v.steps
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (!v.title || !v.category) {
    return { error: "Judul dan kategori wajib diisi." };
  }
  if (!(Number.isInteger(cookingTime) && cookingTime > 0) || !(Number.isInteger(servings) && servings > 0)) {
    return { error: "Waktu masak dan porsi harus berupa angka bulat lebih dari 0." };
  }
  if (ingredients.length === 0 || ingredients.some((i) => !i.name || !i.quantity)) {
    return { error: "Bahan harus diisi dengan format: Nama | Jumlah | Harga." };
  }
  if (steps.length === 0) {
    return { error: "Langkah memasak wajib diisi." };
  }

  return {
    data: { title: v.title, category: v.category, cookingTime, servings, ingredients, steps },
  };
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/resep");
  revalidatePath("/cari-bahan");
  revalidatePath("/admin");
}

export async function createRecipeAction(prevState, formData) {
  const admin = await requireAdmin();
  const values = readValues(formData);
  const result = validate(values);
  if (result.error) return { error: result.error, values };

  const file = formData.get("image");
  const cekFoto = validateImage(file);
  if (cekFoto.error) return { error: cekFoto.error, values };

  const imagePath = cekFoto.ok ? await saveImage(file) : null;
  const { title, category, cookingTime, servings, ingredients, steps } = result.data;

  await prisma.recipe.create({
    data: {
      title,
      category,
      cookingTime,
      servings,
      imagePath,
      status: "APPROVED",
      authorId: admin.id,
      ingredients: { create: ingredients },
      steps: { create: steps.map((content, i) => ({ order: i + 1, content })) },
    },
  });

  revalidateAll();
  redirect("/admin");
}

export async function updateRecipeAction(id, prevState, formData) {
  await requireAdmin();
  const values = readValues(formData);
  const result = validate(values);
  if (result.error) return { error: result.error, values };

  const file = formData.get("image");
  const cekFoto = validateImage(file);
  if (cekFoto.error) return { error: cekFoto.error, values };

  const lama = await prisma.recipe.findUnique({
    where: { id },
    select: { imagePath: true },
  });
  const fotoLama = lama?.imagePath ?? null;

  const fotoBaru = cekFoto.ok ? await saveImage(file) : null;
  const hapusFoto = formData.get("removeImage") === "on";

  let imagePath = fotoLama;
  if (fotoBaru) imagePath = fotoBaru;
  else if (hapusFoto) imagePath = null;

  const { title, category, cookingTime, servings, ingredients, steps } = result.data;

  await prisma.$transaction([
    prisma.ingredient.deleteMany({ where: { recipeId: id } }),
    prisma.recipeStep.deleteMany({ where: { recipeId: id } }),
    prisma.recipe.update({
      where: { id },
      data: {
        title,
        category,
        cookingTime,
        servings,
        imagePath,
        ingredients: { create: ingredients },
        steps: { create: steps.map((content, i) => ({ order: i + 1, content })) },
      },
    }),
  ]);

  if (fotoLama && (fotoBaru || hapusFoto)) {
    await deleteImage(fotoLama);
  }

  revalidateAll();
  redirect("/admin");
}

export async function deleteRecipeAction(formData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const row = await prisma.recipe.findUnique({
    where: { id },
    select: { imagePath: true },
  });

  await prisma.recipe.delete({ where: { id } });
  await deleteImage(row?.imagePath);

  revalidateAll();
}
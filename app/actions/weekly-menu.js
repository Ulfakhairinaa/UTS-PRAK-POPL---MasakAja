
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

const MEALS = ["SARAPAN", "MAKAN SIANG", "MAKAN MALAM", "CAMILAN"];

export async function addWeeklyMenuAction(prevState, formData)  {
  const user = await requireUser();

  const recipeId = String(formData.get("recipeId") ?? "").trim();
  const dateValue = String(formData.get("date") ?? "").trim();
  const meal = String(formData.get("meal") ?? "").trim();
  const servingsValue = Number(formData.get("servings"));

  if (!recipeId || !dateValue || !meal) {
    return { error: "Semua data wajib diisi." };
  }

  if (!MEALS.includes(meal)) {
    return { error: "Waktu makan tidak valid." };
  }

  if (!Number.isInteger(servingsValue) || servingsValue < 1) {
    return { error: "Jumlah porsi minimal 1." };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return { error: "Format tanggal tidak valid." };
  }

  const date = new Date(`${dateValue}T00:00:00.000Z`);

    if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateValue
    ) {
    return { error: "Tanggal tidak valid." };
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
    return { error: "Resep tidak ditemukan atau belum disetujui." };
  }

  const existing = await prisma.weeklyMenu.findFirst({
    where: {
      userId: user.id,
      recipeId,
      date,
      meal,
    },
  });

  if (existing) {
    return { error: "Resep ini sudah ada pada waktu makan tersebut." };
  }

  await prisma.weeklyMenu.create({
    data: {
      userId: user.id,
      recipeId,
      date,
      meal,
      servings: servingsValue,
    },
  });

  revalidatePath("/menu-mingguan");

  return { success: "Resep berhasil ditambahkan ke menu mingguan." };
}

export async function deleteWeeklyMenuAction(formData) {
  const user = await requireUser();

  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    return { error: "ID menu tidak valid." };
  }

  const menu = await prisma.weeklyMenu.findFirst({
    where: {
      id,
      userId: user.id,
    },
    select: {
      id: true,
    },
  });

  if (!menu) {
    return { error: "Menu tidak ditemukan." };
  }

  await prisma.weeklyMenu.delete({
    where: {
      id: menu.id,
    },
  });

  revalidatePath("/menu-mingguan");

  return { success: "Menu berhasil dihapus." };
}

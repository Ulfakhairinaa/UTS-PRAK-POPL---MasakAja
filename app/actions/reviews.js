"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/resep");
  revalidatePath("/cari-bahan");
  revalidatePath("/admin");
  revalidatePath("/admin/review");
}

export async function approveRecipeAction(id) {
  await requireAdmin();

  await prisma.recipe.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "APPROVED", rejectionReason: null },
  });

  revalidateAll();
  redirect("/admin/review");
}

export async function rejectRecipeAction(id, prevState, formData) {
  await requireAdmin();

  const reason = String(formData.get("reason") ?? "").trim();
  if (reason.length < 5) {
    return { error: "Alasan penolakan wajib diisi (minimal 5 karakter).", reason };
  }

  await prisma.recipe.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "REJECTED", rejectionReason: reason },
  });

  revalidateAll();
  redirect("/admin/review");
}
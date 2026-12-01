import { prisma } from "@/lib/prisma";

export async function getRecipesByAuthor(userId) {
  const rows = await prisma.recipe.findMany({
    where: { authorId: userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      category: true,
      status: true,
      rejectionReason: true,
      createdAt: true,
    },
  });

  return rows.map((r) => ({
    id: r.id,
    judul: r.title,
    kategori: r.category,
    status: r.status,
    alasanTolak: r.rejectionReason,
    dikirim: r.createdAt.toISOString(),
  }));
}
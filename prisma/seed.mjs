import { PrismaClient } from "@prisma/client";
import { readFileSync } from "node:fs";

const prisma = new PrismaClient();

const recipes = JSON.parse(
  readFileSync(new URL("../data/recipes.json", import.meta.url), "utf8")
);

async function main() {
  for (const item of recipes) {
    const existing = await prisma.recipe.findFirst({
      where: { title: item.judul },
    });
    if (existing) continue;

    await prisma.recipe.create({
      data: {
        title: item.judul,
        category: item.kategori,
        cookingTime: item.waktuMasak,
        servings: item.porsi,
        status: "APPROVED",
        ingredients: {
          create: item.bahan.map((b) => ({
            name: b.nama,
            quantity: b.jumlah,
            price: b.harga,
          })),
        },
        steps: {
          create: item.langkah.map((content, index) => ({
            order: index + 1,
            content,
          })),
        },
      },
    });
  }
}

main()
  .then(() => console.log("Seed selesai"))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
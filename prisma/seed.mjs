import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { readFileSync } from "node:fs";

const prisma = new PrismaClient();

const recipes = JSON.parse(
  readFileSync(new URL("../data/recipes.json", import.meta.url), "utf8")
);

async function seedUsers() {
  const akun = [
    { name: "Admin MasakAja", email: "admin@masakaja.local", password: "admin123", role: "ADMIN" },
    { name: "User Demo", email: "user@masakaja.local", password: "user123", role: "USER" },
  ];

  for (const a of akun) {
    await prisma.user.upsert({
      where: { email: a.email },
      update: {},
      create: {
        name: a.name,
        email: a.email,
        passwordHash: await bcrypt.hash(a.password, 10),
        role: a.role,
      },
    });
  }
}

async function seedRecipes() {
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

async function main() {
  await seedUsers();
  await seedRecipes();
}

main()
  .then(() => console.log("Seed selesai"))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
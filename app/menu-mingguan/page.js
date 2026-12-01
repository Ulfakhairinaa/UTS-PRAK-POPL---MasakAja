import AddWeeklyMenuForm from "@/components/AddWeeklyMenuForm";
import { getApprovedRecipes, toRecipeData } from "@/lib/recipes";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import DeleteWeeklyMenuButton from "@/components/DeleteWeeklyMenuButton";

export const dynamic = "force-dynamic";

const namaHari = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const namaBulan = [
  "Januari", "Februari", "Maret", "April",
  "Mei", "Juni", "Juli", "Agustus",
  "September", "Oktober", "November", "Desember",
];

function formatTanggal(date) {
  return `${namaHari[date.getUTCDay()]}, ${date.getUTCDate()} ${
    namaBulan[date.getUTCMonth()]
  } ${date.getUTCFullYear()}`;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

export default async function MenuMingguanPage() {
  const user = await requireUser();
  const recipes = await getApprovedRecipes();
  const menus = await prisma.weeklyMenu.findMany({
    where: {
      userId: user.id,
    },
    include: {
      recipe: {
        include: {
          ingredients: true,
          steps: {
            orderBy: { order: "asc" },
          },
        },
      },
    },
    orderBy: [
      { date: "asc" },
      { meal: "asc" },
    ],
  });

  const menuData = menus.map((menu) => {
    const resep = toRecipeData(menu.recipe);

    const totalBiaya = resep.biayaPerPorsi * menu.servings;

    return {
      id: menu.id,
      tanggal: menu.date,
      waktuMakan: menu.meal,
      porsi: menu.servings,
      resep,
      totalBiaya,
    };
  });

  const totalKeseluruhan = menuData.reduce(
    (total, menu) => total + menu.totalBiaya,
    0
  );

  const kelompokTanggal = menuData.reduce((kelompok, menu) => {
    const tanggal = menu.tanggal.toISOString().slice(0, 10);

    if (!kelompok[tanggal]) {
        kelompok[tanggal] = [];
    }

    kelompok[tanggal].push(menu);

    return kelompok;
    }, {});

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-2 text-3xl font-bold">
        Menu Mingguan
      </h1>

      <p className="mb-6 text-gray-600">
        Atur rencana makanan dan pantau estimasi biaya masakanmu.
      </p>
      <AddWeeklyMenuForm recipes={recipes} />

      <section className="mb-8 rounded-xl bg-green-50 p-5">
        <p className="text-sm text-gray-600">
          Total Estimasi Biaya
        </p>

        <p className="text-2xl font-bold text-green-700">
          {formatRupiah(totalKeseluruhan)}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          {menuData.length} menu direncanakan
        </p>
      </section>

      {menuData.length === 0 ? (
        <p className="rounded-lg border p-6 text-center text-gray-500">
          Belum ada menu mingguan. Tambahkan resep untuk mulai
          merencanakan makananmu.
        </p>
      ) : (
        <div className="space-y-6">
          {Object.entries(kelompokTanggal).map(([tanggal, daftar]) => (
            <section
              key={tanggal}
              className="rounded-xl border p-5"
            >
              <h2 className="mb-4 text-xl font-bold">
                {formatTanggal(new Date(`${tanggal}T00:00:00.000Z`))}
              </h2>

              <div className="space-y-4">
                {daftar.map((menu) => (
                  <article
                    key={menu.id}
                    className="flex flex-col justify-between gap-4 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold">
                        {menu.resep.judul}
                      </h3>

                      <p className="text-sm text-gray-600">
                        {menu.waktuMakan} | {menu.porsi} porsi
                      </p>

                      <p className="mt-1 text-sm text-green-700">
                        Estimasi: {formatRupiah(menu.totalBiaya)}
                      </p>
                    </div>

                    <DeleteWeeklyMenuButton id={menu.id} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

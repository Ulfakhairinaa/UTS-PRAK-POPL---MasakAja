import RecipeDetail from "@/components/RecipeDetail";
import RatingForm from "@/components/RatingForm";
import PorsiCalculatorContainer from "@/containers/PorsiCalculatorContainer";
import { getSessionUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

export default async function RecipeDetailContainer({ recipe, comments }) {
  const user = await getSessionUser();

  const ratingData = await prisma.rating.aggregate({
    where: {
      recipeId: recipe.id,
    },
    _avg: {
      score: true,
    },
    _count: {
      score: true,
    },
  });

  const ratingSaya = user
    ? await prisma.rating.findUnique({
        where: {
          userId_recipeId: {
            userId: user.id,
            recipeId: recipe.id,
          },
        },
        select: {
          score: true,
        },
      })
    : null;

  return (
    <RecipeDetail
      recipeId={recipe.id}
      judul={recipe.judul}
      kategori={recipe.kategori}
      waktuMasak={recipe.waktuMasak}
      porsi={recipe.porsi}
      foto={recipe.foto}
      totalBiaya={rupiah(recipe.totalBiaya)}
      bahan={recipe.bahan.map((b) => ({ ...b, harga: rupiah(b.harga) }))}
      langkah={recipe.langkah}
      komentar={comments}
      user={user}
      ratingRataRata={ratingData._avg.score}
      jumlahRating={ratingData._count.score}
      ratingSaya={ratingSaya?.score ?? null}
      ratingForm={
        <RatingForm
          recipeId={recipe.id}
          user={user}
          ratingSaya={ratingSaya?.score ?? null}
        />
      }
      kalkulator={
        <PorsiCalculatorContainer
          biayaPerPorsi={recipe.biayaPerPorsi}
          porsiAwal={recipe.porsi}
        />
      }
    />
  );
}
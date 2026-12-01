
import RecipeDetail from "@/components/RecipeDetail";
import PorsiCalculatorContainer from "@/containers/PorsiCalculatorContainer";
import { getSessionUser } from "@/lib/session";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

export default async function RecipeDetailContainer({ recipe, comments }) {
  const user = await getSessionUser();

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
      kalkulator={
        <PorsiCalculatorContainer
          biayaPerPorsi={recipe.biayaPerPorsi}
          porsiAwal={recipe.porsi}
        />
      }
    />
  );
}

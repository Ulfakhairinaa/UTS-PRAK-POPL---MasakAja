import { requireUser } from "@/lib/session";
import { submitRecipeAction } from "@/app/actions/submissions";
import RecipeFormContainer from "@/containers/RecipeFormContainer";

export const dynamic = "force-dynamic";

export default async function KirimResepPage() {
  await requireUser();

  return (
    <RecipeFormContainer
      title="Kirim Resep"
      catatan="Resepmu akan ditinjau admin dulu sebelum tampil di halaman resep."
      action={submitRecipeAction}
      submitLabel="Kirim untuk Ditinjau"
      cancelHref="/resep-saya"
    />
  );
}
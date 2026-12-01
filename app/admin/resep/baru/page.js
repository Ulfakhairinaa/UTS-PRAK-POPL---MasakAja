import { requireAdmin } from "@/lib/session";
import { createRecipeAction } from "@/app/actions/recipes";
import RecipeFormContainer from "@/containers/RecipeFormContainer";

export const dynamic = "force-dynamic";

export default async function TambahResepPage() {
  await requireAdmin();

  return (
    <RecipeFormContainer
      title="Tambah Resep"
      action={createRecipeAction}
      submitLabel="Simpan Resep"
    />
  );
}
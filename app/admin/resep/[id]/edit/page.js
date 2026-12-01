import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getRecipeById } from "@/lib/recipes";
import { updateRecipeAction } from "@/app/actions/recipes";
import RecipeFormContainer from "@/containers/RecipeFormContainer";

export const dynamic = "force-dynamic";

export default async function UbahResepPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const recipe = await getRecipeById(id);
  if (!recipe) notFound();

  return (
    <RecipeFormContainer
      title="Ubah Resep"
      recipe={recipe}
      action={updateRecipeAction.bind(null, id)}
      submitLabel="Simpan Perubahan"
    />
  );
}
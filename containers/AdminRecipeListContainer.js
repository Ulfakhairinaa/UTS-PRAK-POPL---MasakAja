import { getAllRecipesAdmin } from "@/lib/recipes";
import { deleteRecipeAction } from "@/app/actions/recipes";
import AdminRecipeTable from "@/components/AdminRecipeTable";

export default async function AdminRecipeListContainer() {
  const recipes = await getAllRecipesAdmin();
  return <AdminRecipeTable recipes={recipes} onDelete={deleteRecipeAction} />;
}
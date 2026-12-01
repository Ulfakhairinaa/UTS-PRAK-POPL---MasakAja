import { getRecipesByAuthor } from "@/lib/submissions";
import MyRecipesList from "@/components/MyRecipesList";

export default async function MyRecipesContainer({ userId }) {
  const rows = await getRecipesByAuthor(userId);

  const recipes = rows.map((r) => ({
    ...r,
    tanggal: new Date(r.dikirim).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));

  return <MyRecipesList recipes={recipes} />;
}
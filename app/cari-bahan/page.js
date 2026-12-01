import { getApprovedRecipes } from "@/lib/recipes";
import CariBahanContainer from "@/containers/CariBahanContainer";

export const dynamic = "force-dynamic";

export default async function CariBahanPage() {
  const recipes = await getApprovedRecipes();
  return <CariBahanContainer recipes={recipes} />;
}
import { getApprovedRecipes } from "@/lib/recipes";
import HomeContainer from "@/containers/HomeContainer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const recipes = await getApprovedRecipes();
  return <HomeContainer recipes={recipes} />;
}
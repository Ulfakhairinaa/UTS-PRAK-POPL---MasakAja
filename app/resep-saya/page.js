import { requireUser } from "@/lib/session";
import MyRecipesContainer from "@/containers/MyRecipesContainer";

export const dynamic = "force-dynamic";

export default async function ResepSayaPage() {
  const user = await requireUser();
  return <MyRecipesContainer userId={user.id} />;
}
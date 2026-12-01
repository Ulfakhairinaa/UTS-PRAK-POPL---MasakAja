import { requireAdmin } from "@/lib/session";
import AdminRecipeListContainer from "@/containers/AdminRecipeListContainer";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  return <AdminRecipeListContainer />;
}
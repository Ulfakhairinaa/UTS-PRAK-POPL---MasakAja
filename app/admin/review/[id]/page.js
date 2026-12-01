import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getPendingRecipeById } from "@/lib/review";
import { approveRecipeAction, rejectRecipeAction } from "@/app/actions/review";
import ReviewDetailContainer from "@/containers/ReviewDetailContainer";

export const dynamic = "force-dynamic";

export default async function ReviewDetailPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const recipe = await getPendingRecipeById(id);
  if (!recipe) notFound();

  return (
    <ReviewDetailContainer
      recipe={recipe}
      approveAction={approveRecipeAction.bind(null, id)}
      rejectAction={rejectRecipeAction.bind(null, id)}
    />
  );
}
import { requireAdmin } from "@/lib/session";
import ReviewListContainer from "@/containers/ReviewListContainer";

export const dynamic = "force-dynamic";

export default async function ReviewPage() {
  await requireAdmin();
  return <ReviewListContainer />;
}
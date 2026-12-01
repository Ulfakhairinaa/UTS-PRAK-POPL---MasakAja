import { getPendingRecipes } from "@/lib/review";
import ReviewList from "@/components/ReviewList";

export default async function ReviewListContainer() {
  const rows = await getPendingRecipes();

  const recipes = rows.map((r) => ({
    id: r.id,
    judul: r.judul,
    pengirim: r.pengirim,
    tanggal: new Date(r.dikirim).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));

  return <ReviewList recipes={recipes} />;
}
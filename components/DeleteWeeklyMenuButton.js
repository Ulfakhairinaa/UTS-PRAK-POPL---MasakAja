
import { deleteWeeklyMenuAction } from "@/app/actions/weekly-menu";

export default function DeleteWeeklyMenuButton({ id }) {
  return (
    <form action={deleteWeeklyMenuAction}>
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
      >
        Hapus
      </button>
    </form>
  );
}

import Link from "next/link";
import DeleteRecipeButton from "@/components/DeleteRecipeButton";

const LABEL_STATUS = {
  APPROVED: "Disetujui",
  PENDING: "Menunggu",
  REJECTED: "Ditolak",
};

export default function AdminRecipeTable({ recipes, onDelete }) {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-bold">Panel Admin</h1>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/review"
              className="rounded-lg border px-4 py-2 hover:bg-orange-50"
            >
              Review Resep
            </Link>
            <Link
              href="/admin/resep/baru"
              className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
            >
              + Tambah Resep
            </Link>
          </div>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="border-b">
            <tr>
              <th className="p-3">Judul</th>
              <th className="p-3">Kategori</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {recipes.map((r) => (
              <tr key={r.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{r.judul}</td>
                <td className="p-3 capitalize">{r.kategori}</td>
                <td className="p-3">{LABEL_STATUS[r.status] ?? r.status}</td>
                <td className="p-3">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/resep/${r.id}/edit`}
                      className="text-orange-600 hover:underline"
                    >
                      Ubah
                    </Link>
                    <DeleteRecipeButton action={onDelete} id={r.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
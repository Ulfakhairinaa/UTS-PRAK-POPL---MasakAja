import { requireAdmin } from "@/lib/session";

export default async function AdminPage() {
  const admin = await requireAdmin();

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-3xl font-bold">Panel Admin</h1>
      <p className="mt-2 text-gray-600">Halo, {admin.name}. Kelola resep akan ditambahkan di US-18.</p>
    </main>
  );
}
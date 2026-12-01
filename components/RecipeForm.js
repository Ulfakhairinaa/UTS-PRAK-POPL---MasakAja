import Link from "next/link";

const KATEGORI = ["sarapan", "makan berat", "camilan", "tanpa kompor", "rice cooker only"];

export default function RecipeForm({
  title, catatan, action, pending, error, submitLabel, defaults, cancelHref = "/admin",
}) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      {catatan && <p className="mt-2 text-sm text-gray-600">{catatan}</p>}

      <form action={action} className="mt-6 grid gap-4">
        <label className="flex flex-col text-sm">
          Judul resep
          <input name="title" required defaultValue={defaults.title} className="mt-1 rounded border p-2" />
        </label>

        <label className="flex flex-col text-sm">
          Kategori
          <select name="category" required defaultValue={defaults.category} className="mt-1 rounded border p-2">
            <option value="">Pilih kategori</option>
            {KATEGORI.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col text-sm">
            Waktu masak (menit)
            <input name="cookingTime" type="number" min="1" required defaultValue={defaults.cookingTime} className="mt-1 rounded border p-2" />
          </label>
          <label className="flex flex-col text-sm">
            Jumlah porsi
            <input name="servings" type="number" min="1" required defaultValue={defaults.servings} className="mt-1 rounded border p-2" />
          </label>
        </div>

        <label className="flex flex-col text-sm">
          Bahan (satu per baris: Nama | Jumlah | Harga, harga berupa angka tanpa titik)
          <textarea
            name="ingredients"
            required
            rows={6}
            defaultValue={defaults.ingredients}
            placeholder={"Telur | 1 butir | 2500\nNasi | 1 piring | 3000"}
            className="mt-1 rounded border p-2"
          />
        </label>

        <label className="flex flex-col text-sm">
          Langkah (satu per baris)
          <textarea name="steps" required rows={5} defaultValue={defaults.steps} className="mt-1 rounded border p-2" />
        </label>

        {defaults.foto && (
          <div className="text-sm">
            <p>Foto saat ini</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/uploads/${defaults.foto}`}
              alt="Foto resep saat ini"
              className="mt-1 h-32 w-48 rounded object-cover"
            />
            <label className="mt-2 flex items-center gap-2">
              <input type="checkbox" name="removeImage" />
              Hapus foto ini
            </label>
          </div>
        )}

        <label className="flex flex-col text-sm">
          Foto resep (JPG, PNG, atau WebP, maksimal 2 MB)
          <input
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="mt-1 text-sm"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-3">
          <button
            disabled={pending}
            className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700 disabled:opacity-60"
          >
            {pending ? "Menyimpan..." : submitLabel}
          </button>
          <Link href={cancelHref} className="rounded-lg border px-4 py-2">Batal</Link>
        </div>
      </form>
    </main>
  );
}
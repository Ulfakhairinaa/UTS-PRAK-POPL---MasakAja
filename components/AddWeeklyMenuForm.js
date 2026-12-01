
"use client";

import { useActionState } from "react";
import { addWeeklyMenuAction } from "@/app/actions/weekly-menu";

const initialState = {
  error: "",
  success: "",
};

export default function AddWeeklyMenuForm({ recipes }) {
  const [state, formAction, pending] = useActionState(
    addWeeklyMenuAction,
    initialState
  );

  return (
    <form
      action={formAction}
      className="mb-8 space-y-4 rounded-xl border p-5"
    >
      <h2 className="text-xl font-bold">
        Tambahkan Menu
      </h2>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Pilih Resep
        </label>

        <select
          name="recipeId"
          required
          defaultValue=""
          className="w-full rounded-lg border p-3"
        >
          <option value="" disabled>
            Pilih resep
          </option>

          {recipes.map((recipe) => (
            <option key={recipe.id} value={recipe.id}>
              {recipe.judul}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Tanggal
        </label>

        <input
          type="date"
          name="date"
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Waktu Makan
        </label>

        <select
          name="meal"
          required
          defaultValue=""
          className="w-full rounded-lg border p-3"
        >
          <option value="" disabled>
            Pilih waktu makan
          </option>
          <option value="SARAPAN">Sarapan</option>
          <option value="MAKAN SIANG">Makan Siang</option>
          <option value="MAKAN MALAM">Makan Malam</option>
          <option value="CAMILAN">Camilan</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Jumlah Porsi
        </label>

        <input
          type="number"
          name="servings"
          min="1"
          defaultValue="1"
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      {state?.error && (
        <p className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      {state?.success && (
        <p className="text-sm text-green-600">
          {state.success}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || recipes.length === 0}
        className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-50"
      >
        {pending ? "Menyimpan..." : "Tambah ke Menu"}
      </button>
    </form>
  );
}

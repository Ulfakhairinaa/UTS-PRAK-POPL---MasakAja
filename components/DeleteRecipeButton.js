"use client";

export default function DeleteRecipeButton({ action, id }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Hapus resep ini?")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="text-red-600 hover:underline">Hapus</button>
    </form>
  );
}
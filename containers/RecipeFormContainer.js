"use client";

import { useActionState } from "react";
import RecipeForm from "@/components/RecipeForm";

export default function RecipeFormContainer({ title, recipe, action, submitLabel }) {
  const [state, formAction, pending] = useActionState(action, {});

  const awal = {
    title: recipe?.judul ?? "",
    category: recipe?.kategori ?? "",
    cookingTime: recipe?.waktuMasak ?? "",
    servings: recipe?.porsi ?? 1,
    ingredients: recipe
      ? recipe.bahan.map((b) => `${b.nama} | ${b.jumlah} | ${b.harga}`).join("\n")
      : "",
    steps: recipe ? recipe.langkah.join("\n") : "",
  };

  return (
    <RecipeForm
      title={title}
      action={formAction}
      pending={pending}
      error={state?.error}
      submitLabel={submitLabel}
      defaults={state?.values ?? awal}
    />
  );
}
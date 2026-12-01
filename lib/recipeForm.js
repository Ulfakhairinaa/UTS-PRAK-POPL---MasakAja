export function readValues(formData) {
  return {
    title: String(formData.get("title") ?? "").trim(),
    category: String(formData.get("category") ?? "").trim(),
    cookingTime: String(formData.get("cookingTime") ?? "").trim(),
    servings: String(formData.get("servings") ?? "").trim(),
    ingredients: String(formData.get("ingredients") ?? ""),
    steps: String(formData.get("steps") ?? ""),
  };
}

export function validate(v) {
  const cookingTime = Number(v.cookingTime);
  const servings = Number(v.servings);

  const ingredients = v.ingredients
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, quantity, price] = line.split("|").map((s) => s.trim());
      return { name: name ?? "", quantity: quantity ?? "", price: Number(price) || 0 };
    });

  const steps = v.steps
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (!v.title || !v.category) {
    return { error: "Judul dan kategori wajib diisi." };
  }
  if (!(Number.isInteger(cookingTime) && cookingTime > 0) || !(Number.isInteger(servings) && servings > 0)) {
    return { error: "Waktu masak dan porsi harus berupa angka bulat lebih dari 0." };
  }
  if (ingredients.length === 0 || ingredients.some((i) => !i.name || !i.quantity)) {
    return { error: "Bahan harus diisi dengan format: Nama | Jumlah | Harga." };
  }
  if (steps.length === 0) {
    return { error: "Langkah memasak wajib diisi." };
  }

  return {
    data: { title: v.title, category: v.category, cookingTime, servings, ingredients, steps },
  };
}
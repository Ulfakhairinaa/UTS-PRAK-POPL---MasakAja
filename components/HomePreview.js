import Link from "next/link";

function PreviewItem({ recipe, index, duplicate = false }) {
  return (
    <Link
      href={`/resep/${recipe.id}`}
      className="menu-preview-item"
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate ? "true" : undefined}
    >
      <div className="menu-preview-photo">
        {recipe.foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/uploads/${recipe.foto}`} alt={duplicate ? "" : recipe.judul} />
        ) : (
          <div className={`menu-preview-placeholder menu-preview-placeholder-${index % 3}`} aria-hidden="true">
            <span>MasakAja</span>
          </div>
        )}
        <span className="menu-preview-number">0{(index % 9) + 1}</span>
      </div>
      <div className="menu-preview-details">
        <div>
          <span className="menu-preview-category">{recipe.kategori || "Resep pilihan"}</span>
          <h3>{recipe.judul}</h3>
        </div>
        <div className="menu-preview-meta">
          <span>{recipe.waktuMasak || 15} menit</span>
          <strong>{recipe.biaya || "Hemat"}</strong>
        </div>
      </div>
    </Link>
  );
}

export default function HomePreview({ recipes = [] }) {
  if (!recipes.length) {
    return (
      <div className="menu-preview-empty">
        Resep pilihan akan muncul di sini setelah tersedia.
      </div>
    );
  }

  const canMove = recipes.length > 2;

  return (
    <div className={`menu-preview-marquee ${canMove ? "is-moving" : ""}`}>
      <div className="menu-preview-track">
        {recipes.map((recipe, index) => (
          <PreviewItem key={recipe.id} recipe={recipe} index={index} />
        ))}
        {canMove && recipes.map((recipe, index) => (
          <PreviewItem key={`duplicate-${recipe.id}`} recipe={recipe} index={index} duplicate />
        ))}
      </div>
    </div>
  );
}

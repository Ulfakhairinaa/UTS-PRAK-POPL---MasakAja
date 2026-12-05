import Link from "next/link";
import HomePreview from "@/components/HomePreview";

export default function Home({ populer = [] }) {
  // Avoid reusing the fried-banana image as the hero backdrop.
  const heroPhoto = (
    populer.find((recipe) => recipe.foto && !/pisang|banana/i.test(recipe.judul || "")) ||
    populer.find((recipe) => recipe.foto && !/goreng/i.test(recipe.judul || "")) ||
    populer.find((recipe) => recipe.foto)
  )?.foto;

  return (
    <main className="home-page home-page-refresh">
      <section className="home-hero home-hero-photo" aria-labelledby="home-welcome-title">
        {heroPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="home-hero-background" src={`/uploads/${heroPhoto}`} alt="" aria-hidden="true" />
        ) : null}
        <div className="home-hero-overlay" aria-hidden="true" />

        <div className="home-copy home-copy-on-photo">
          <span className="eyebrow"><span className="eyebrow-dot" /> Resep enak, tetap ramah kantong</span>
          <h1 id="home-welcome-title">Masak enak,<br /><em>hemat tetap jaya.</em></h1>
          <p>Ide masakan simpel buat hari-hari sibuk. Temukan resep dari bahan yang ada, waktu yang kamu punya, dan budget yang pas.</p>
          <form action="/resep" className="home-search">
            <label className="sr-only" htmlFor="home-recipe-search">Cari resep</label>
            <span aria-hidden="true">⌕</span>
            <input id="home-recipe-search" name="q" type="text" placeholder="Lagi pengin masak apa?" />
            <button type="submit">Cari resep <span aria-hidden="true">↗</span></button>
          </form>
          <Link href="/resep" className="home-browse">Jelajahi semua resep <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-menu-preview" aria-labelledby="home-menu-title">
        <div className="home-preview-heading">
          <div>
            <span className="eyebrow">DARI DAPUR MASAKAJA</span>
            <h2 id="home-menu-title">Lagi pengin makan apa?</h2>
          </div>
          <Link href="/resep">Lihat semua resep <span aria-hidden="true">→</span></Link>
        </div>
        <HomePreview recipes={populer} />
      </section>

    </main>
  );
}

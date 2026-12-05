import Link from "next/link";

export default function AuthForm({
  title, showName, action, pending, error,
  submitLabel, altText, altHref, altLabel,
}) {
  const isRegister = Boolean(showName);

  return (
    <main className="auth-page">
      <section className="auth-showcase" aria-label="Tentang MasakAja">
        <Link href="/" className="auth-brand">
          <span className="auth-brand-mark" aria-hidden="true">m</span>
          MasakAja
        </Link>

        <div className="auth-showcase-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> DAPUR IDE HARIANMU</span>
          <h1>Masak enak,<br /><em>lebih mudah.</em></h1>
          <p>Temukan inspirasi masakan sederhana, atur menu mingguan, dan bagikan resep favoritmu. Semua dimulai dari bahan yang kamu punya.</p>
        </div>

        <div className="auth-showcase-art" aria-hidden="true">
          <div className="auth-art-glow" />
          <div className="auth-art-plate"><div className="auth-art-food"><i /><i /><i /><i /><b /></div></div>
          <span className="auth-art-tag auth-art-tag-top">IDE MASAK HARI INI <strong>✦</strong></span>
          <span className="auth-art-tag auth-art-tag-bottom"><strong>01</strong> Masak dari yang ada</span>
        </div>
        <p className="auth-showcase-foot">RESEP SEDERHANA · BAHAN MUDAH · BUDGET TERJAGA</p>
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <Link href="/" className="auth-mobile-brand"><span className="auth-brand-mark">m</span> MasakAja</Link>
          <span className="auth-kicker">{isRegister ? "MULAI PERJALANANMU" : "SELAMAT DATANG KEMBALI"}</span>
          <h2>{isRegister ? "Buat akun baru" : "Senang melihatmu lagi."}</h2>
          <p className="auth-intro">{isRegister ? "Daftar untuk menyimpan resep dan merencanakan menu favoritmu." : "Masuk dan temukan lagi inspirasi masakan favoritmu."}</p>

          <form action={action} className="auth-fields">
            {showName && (
              <label>Nama
                <input name="name" required autoComplete="name" placeholder="Nama kamu" />
              </label>
            )}
            <label>Email
              <input name="email" type="email" required autoComplete="email" placeholder="nama@email.com" />
            </label>
            <label>Password
              <input name="password" type="password" required minLength={6} autoComplete={isRegister ? "new-password" : "current-password"} placeholder="Minimal 6 karakter" />
            </label>

            {error && <p className="auth-error" role="alert">{error}</p>}

            <button disabled={pending} type="submit">
              <span>{pending ? "Memproses..." : submitLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-switch">{altText} <Link href={altHref}>{altLabel}</Link></p>
          <p className="auth-note">Dengan melanjutkan, kamu bisa menyimpan resep, memberi rating, dan menyusun menu mingguanmu.</p>
        </div>
      </section>
    </main>
  );
}

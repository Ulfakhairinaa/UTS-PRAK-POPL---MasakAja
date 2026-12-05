import Link from "next/link";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="site-nav" aria-label="Navigasi utama">
      <div className="site-nav-inner">
        <Link href="/" className="site-brand"><span className="site-brand-mark">m</span><span>MasakAja</span></Link>

        <div className="site-nav-links">
          <Link href="/">Home</Link>
          <Link href="/resep">Resep</Link>
          <Link href="/cari-bahan">Cari by Bahan</Link>
          {user && <>
            <Link href="/favorit">Favorit</Link>
            <Link href="/menu-mingguan">Menu Mingguan</Link>
            <Link href="/kirim-resep">Kirim Resep</Link>
            <Link href="/resep-saya">Resep Saya</Link>
          </>}
          {user?.role === "ADMIN" && <Link href="/admin">Admin</Link>}
        </div>

        <div className="site-nav-account">
          {user ? (
            <>
              <span className="site-user-name">{user.name}</span>
              <form action={onLogout}><button className="site-logout">Keluar</button></form>
            </>
          ) : (
            <><Link href="/login" className="site-login">Masuk</Link><Link href="/register" className="site-register">Daftar</Link></>
          )}
        </div>
      </div>
    </nav>
  );
}

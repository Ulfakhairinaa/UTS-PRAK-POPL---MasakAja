import Link from "next/link";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <Link href="/" className="text-xl font-bold text-orange-600">
          MasakAja
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <Link href="/resep" className="hover:text-orange-600">Resep</Link>
          <Link href="/cari-bahan" className="hover:text-orange-600">
            Cari by Bahan
          </Link>

          {user && (
            <>
              <Link href="/favorit" className="hover:text-orange-600">
                Favorit
              </Link>

              <Link href="/menu-mingguan" className="hover:text-orange-600">
                Menu Mingguan
              </Link>

              <Link href="/kirim-resep" className="hover:text-orange-600">
                Kirim Resep
              </Link>

              <Link href="/resep-saya" className="hover:text-orange-600">
                Resep Saya
              </Link>
            </>
          )}

          {user?.role === "ADMIN" && (
            <Link href="/admin" className="hover:text-orange-600">
              Admin
            </Link>
          )}

          {user ? (
            <form action={onLogout} className="flex items-center gap-2">
              <span className="text-gray-600">{user.name}</span>
              <button className="text-orange-600 hover:underline">
                Keluar
              </button>
            </form>
          ) : (
            <>
              <Link href="/login" className="hover:text-orange-600">Masuk</Link>
              <Link href="/register" className="hover:text-orange-600">Daftar</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
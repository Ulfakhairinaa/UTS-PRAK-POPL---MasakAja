import "./globals.css";
import NavbarContainer from "@/containers/NavbarContainer";

export const metadata = {
  title: "MasakAja",
  description: "Katalog resep hemat untuk anak kos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <NavbarContainer />
        {children}
      </body>
    </html>
  );
}
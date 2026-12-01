import { auth } from "@/auth";
import Navbar from "@/components/Navbar";
import { logoutAction } from "@/app/actions/auth";

export default async function NavbarContainer() {
  const session = await auth();
  return <Navbar user={session?.user ?? null} onLogout={logoutAction} />;
}
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import RegisterContainer from "@/containers/RegisterContainer";

export default async function RegisterPage() {
  const session = await auth();
  if (session) redirect("/");
  return <RegisterContainer />;
}
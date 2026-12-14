import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AppChrome from "@/components/AppChrome";
import UsersIndex from "@/components/UsersIndex";
export default async function UsersPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  return <AppChrome currentUser={user} context="User list"><UsersIndex /></AppChrome>;
}

import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AppChrome from "@/components/AppChrome";
import PhotoDetail from "@/components/PhotoDetail";
export default async function PhotoPage({ params }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  return <AppChrome currentUser={user} context="Photo detail"><PhotoDetail photoId={params.id} /></AppChrome>;
}

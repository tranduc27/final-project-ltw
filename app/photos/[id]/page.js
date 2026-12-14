import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AppChrome from "@/components/AppChrome";
import UserPhotos from "@/components/UserPhotos";
export default async function UserPhotosPage({ params }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  return <AppChrome currentUser={user} context="Photos"><UserPhotos userId={params.id} /></AppChrome>;
}

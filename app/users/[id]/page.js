import { notFound, redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { getUser, publicUser } from "@/lib/db";
import AppChrome from "@/components/AppChrome";
import UserDetail from "@/components/UserDetail";

export default async function UserPage({ params }) {
  const viewer = await currentUser();
  if (!viewer) redirect("/login");
  const profile = publicUser(await getUser(params.id));
  if (!profile) notFound();
  return <AppChrome currentUser={viewer} context={`${profile.first_name} ${profile.last_name}`}><UserDetail user={profile} /></AppChrome>;
}

import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AppChrome from "@/components/AppChrome";
import UploadForm from "@/components/UploadForm";

export default async function UploadPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  return <AppChrome currentUser={user} context="Add photo"><UploadForm /></AppChrome>;
}

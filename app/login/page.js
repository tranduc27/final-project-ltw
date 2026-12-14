import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import LoginRegister from "@/components/LoginRegister";

export default async function LoginPage() {
  const user = await currentUser();
  if (user) redirect(`/users/${user._id}`);
  return <><header style={{ height: 72, borderBottom: "1px solid #dfdfd7", padding: "0 clamp(25px, 5vw, 80px)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fbfaf5" }}><p style={{ color: "#78817d", margin: 0, font: '500 10px "DM Mono", monospace', letterSpacing: "0.13em", textTransform: "uppercase" }}>Trần Đình Đức</p><strong style={{ color: "#202427", fontSize: 14 }}>Please Login</strong></header><LoginRegister /></>;
}

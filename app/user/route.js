import { NextResponse } from "next/server";
import { createUser, findUserByLogin, publicUser } from "@/lib/db";
import { badRequest } from "@/lib/http";

export async function POST(request) {
  const data = await request.json().catch(() => ({}));
  const required = ["login_name", "password", "first_name", "last_name"];
  const missing = required.find((key) => !String(data[key] || "").trim());
  if (missing) return badRequest(`${missing.replace("_", " ")} is required.`);
  const loginName = String(data.login_name).trim();
  if (await findUserByLogin(loginName)) return badRequest("That login name is already in use.");
  const user = await createUser({ login_name: loginName, password: String(data.password), first_name: String(data.first_name).trim(), last_name: String(data.last_name).trim(), location: String(data.location || "").trim(), description: String(data.description || "").trim(), occupation: String(data.occupation || "").trim() });
  return NextResponse.json(publicUser(user), { status: 201 });
}

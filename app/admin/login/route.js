import { NextResponse } from "next/server";
import { createSession, sessionCookie } from "@/lib/auth";
import { findUserByLogin, publicUser, verifyPassword } from "@/lib/db";
import { badRequest } from "@/lib/http";

export async function POST(request) {
  const { login_name, password } = await request.json().catch(() => ({}));
  if (!String(login_name || "").trim() || !String(password || "")) return badRequest("Login name and password are required.");
  const user = await findUserByLogin(String(login_name).trim());
  if (!verifyPassword(user, String(password))) return badRequest("Login name or password is incorrect.");
  const response = NextResponse.json(publicUser(user));
  response.cookies.set(sessionCookie(createSession(user.id)));
  return response;
}

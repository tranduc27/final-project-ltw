import { NextResponse } from "next/server";
import { clearSession, sessionToken } from "@/lib/auth";
import { apiUser, badRequest } from "@/lib/http";

export async function POST() {
  if (!await apiUser()) return badRequest("No user is currently logged in.");
  clearSession(sessionToken());
  const response = NextResponse.json({ ok: true });
  response.cookies.set({ name: "photo_share_session", value: "", path: "/", maxAge: 0 });
  return response;
}

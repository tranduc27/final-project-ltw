import { NextResponse } from "next/server";
import { getUser, publicUser } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET(_request, { params }) {
  if (!await apiUser()) return unauthorized();
  const user = publicUser(await getUser(params.id));
  return user ? NextResponse.json(user) : NextResponse.json({ error: "User not found." }, { status: 404 });
}

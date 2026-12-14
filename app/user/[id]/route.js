import { NextResponse } from "next/server";
import { getUser, isValidId, publicUser } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET(_request, { params }) {
  if (!await apiUser()) return unauthorized();
  const user = await getUser(params.id);
  if (!isValidId(params.id) || !user) return NextResponse.json({ error: "The supplied user id is invalid." }, { status: 400 });
  return NextResponse.json(publicUser(user));
}

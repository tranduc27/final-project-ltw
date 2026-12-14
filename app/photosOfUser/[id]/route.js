import { NextResponse } from "next/server";
import { isValidId, photosForUser } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET(_request, { params }) {
  if (!await apiUser()) return unauthorized();
  const photos = await photosForUser(params.id);
  if (!isValidId(params.id) || !photos) return NextResponse.json({ error: "The supplied user id is invalid." }, { status: 400 });
  return NextResponse.json(photos);
}

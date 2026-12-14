import { NextResponse } from "next/server";
import { detailedPhoto } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET(_request, { params }) {
  if (!await apiUser()) return unauthorized();
  const photo = await detailedPhoto(params.id);
  return photo ? NextResponse.json(photo) : NextResponse.json({ error: "Photo not found." }, { status: 404 });
}

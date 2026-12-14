import { NextResponse } from "next/server";
import { addComment } from "@/lib/db";
import { apiUser, badRequest, unauthorized } from "@/lib/http";

export async function POST(request, { params }) {
  const user = await apiUser();
  if (!user) return unauthorized();
  const { comment } = await request.json().catch(() => ({}));
  const text = String(comment || "").trim();
  if (!text) return badRequest("A comment cannot be empty.");
  const created = await addComment(params.photo_id, user._id, text);
  if (!created) return NextResponse.json({ error: "Photo not found." }, { status: 404 });
  return NextResponse.json(created, { status: 201 });
}

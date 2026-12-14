import { NextResponse } from "next/server";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { createPhoto } from "@/lib/db";
import { apiUser, badRequest, unauthorized } from "@/lib/http";

export const runtime = "nodejs";

export async function POST(request) {
  const user = await apiUser();
  if (!user) return unauthorized();
  let form;
  try {
    form = await request.formData();
  } catch {
    return badRequest("Please choose an image file.");
  }
  const image = form.get("photo");
  if (!image || typeof image.arrayBuffer !== "function" || image.size === 0) return badRequest("Please choose an image file.");
  if (!String(image.type || "").startsWith("image/")) return badRequest("Only image files may be uploaded.");
  if (image.size > 8 * 1024 * 1024) return badRequest("Image must be 8 MB or smaller.");
  const extension = image.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "jpg";
  const filename = `${crypto.randomUUID()}.${extension}`;
  const destination = path.join(process.cwd(), "public", "uploads", filename);
  await fs.writeFile(destination, Buffer.from(await image.arrayBuffer()));
  const photo = await createPhoto({ userId: user._id, fileName: `/uploads/${filename}`, caption: String(form.get("caption") || "").trim() });
  return NextResponse.json(photo, { status: 201 });
}

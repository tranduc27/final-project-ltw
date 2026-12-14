import { NextResponse } from "next/server";
import { listNavigationUsers, navigationUser } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET() {
  if (!await apiUser()) return unauthorized();
  return NextResponse.json((await listNavigationUsers()).map(navigationUser));
}

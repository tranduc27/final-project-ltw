import { NextResponse } from "next/server";
import SchemaInfo from "@/db/schemaInfo";
import { connectMongo } from "@/lib/db";
import { apiUser, unauthorized } from "@/lib/http";

export async function GET() {
  if (!await apiUser()) return unauthorized();
  await connectMongo();
  const info = await SchemaInfo.findOne({}).lean().exec();
  return NextResponse.json(info ? { ...info, _id: String(info._id) } : {});
}

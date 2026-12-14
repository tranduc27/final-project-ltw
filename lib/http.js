import { NextResponse } from "next/server";
import { currentUser } from "./auth";

export function unauthorized() { return NextResponse.json({ error: "Please login to continue." }, { status: 401 }); }
export async function apiUser() { return currentUser(); }
export function badRequest(error) { return NextResponse.json({ error }, { status: 400 }); }

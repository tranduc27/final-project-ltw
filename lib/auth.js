import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getUser, publicUser } from "./db";

const sessions = globalThis.__photoShareSessions || new Map();
globalThis.__photoShareSessions = sessions;
const COOKIE = "photo_share_session";

export function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, userId);
  return token;
}
export function clearSession(token) { if (token) sessions.delete(token); }
export async function currentUser() {
  const token = cookies().get(COOKIE)?.value;
  return token ? publicUser(await getUser(sessions.get(token))) : null;
}
export async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}
export function sessionCookie(token) {
  return { name: COOKIE, value: token, httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 };
}
export function sessionToken() { return cookies().get(COOKIE)?.value; }

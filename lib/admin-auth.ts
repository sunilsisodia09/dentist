import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "smile_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;
function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  return value;
}
function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}
export function verifyCredentials(id: string, password: string) {
  const expectedId = process.env.ADMIN_ID || "";
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  if (!expectedId || !expectedPassword) return false;
  const safeEqual = (left: string, right: string) => {
    const a = Buffer.from(left), b = Buffer.from(right);
    return a.length === b.length && timingSafeEqual(a, b);
  };
  return safeEqual(id, expectedId) && safeEqual(password, expectedPassword);
}
export function createSession() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_SECONDS * 1000 })).toString("base64url");
  return `${payload}.${signature(payload)}`;
}
export function validSession(token?: string) {
  if (!token) return false;
  const [payload, supplied] = token.split(".");
  if (!payload || !supplied) return false;
  const expected = signature(payload);
  const a = Buffer.from(supplied), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()).exp > Date.now(); }
  catch { return false; }
}
export async function isAdmin() {
  const jar = await cookies();
  return validSession(jar.get(COOKIE_NAME)?.value);
}
export const adminCookie = COOKIE_NAME;
export const sessionMaxAge = SESSION_SECONDS;

import { NextResponse } from "next/server";
import { adminCookie, createSession, sessionMaxAge, verifyCredentials } from "@/lib/admin-auth";
export async function POST(request: Request) {
  try {
    const { id, password } = await request.json();
    if (typeof id !== "string" || typeof password !== "string" || !verifyCredentials(id, password))
      return NextResponse.json({ error: "Invalid admin ID or password." }, { status: 401 });
    const response = NextResponse.json({ success: true });
    response.cookies.set(adminCookie, createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: sessionMaxAge });
    return response;
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}

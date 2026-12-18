import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { addContent, isContentType, listContent } from "@/lib/cms-store";
import type { ContentType } from "@/lib/cms-store";
export async function GET(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const type = new URL(request.url).searchParams.get("type");
  if (type && !isContentType(type)) return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  const contentType: ContentType | undefined = type
    ? (type as ContentType)
    : undefined;

  return NextResponse.json(await listContent(contentType));
}
export async function POST(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try { const body = await request.json(); if (!isContentType(body.type) || !body.title) return NextResponse.json({ error: "Content type and title are required." }, { status: 400 }); return NextResponse.json(await addContent(body.type, body), { status: 201 }); }
  catch { return NextResponse.json({ error: "Invalid content data." }, { status: 400 }); }
}


import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { deleteContent, updateContent } from "@/lib/cms-store";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try { const { id } = await context.params; const item = await updateContent(id, await request.json()); return item ? NextResponse.json(item) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
  catch { return NextResponse.json({ error: "Invalid content data." }, { status: 400 }); }
}
export async function DELETE(_: Request, context: Context) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params; return await deleteContent(id) ? NextResponse.json({ success: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

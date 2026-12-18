import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type ContentType = "testimonials" | "blogs" | "videos" | "gallery" | "doctors" | "faqs" | "homepage";
export type CMSItem = { id: string; type: ContentType; title: string; status?: "published" | "draft"; createdAt: string; updatedAt: string; [key: string]: unknown };
const storePath = path.join(process.cwd(), "data", "cms-content.json");
const allowed: ContentType[] = ["testimonials", "blogs", "videos", "gallery", "doctors", "faqs", "homepage"];
export function isContentType(value: string): value is ContentType { return allowed.includes(value as ContentType); }
async function readAll(): Promise<CMSItem[]> {
  try { return JSON.parse(await fs.readFile(storePath, "utf8")) as CMSItem[]; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return []; throw error; }
}
async function writeAll(items: CMSItem[]) {
  await fs.mkdir(path.dirname(storePath), { recursive: true });
  const temp = `${storePath}.tmp`;
  await fs.writeFile(temp, JSON.stringify(items, null, 2), "utf8");
  await fs.rename(temp, storePath);
}
export async function listContent(type?: ContentType) { const all = await readAll(); return type ? all.filter(x => x.type === type) : all; }
export async function addContent(type: ContentType, input: Record<string, unknown>) {
  const now = new Date().toISOString();
  const item: CMSItem = { ...input, id: randomUUID(), type, title: String(input.title || "Untitled"), status: input.status === "draft" ? "draft" : "published", createdAt: now, updatedAt: now };
  const all = await readAll(); all.unshift(item); await writeAll(all); return item;
}
export async function updateContent(id: string, input: Record<string, unknown>) {
  const all = await readAll(); const index = all.findIndex(x => x.id === id); if (index < 0) return null;
  all[index] = { ...all[index], ...input, id, type: all[index].type, createdAt: all[index].createdAt, updatedAt: new Date().toISOString(), status: input.status === "draft" ? "draft" : "published" };
  await writeAll(all); return all[index];
}
export async function deleteContent(id: string) { const all = await readAll(); const next = all.filter(x => x.id !== id); if (next.length === all.length) return false; await writeAll(next); return true; }

import { listContent } from "@/lib/cms-store";
import type { ContentType } from "@/lib/cms-store";
import { NextResponse } from "next/server";
import { isContentType } from "@/lib/cms-store";

export async function GET(request: Request) {
  try {
    const type = new URL(request.url).searchParams.get("type");

    if (type && !isContentType(type)) {
      return NextResponse.json(
        { error: "Invalid content type" },
        { status: 400 }
      );
    }

    const contentType: ContentType | undefined = type
      ? (type as ContentType)
      : undefined;

    const items = await listContent(contentType);

    return NextResponse.json(items, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Admin content GET error:", error);

    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}





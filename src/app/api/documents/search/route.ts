import { NextRequest, NextResponse } from "next/server";
import { searchDocumentsBrief } from "@/server/documents";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const trimmed = q.slice(0, 120);
  const result = await searchDocumentsBrief(trimmed);

  return NextResponse.json({
    items: result.items,
    dbConfigured: result.dbConfigured,
  });
}

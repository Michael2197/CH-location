import { NextResponse } from "next/server";

import { getBlogsArchivePayload } from "@/lib/blogs-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const limit = Math.max(1, Number(searchParams.get("limit") ?? "12") || 12);

  try {
    const { data, hasNextPage, totalPages } = await getBlogsArchivePayload({
      limit,
      page,
    });

    return NextResponse.json({
      data,
      hasNextPage,
      limit,
      page,
      totalPages,
    });
  } catch {
    return NextResponse.json(
      {
        data: [],
        hasNextPage: false,
        limit,
        page,
        totalPages: 1,
      },
      { status: 200 },
    );
  }
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "20");
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    const seriesId = searchParams.get("seriesId");
    const eventId = searchParams.get("eventId");
    const eraId = searchParams.get("eraId");
    const search = searchParams.get("search");
    const sortBy = searchParams.get("sortBy") ?? "readingOrder";

    if (seriesId) where.seriesId = seriesId;
    if (eventId) where.eventId = eventId;
    if (eraId) where.eraId = eraId;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { writer: { contains: search, mode: "insensitive" } },
        { artist: { contains: search, mode: "insensitive" } },
      ];
    }

    const orderBy: Record<string, unknown> =
      sortBy === "alphabetical"
        ? { title: "asc" }
        : sortBy === "recent"
        ? { createdAt: "desc" }
        : { readingOrderPosition: "asc" };

    const include: Record<string, unknown> = {
      series: true,
      era: true,
      event: true,
    };

    if (session?.user) {
      include.readingProgress = { where: { userId: (session.user as { id: string }).id } };
    }

    const [comics, totalCount] = await Promise.all([
      prisma.comic.findMany({
        where,
        include,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.comic.count({ where }),
    ]);

    return NextResponse.json({
      comics,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch comics" },
      { status: 500 }
    );
  }
}

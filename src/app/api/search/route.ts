import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.toLowerCase() ?? "";
    const type = searchParams.get("type") ?? "all";

    if (!query) {
      return NextResponse.json({ results: [] });
    }

    const results: {
      type: string;
      id: string;
      name: string;
      description?: string;
    }[] = [];

    if (type === "all" || type === "comics") {
      const searchLower = query.toLowerCase();
      const comics = await prisma.comic.findMany({
        where: {
          OR: [
            { title: { contains: searchLower } },
            { description: { contains: searchLower } },
          ],
        },
        include: { series: true },
        take: 10,
      });

      for (const comic of comics) {
        results.push({
          type: "comic",
          id: comic.id,
          name: comic.title,
          description: `${comic.series.name} #${comic.issueNumber}`,
        });
      }
    }

    if (type === "all" || type === "characters") {
      const searchLower = query.toLowerCase();
      const matchedCharacters = await prisma.character.findMany({
        where: {
          OR: [
            { name: { contains: searchLower } },
            { realName: { contains: searchLower } },
          ],
        },
        take: 10,
      });

      for (const character of matchedCharacters) {
        results.push({
          type: "character",
          id: character.id,
          name: character.name,
          description: character.realName ?? "",
        });
      }
    }

    if (type === "all" || type === "events") {
      const searchLower = query.toLowerCase();
      const events = await prisma.event.findMany({
        where: {
          OR: [
            { name: { contains: searchLower } },
            { description: { contains: searchLower } },
          ],
        },
        include: { era: true },
        take: 10,
      });

      for (const event of events) {
        results.push({
          type: "event",
          id: event.id,
          name: event.name,
          description: event.description,
        });
      }
    }

    if (type === "all" || type === "series") {
      const searchLower = query.toLowerCase();
      const seriesList = await prisma.series.findMany({
        where: {
          OR: [
            { name: { contains: searchLower } },
            { description: { contains: searchLower } },
          ],
        },
        take: 10,
      });

      for (const s of seriesList) {
        results.push({
          type: "series",
          id: s.id,
          name: s.name,
          description: `${s.startYear} - ${s.endYear ?? "Present"}`,
        });
      }
    }

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to search" },
      { status: 500 }
    );
  }
}

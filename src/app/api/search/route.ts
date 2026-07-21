import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ERAS } from "@/constants/eras";
import { EVENTS } from "@/constants/events";
import { CHARACTERS } from "@/constants/characters";
import { SERIES } from "@/constants/series";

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
      const comics = await prisma.comic.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { writer: { contains: query, mode: "insensitive" } },
            { artist: { contains: query, mode: "insensitive" } },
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
      const matchedCharacters = CHARACTERS.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          (c.realName && c.realName.toLowerCase().includes(query))
      );

      for (const character of matchedCharacters.slice(0, 10)) {
        results.push({
          type: "character",
          id: character.id,
          name: character.name,
          description: character.realName ?? "",
        });
      }
    }

    if (type === "all" || type === "events") {
      const events = await prisma.event.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        },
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
      const seriesList = await prisma.series.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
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

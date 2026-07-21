import { prisma } from "@/lib/prisma";
import { getEras, getEvents, getSeries } from "@/lib/data";
import ComicsClient from "./comics-client";

export default async function ComicsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string; seriesId?: string; eventId?: string; eraId?: string; search?: string; sortBy?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page ?? "1");
  const limit = parseInt(params.limit ?? "20");
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};
  if (params.seriesId) where.seriesId = params.seriesId;
  if (params.eventId) where.eventId = params.eventId;
  if (params.eraId) where.eraId = params.eraId;
  if (params.search) {
    where.OR = [
      { title: { contains: params.search, mode: "insensitive" } },
      { writer: { contains: params.search, mode: "insensitive" } },
      { artist: { contains: params.search, mode: "insensitive" } },
    ];
  }

  const [comics, totalCount, eras, events, series] = await Promise.all([
    prisma.comic.findMany({
      where,
      include: {
        series: true,
        era: true,
        event: true,
        readingProgress: true,
      },
      orderBy: params.sortBy === "alphabetical" ? { title: "asc" } : params.sortBy === "recent" ? { createdAt: "desc" } : { readingOrderPosition: "asc" },
      skip,
      take: limit,
    }),
    prisma.comic.count({ where }),
    getEras(),
    getEvents(),
    getSeries(),
  ]);

  return (
    <ComicsClient
      initialComics={comics}
      totalCount={totalCount}
      eras={eras}
      events={events}
      series={series}
    />
  );
}

import { prisma } from "@/lib/prisma";
import { Comic, Character, Event, Era, Series, Team, Creator, StoryArc, ComicWithRelations } from "@/types";

export async function getEras(): Promise<Era[]> {
  return prisma.era.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getEraBySlug(slug: string): Promise<Era | null> {
  return prisma.era.findUnique({ where: { slug } });
}

export async function getEvents(): Promise<(Event & { era: Era })[]> {
  return prisma.event.findMany({
    include: { era: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getEventBySlug(slug: string): Promise<(Event & { era: Era }) | null> {
  return prisma.event.findUnique({
    where: { slug },
    include: { era: true },
  });
}

export async function getSeries(): Promise<Series[]> {
  return prisma.series.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getCharacters(): Promise<Character[]> {
  return prisma.character.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getCharacterBySlug(slug: string): Promise<Character | null> {
  return prisma.character.findUnique({ where: { slug } });
}

export async function getTeams(): Promise<Team[]> {
  return prisma.team.findMany({ orderBy: { sortOrder: "asc" } });
}

const comicInclude = {
  series: true,
  era: true,
  event: { include: { era: true } as Record<string, unknown> },
  characters: { include: { character: true } },
  teams: { include: { team: true } },
  creators: { include: { creator: true } },
  storyArcs: { include: { storyArc: { include: { event: { include: { era: true } as Record<string, unknown> } } as Record<string, unknown> } } as Record<string, unknown> },
};

export async function getComics(options?: {
  seriesId?: string;
  eventId?: string;
  eraId?: string;
  characterId?: string;
  search?: string;
  sortBy?: string;
  skip?: number;
  take?: number;
}): Promise<{ comics: ComicWithRelations[]; totalCount: number }> {
  const {
    seriesId,
    eventId,
    eraId,
    characterId,
    search,
    sortBy = "readingOrder",
    skip = 0,
    take = 20,
  } = options || {};

  const where: Record<string, unknown> = {};
  if (seriesId) where.seriesId = seriesId;
  if (eventId) where.eventId = eventId;
  if (eraId) where.eraId = eraId;
  if (search) {
    const searchLower = search.toLowerCase();
    where.OR = [
      { title: { contains: searchLower } },
      { description: { contains: searchLower } },
    ];
  }

  const orderBy: Record<string, unknown> =
    sortBy === "alphabetical"
      ? { title: "asc" }
      : sortBy === "recent"
      ? { createdAt: "desc" }
      : sortBy === "releaseDate"
      ? { releaseDate: "asc" }
      : { readingOrderPosition: "asc" };

  const [comics, totalCount] = await Promise.all([
    prisma.comic.findMany({
      where,
      include: comicInclude,
      orderBy,
      skip,
      take,
    }),
    prisma.comic.count({ where }),
  ]);

  return { comics: comics as unknown as ComicWithRelations[], totalCount };
}

export async function getComicById(id: string): Promise<ComicWithRelations | null> {
  return prisma.comic.findUnique({
    where: { id },
    include: comicInclude,
  }) as unknown as Promise<ComicWithRelations | null>;
}

export async function getComicsByCharacter(characterId: string): Promise<ComicWithRelations[]> {
  const comicCharacters = await prisma.comicCharacter.findMany({
    where: { characterId },
    include: {
      comic: { include: comicInclude },
    },
  });
  return comicCharacters.map(cc => cc.comic) as unknown as ComicWithRelations[];
}

export async function getComicsByEvent(eventId: string): Promise<ComicWithRelations[]> {
  return prisma.comic.findMany({
    where: { eventId },
    include: comicInclude,
    orderBy: { readingOrderPosition: "asc" },
  }) as unknown as ComicWithRelations[];
}

export async function getComicsByEra(eraId: string): Promise<ComicWithRelations[]> {
  return prisma.comic.findMany({
    where: { eraId },
    include: comicInclude,
    orderBy: { readingOrderPosition: "asc" },
  }) as unknown as ComicWithRelations[];
}

export async function getPreviousComic(currentId: string): Promise<ComicWithRelations | null> {
  const current = await prisma.comic.findUnique({
    where: { id: currentId },
    select: { readingOrderPosition: true },
  });
  if (!current) return null;

  return prisma.comic.findFirst({
    where: { readingOrderPosition: { lt: current.readingOrderPosition } },
    include: comicInclude,
    orderBy: { readingOrderPosition: "desc" },
  }) as unknown as Promise<ComicWithRelations | null>;
}

export async function getNextComic(currentId: string): Promise<ComicWithRelations | null> {
  const current = await prisma.comic.findUnique({
    where: { id: currentId },
    select: { readingOrderPosition: true },
  });
  if (!current) return null;

  return prisma.comic.findFirst({
    where: { readingOrderPosition: { gt: current.readingOrderPosition } },
    include: comicInclude,
    orderBy: { readingOrderPosition: "asc" },
  }) as unknown as Promise<ComicWithRelations | null>;
}

export async function getRelatedComics(eventId: string | null, eraId: string, currentId: string): Promise<ComicWithRelations[]> {
  const where: Record<string, unknown> = {
    id: { not: currentId },
    OR: [
      ...(eventId ? [{ eventId }] : []),
      { eraId },
    ],
  };

  return prisma.comic.findMany({
    where,
    include: comicInclude,
    take: 6,
  }) as unknown as ComicWithRelations[];
}

export async function getCreators(): Promise<Creator[]> {
  return prisma.creator.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function getStoryArcs(): Promise<(StoryArc & { event: Event | null })[]> {
  return prisma.storyArc.findMany({
    include: { event: { include: { era: true } } },
    orderBy: { sortOrder: "asc" },
  });
}

export async function searchComics(query: string): Promise<ComicWithRelations[]> {
  const searchLower = query.toLowerCase();
  return prisma.comic.findMany({
    where: {
      OR: [
        { title: { contains: searchLower } },
        { description: { contains: searchLower } },
      ],
    },
    include: comicInclude,
    take: 10,
  }) as unknown as ComicWithRelations[];
}

export async function searchCharacters(query: string): Promise<Character[]> {
  const searchLower = query.toLowerCase();
  return prisma.character.findMany({
    where: {
      OR: [
        { name: { contains: searchLower } },
        { realName: { contains: searchLower } },
      ],
    },
    take: 10,
  });
}

export async function searchEvents(query: string): Promise<(Event & { era: Era })[]> {
  const searchLower = query.toLowerCase();
  return prisma.event.findMany({
    where: {
      OR: [
        { name: { contains: searchLower } },
        { description: { contains: searchLower } },
      ],
    },
    include: { era: true },
    take: 10,
  });
}

export async function searchSeries(query: string): Promise<Series[]> {
  const searchLower = query.toLowerCase();
  return prisma.series.findMany({
    where: {
      OR: [
        { name: { contains: searchLower } },
        { description: { contains: searchLower } },
      ],
    },
    take: 10,
  });
}

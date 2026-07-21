import { Comic, Series, Era, Event, Character, Team, ComicCharacter, ComicTeam, UserReadingProgress, UserFavorite, UserNote, UserRating } from "@/types";

export const MOCK_COMICS: Comic[] = [
  {
    id: "giant-size-x-men-1",
    seriesId: "giant-size-x-men",
    series: {
      id: "giant-size-x-men",
      name: "Giant-Size X-Men",
      slug: "giant-size-x-men",
      startYear: 1975,
      endYear: 1975,
      totalIssues: 1,
      description: "A one-shot special that redefined the X-Men.",
      marvelUrl: "https://marvel.com",
      imageUrl: null,
      sortOrder: 2,
      isCanon: true,
      isOngoing: false,
    },
    issueNumber: "1",
    title: "Giant-Size X-Men #1",
    description: "Professor X recruits an international team of mutants to rescue the original X-Men from the living island Krakoa.",
    releaseDate: new Date("1975-05-01"),
    coverImage: null,
    pageCount: 68,
    estimatedReadingTime: 30,
    marvelUnlimitedUrl: "https://marvel.com",
    writer: "Len Wein",
    artist: "Dave Cockrum",
    colorist: "Glynis Wein",
    letterer: "John Costanza",
    editor: "Larry Hama",
    storyArc: "Krakoa",
    eventId: null,
    event: null,
    eraId: "bronze-age",
    era: {
      id: "bronze-age",
      name: "Bronze Age",
      slug: "bronze-age",
      description: "The transition period leading to Chris Claremont's legendary run.",
      startYear: 1970,
      endYear: 1975,
      color: "#CD7F32",
      imageUrl: null,
      sortOrder: 2,
      isActive: true,
    },
    readingOrderPosition: 1,
    isRequired: true,
    isCanon: true,
    isAlternateUniverse: false,
    difficulty: "medium",
    tags: "team,classic",
    collectedIn: "Essential X-Men Vol. 1",
    notes: null,
    characters: [
      { id: "1", comicId: "giant-size-x-men-1", characterId: "cyclops", character: { id: "cyclops", name: "Cyclops", realName: "Scott Summers", slug: "cyclops", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 1, isVillain: false, isMutant: true } },
      { id: "2", comicId: "giant-size-x-men-1", characterId: "marvel-girl", character: { id: "marvel-girl", name: "Marvel Girl", realName: "Jean Grey", slug: "marvel-girl", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 2, isVillain: false, isMutant: true } },
      { id: "3", comicId: "giant-size-x-men-1", characterId: "storm", character: { id: "storm", name: "Storm", realName: "Ororo Munroe", slug: "storm", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 3, isVillain: false, isMutant: true } },
      { id: "4", comicId: "giant-size-x-men-1", characterId: "wolverine", character: { id: "wolverine", name: "Wolverine", realName: "Logan", slug: "wolverine", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 4, isVillain: false, isMutant: true } },
      { id: "5", comicId: "giant-size-x-men-1", characterId: "nightcrawler", character: { id: "nightcrawler", name: "Nightcrawler", realName: "Kurt Wagner", slug: "nightcrawler", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 5, isVillain: false, isMutant: true } },
      { id: "6", comicId: "giant-size-x-men-1", characterId: "colossus", character: { id: "colossus", name: "Colossus", realName: "Piotr Rasputin", slug: "colossus", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 6, isVillain: false, isMutant: true } },
    ] as ComicCharacter[],
    teams: [
      { id: "t1", comicId: "giant-size-x-men-1", teamId: "x-men", team: { id: "x-men", name: "X-Men", slug: "x-men", description: "The original team of mutant heroes founded by Professor X.", imageUrl: null, sortOrder: 1 } },
    ] as ComicTeam[],
    readingProgress: { id: "rp1", userId: "user1", comicId: "giant-size-x-men-1", status: "completed", startedAt: new Date("2024-01-01"), completedAt: new Date("2024-01-02"), pagesRead: 68 },
  },
  {
    id: "uncanny-x-men-94",
    seriesId: "uncanny-x-men",
    series: {
      id: "uncanny-x-men",
      name: "Uncanny X-Men",
      slug: "uncanny-x-men",
      startYear: 1981,
      endYear: 2017,
      totalIssues: 544,
      description: "The flagship X-Men series.",
      marvelUrl: "https://marvel.com",
      imageUrl: null,
      sortOrder: 3,
      isCanon: true,
      isOngoing: false,
    },
    issueNumber: "94",
    title: "Uncanny X-Men #94",
    description: "The first issue of the revived X-Men series featuring the all-new team.",
    releaseDate: new Date("1975-08-01"),
    coverImage: null,
    pageCount: 36,
    estimatedReadingTime: 15,
    marvelUnlimitedUrl: "https://marvel.com",
    writer: "Chris Claremont",
    artist: "Dave Cockrum",
    colorist: "Glynis Wein",
    letterer: "John Costanza",
    editor: "Larry Hama",
    storyArc: "Second Genesis",
    eventId: null,
    event: null,
    eraId: "bronze-age",
    era: {
      id: "bronze-age",
      name: "Bronze Age",
      slug: "bronze-age",
      description: "The transition period leading to Chris Claremont's legendary run.",
      startYear: 1970,
      endYear: 1975,
      color: "#CD7F32",
      imageUrl: null,
      sortOrder: 2,
      isActive: true,
    },
    readingOrderPosition: 2,
    isRequired: true,
    isCanon: true,
    isAlternateUniverse: false,
    difficulty: "easy",
    tags: "team,classic",
    collectedIn: "Essential X-Men Vol. 1",
    notes: null,
    characters: [
      { id: "7", comicId: "uncanny-x-men-94", characterId: "cyclops", character: { id: "cyclops", name: "Cyclops", realName: "Scott Summers", slug: "cyclops", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 1, isVillain: false, isMutant: true } },
      { id: "8", comicId: "uncanny-x-men-94", characterId: "marvel-girl", character: { id: "marvel-girl", name: "Marvel Girl", realName: "Jean Grey", slug: "marvel-girl", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 2, isVillain: false, isMutant: true } },
      { id: "9", comicId: "uncanny-x-men-94", characterId: "beast", character: { id: "beast", name: "Beast", realName: "Hank McCoy", slug: "beast", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 3, isVillain: false, isMutant: true } },
      { id: "10", comicId: "uncanny-x-men-94", characterId: "angel", character: { id: "angel", name: "Angel", realName: "Warren Worthington III", slug: "angel", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 4, isVillain: false, isMutant: true } },
      { id: "11", comicId: "uncanny-x-men-94", characterId: "iceman", character: { id: "iceman", name: "Iceman", realName: "Bobby Drake", slug: "iceman", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 5, isVillain: false, isMutant: true } },
    ] as ComicCharacter[],
    teams: [
      { id: "t2", comicId: "uncanny-x-men-94", teamId: "x-men", team: { id: "x-men", name: "X-Men", slug: "x-men", description: "The original team of mutant heroes founded by Professor X.", imageUrl: null, sortOrder: 1 } },
    ] as ComicTeam[],
    readingProgress: { id: "rp2", userId: "user1", comicId: "uncanny-x-men-94", status: "reading", startedAt: new Date("2024-01-03"), completedAt: null, pagesRead: 20 },
  },
  {
    id: "uncanny-x-men-129",
    seriesId: "uncanny-x-men",
    series: {
      id: "uncanny-x-men",
      name: "Uncanny X-Men",
      slug: "uncanny-x-men",
      startYear: 1981,
      endYear: 2017,
      totalIssues: 544,
      description: "The flagship X-Men series.",
      marvelUrl: "https://marvel.com",
      imageUrl: null,
      sortOrder: 3,
      isCanon: true,
      isOngoing: false,
    },
    issueNumber: "129",
    title: "Uncanny X-Men #129",
    description: "The debut of the new X-Men team with Wolverine, Storm, Colossus, Nightcrawler, and Thunderbird.",
    releaseDate: new Date("1980-01-01"),
    coverImage: null,
    pageCount: 36,
    estimatedReadingTime: 15,
    marvelUnlimitedUrl: "https://marvel.com",
    writer: "Chris Claremont",
    artist: "John Byrne",
    colorist: "Glynis Wein",
    letterer: "John Costanza",
    editor: "Larry Hama",
    storyArc: "Second Genesis",
    eventId: null,
    event: null,
    eraId: "claremont-era",
    era: {
      id: "claremont-era",
      name: "Claremont Era",
      slug: "claremont-era",
      description: "Chris Claremont's 17-year run that defined the X-Men.",
      startYear: 1975,
      endYear: 1991,
      color: "#FFD700",
      imageUrl: null,
      sortOrder: 3,
      isActive: true,
    },
    readingOrderPosition: 3,
    isRequired: true,
    isCanon: true,
    isAlternateUniverse: false,
    difficulty: "easy",
    tags: "team,classic",
    collectedIn: "Essential X-Men Vol. 2",
    notes: null,
    characters: [
      { id: "12", comicId: "uncanny-x-men-129", characterId: "cyclops", character: { id: "cyclops", name: "Cyclops", realName: "Scott Summers", slug: "cyclops", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 1, isVillain: false, isMutant: true } },
      { id: "13", comicId: "uncanny-x-men-129", characterId: "storm", character: { id: "storm", name: "Storm", realName: "Ororo Munroe", slug: "storm", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 3, isVillain: false, isMutant: true } },
      { id: "14", comicId: "uncanny-x-men-129", characterId: "wolverine", character: { id: "wolverine", name: "Wolverine", realName: "Logan", slug: "wolverine", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 4, isVillain: false, isMutant: true } },
      { id: "15", comicId: "uncanny-x-men-129", characterId: "colossus", character: { id: "colossus", name: "Colossus", realName: "Piotr Rasputin", slug: "colossus", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 6, isVillain: false, isMutant: true } },
      { id: "16", comicId: "uncanny-x-men-129", characterId: "nightcrawler", character: { id: "nightcrawler", name: "Nightcrawler", realName: "Kurt Wagner", slug: "nightcrawler", description: null, powers: null, enemies: null, allies: null, imageUrl: null, sortOrder: 5, isVillain: false, isMutant: true } },
    ] as ComicCharacter[],
    teams: [
      { id: "t3", comicId: "uncanny-x-men-129", teamId: "x-men", team: { id: "x-men", name: "X-Men", slug: "x-men", description: "The original team of mutant heroes founded by Professor X.", imageUrl: null, sortOrder: 1 } },
    ] as ComicTeam[],
    readingProgress: { id: "rp3", userId: "user1", comicId: "uncanny-x-men-129", status: "not_started", startedAt: null, completedAt: null, pagesRead: 0 },
  },
];

export const MOCK_CHARACTERS = [
  { id: "cyclops", name: "Cyclops", realName: "Scott Summers", slug: "cyclops", description: "The field leader of the X-Men and one of Professor X's earliest students.", powers: "Optic blasts, tactical genius, leadership", enemies: "Magneto, Mister Sinister, Apocalypse", allies: "Jean Grey, Wolverine, Storm", imageUrl: null, sortOrder: 1, isVillain: false, isMutant: true },
  { id: "marvel-girl", name: "Marvel Girl", realName: "Jean Grey", slug: "marvel-girl", description: "One of the original X-Men and host of the Phoenix Force.", powers: "Telepathy, telekinesis, Phoenix Force", enemies: "Magneto, Dark Phoenix", allies: "Cyclops, Wolverine, Storm", imageUrl: null, sortOrder: 2, isVillain: false, isMutant: true },
  { id: "wolverine", name: "Wolverine", realName: "Logan", slug: "wolverine", description: "A mutant with regenerative healing, adamantium claws, and enhanced senses.", powers: "Regeneration, adamantium claws, enhanced senses", enemies: "Sabretooth, Lady Deathstrike", allies: "Cyclops, Jean Grey, X-Men", imageUrl: null, sortOrder: 3, isVillain: false, isMutant: true },
  { id: "storm", name: "Storm", realName: "Ororo Munroe", slug: "storm", description: "A powerful mutant who can control weather and is a former leader of the X-Men.", powers: "Weather manipulation, flight, electricity generation", enemies: "Magneto, Shadow King", allies: "Wolverine, Cyclops, Black Panther", imageUrl: null, sortOrder: 4, isVillain: false, isMutant: true },
  { id: "magneto", name: "Magneto", realName: "Erik Lehnsherr", slug: "magneto", description: "The Master of Magnetism and founder of the Brotherhood of Mutants.", powers: "Magnetism, flight, magnetic force fields", enemies: "X-Men, Professor X", allies: "Brotherhood, Acolytes", imageUrl: null, sortOrder: 5, isVillain: true, isMutant: true },
  { id: "apocalypse", name: "Apocalypse", realName: "En Sabah Nur", slug: "apocalypse", description: "The world's first mutant with god-like powers.", powers: "Size alteration, super strength, telekinesis, immortality", enemies: "X-Men, Clan Akkaba", allies: "Four Horsemen", imageUrl: null, sortOrder: 6, isVillain: true, isMutant: true },
  { id: "mister-sinister", name: "Mister Sinister", realName: "Nathaniel Essex", slug: "mister-sinister", description: "A geneticist obsessed with mutant evolution and the Summers bloodline.", powers: "Genius intellect, telepathy, telekinesis, regeneration", enemies: "X-Men, Cyclops, Jean Grey", allies: "Marauders", imageUrl: null, sortOrder: 7, isVillain: true, isMutant: false },
];

export const MOCK_SERIES: Series[] = [
  { id: "x-men-1963", name: "X-Men", slug: "x-men-1963", startYear: 1963, endYear: 1970, totalIssues: 66, description: "The original X-Men series.", marvelUrl: null, imageUrl: null, sortOrder: 1, isCanon: true, isOngoing: false },
  { id: "giant-size-x-men", name: "Giant-Size X-Men", slug: "giant-size-x-men", startYear: 1975, endYear: 1975, totalIssues: 1, description: "A one-shot special.", marvelUrl: null, imageUrl: null, sortOrder: 2, isCanon: true, isOngoing: false },
  { id: "uncanny-x-men", name: "Uncanny X-Men", slug: "uncanny-x-men", startYear: 1981, endYear: 2017, totalIssues: 544, description: "The flagship X-Men series.", marvelUrl: null, imageUrl: null, sortOrder: 3, isCanon: true, isOngoing: false },
  { id: "new-mutants", name: "New Mutants", slug: "new-mutants", startYear: 1983, endYear: 1991, totalIssues: 100, description: "The next generation.", marvelUrl: null, imageUrl: null, sortOrder: 4, isCanon: true, isOngoing: false },
  { id: "x-factor", name: "X-Factor", slug: "x-factor", startYear: 1986, endYear: 1998, totalIssues: 149, description: "The original X-Men as mutant hunters.", marvelUrl: null, imageUrl: null, sortOrder: 5, isCanon: true, isOngoing: false },
  { id: "x-force", name: "X-Force", slug: "x-force", startYear: 1991, endYear: 2002, totalIssues: 129, description: "The black ops team.", marvelUrl: null, imageUrl: null, sortOrder: 6, isCanon: true, isOngoing: false },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: "dark-phoenix-saga",
    name: "The Dark Phoenix Saga",
    slug: "dark-phoenix-saga",
    description: "Jean Grey becomes the Dark Phoenix and threatens the entire universe.",
    startDate: new Date("1980-01-01"),
    endDate: new Date("1980-12-31"),
    eraId: "claremont-era",
    era: { id: "claremont-era", name: "Claremont Era", slug: "claremont-era", description: "Chris Claremont's legendary run.", startYear: 1975, endYear: 1991, color: "#FFD700", imageUrl: null, sortOrder: 3, isActive: true },
    imageUrl: null,
    sortOrder: 1,
    isCanon: true,
  },
  {
    id: "days-of-future-past",
    name: "Days of Future Past",
    slug: "days-of-future-past",
    description: "A dystopian future where mutants are hunted by Sentinels.",
    startDate: new Date("1981-01-01"),
    endDate: new Date("1981-12-31"),
    eraId: "claremont-era",
    era: { id: "claremont-era", name: "Claremont Era", slug: "claremont-era", description: "Chris Claremont's legendary run.", startYear: 1975, endYear: 1991, color: "#FFD700", imageUrl: null, sortOrder: 3, isActive: true },
    imageUrl: null,
    sortOrder: 2,
    isCanon: true,
  },
  {
    id: "mutant-massacre",
    name: "Mutant Massacre",
    slug: "mutant-massacre",
    description: "The Marauders attack the Morlocks.",
    startDate: new Date("1986-01-01"),
    endDate: new Date("1986-12-31"),
    eraId: "claremont-era",
    era: { id: "claremont-era", name: "Claremont Era", slug: "claremont-era", description: "Chris Claremont's legendary run.", startYear: 1975, endYear: 1991, color: "#FFD700", imageUrl: null, sortOrder: 3, isActive: true },
    imageUrl: null,
    sortOrder: 3,
    isCanon: true,
  },
];

export const MOCK_ERAS: Era[] = [
  {
    id: "silver-age",
    name: "Silver Age",
    slug: "silver-age",
    description: "The debut of the X-Men.",
    startYear: 1963,
    endYear: 1970,
    color: "#C0C0C0",
    imageUrl: null,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "bronze-age",
    name: "Bronze Age",
    slug: "bronze-age",
    description: "The transition period.",
    startYear: 1970,
    endYear: 1975,
    color: "#CD7F32",
    imageUrl: null,
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "claremont-era",
    name: "Claremont Era",
    slug: "claremont-era",
    description: "The golden age of X-Men.",
    startYear: 1975,
    endYear: 1991,
    color: "#FFD700",
    imageUrl: null,
    sortOrder: 3,
    isActive: true,
  },
];

export const MOCK_TEAMS: Team[] = [
  { id: "x-men", name: "X-Men", slug: "x-men", description: "Professor X's team.", imageUrl: null, sortOrder: 1 },
  { id: "brotherhood", name: "Brotherhood of Mutants", slug: "brotherhood", description: "Magneto's team.", imageUrl: null, sortOrder: 2 },
  { id: "new-mutants", name: "New Mutants", slug: "new-mutants", description: "The next generation.", imageUrl: null, sortOrder: 3 },
];

export const MOCK_PROGRESS: UserReadingProgress[] = [
  { id: "rp1", userId: "user1", comicId: "giant-size-x-men-1", status: "completed", startedAt: new Date("2024-01-01"), completedAt: new Date("2024-01-02"), pagesRead: 68 },
  { id: "rp2", userId: "user1", comicId: "uncanny-x-men-94", status: "reading", startedAt: new Date("2024-01-03"), completedAt: null, pagesRead: 20 },
];

export const MOCK_FAVORITES: UserFavorite[] = [
  { id: "f1", userId: "user1", comicId: "giant-size-x-men-1" },
];

export const MOCK_NOTES: UserNote[] = [
  { id: "n1", userId: "user1", comicId: "giant-size-x-men-1", content: "This is where the modern X-Men begins!" },
];

export const MOCK_RATINGS: UserRating[] = [
  { id: "r1", userId: "user1", comicId: "giant-size-x-men-1", rating: 5 },
];

export const MOCK_READING_LISTS = [
  {
    id: "rl1",
    userId: "user1",
    name: "Essential X-Men",
    description: "The must-read comics for any X-Men fan.",
    isPublic: true,
    items: [
      { id: "li1", readingListId: "rl1", comicId: "giant-size-x-men-1", sortOrder: 1, comic: MOCK_COMICS[0] },
      { id: "li2", readingListId: "rl1", comicId: "uncanny-x-men-94", sortOrder: 2, comic: MOCK_COMICS[1] },
    ],
  },
];

export const COLLECTIONS = [
  { id: "every-event", name: "Every Event", description: "All major X-Men crossover events.", totalIssues: 245, readingTime: "120 hours" },
  { id: "every-crossover", name: "Every Crossover", description: "Crossovers with other Marvel teams.", totalIssues: 180, readingTime: "90 hours" },
  { id: "every-annual", name: "Every Annual", description: "Annual issues across all X-Men series.", totalIssues: 95, readingTime: "48 hours" },
  { id: "wolverine-appearances", name: "Every Wolverine Appearance", description: "Every comic featuring Wolverine.", totalIssues: 500, readingTime: "250 hours" },
  { id: "deadpool-crossovers", name: "Every Deadpool Crossover", description: "Deadpool team-ups and crossovers.", totalIssues: 65, readingTime: "32 hours" },
  { id: "phoenix-stories", name: "Every Phoenix Story", description: "All stories featuring the Phoenix Force.", totalIssues: 120, readingTime: "60 hours" },
  { id: "apocalypse-stories", name: "Every Apocalypse Story", description: "All stories featuring Apocalypse.", totalIssues: 85, readingTime: "42 hours" },
  { id: "magneto-stories", name: "Every Magneto Story", description: "All stories featuring Magneto.", totalIssues: 200, readingTime: "100 hours" },
  { id: "krakoa-stories", name: "Every Krakoa Story", description: "All stories set during the Krakoan Age.", totalIssues: 350, readingTime: "175 hours" },
];

export function getComicById(id: string): Comic | undefined {
  return MOCK_COMICS.find(c => c.id === id);
}

export function getPreviousComic(currentId: string): Comic | undefined {
  const index = MOCK_COMICS.findIndex(c => c.id === currentId);
  if (index > 0) return MOCK_COMICS[index - 1];
  return undefined;
}

export function getNextComic(currentId: string): Comic | undefined {
  const index = MOCK_COMICS.findIndex(c => c.id === currentId);
  if (index < MOCK_COMICS.length - 1) return MOCK_COMICS[index + 1];
  return undefined;
}

export function getCharacterBySlug(slug: string): Character | undefined {
  return MOCK_CHARACTERS.find(c => c.slug === slug);
}

export function getEventBySlug(slug: string): Event | undefined {
  return MOCK_EVENTS.find(e => e.slug === slug);
}

export function getEraBySlug(slug: string): Era | undefined {
  return MOCK_ERAS.find(e => e.slug === slug);
}

export function getComicsByCharacter(slug: string): Comic[] {
  return MOCK_COMICS.filter(c => c.characters.some(ch => ch.character.slug === slug));
}

export function getComicsByEvent(slug: string): Comic[] {
  return MOCK_COMICS.filter(c => c.event?.slug === slug);
}

export function getComicsByEra(slug: string): Comic[] {
  return MOCK_COMICS.filter(c => c.era.slug === slug);
}

export function getRelatedComics(eventId: string | null, eraId: string, currentId: string): Comic[] {
  return MOCK_COMICS.filter(c => c.id !== currentId && (c.eventId === eventId || c.eraId === eraId));
}

export interface ComicCharacter {
  id: string;
  comicId: string;
  characterId: string;
  character: Character;
}

export interface ComicTeam {
  id: string;
  comicId: string;
  teamId: string;
  team: Team;
}

export interface Comic {
  id: string;
  seriesId: string;
  series: Series;
  issueNumber: string;
  title: string;
  description: string | null;
  releaseDate: Date;
  coverImage: string | null;
  pageCount: number | null;
  estimatedReadingTime: number | null;
  marvelUnlimitedUrl: string | null;
  writer: string | null;
  artist: string | null;
  colorist: string | null;
  letterer: string | null;
  editor: string | null;
  storyArc: string | null;
  eventId: string | null;
  event: Event | null;
  eraId: string;
  era: Era;
  readingOrderPosition: number;
  isRequired: boolean;
  isCanon: boolean;
  isAlternateUniverse: boolean;
  difficulty: string | null;
  tags: string | null;
  collectedIn: string | null;
  notes: string | null;
  characters: ComicCharacter[];
  teams: ComicTeam[];
  readingProgress?: UserReadingProgress;
}

export interface Series {
  id: string;
  name: string;
  slug: string;
  startYear: number;
  endYear: number | null;
  totalIssues: number | null;
  description: string | null;
  marvelUrl: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isCanon: boolean;
  isOngoing: boolean;
}

export interface Era {
  id: string;
  name: string;
  slug: string;
  description: string;
  startYear: number;
  endYear: number | null;
  color: string;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  comics?: Comic[];
  events?: Event[];
}

export interface Event {
  id: string;
  name: string;
  slug: string;
  description: string;
  startDate: Date | null;
  endDate: Date | null;
  eraId: string;
  era: Era;
  imageUrl: string | null;
  sortOrder: number;
  isCanon: boolean;
  comics?: Comic[];
}

export interface Character {
  id: string;
  name: string;
  slug: string;
  realName: string | null;
  description: string | null;
  powers: string | null;
  enemies: string | null;
  allies: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isVillain: boolean;
  isMutant: boolean;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
}

export interface UserReadingProgress {
  id: string;
  userId: string;
  comicId: string;
  status: "not_started" | "reading" | "completed";
  startedAt: Date | null;
  completedAt: Date | null;
  pagesRead: number;
}

export interface UserFavorite {
  id: string;
  userId: string;
  comicId: string;
}

export interface UserNote {
  id: string;
  userId: string;
  comicId: string;
  content: string;
}

export interface UserRating {
  id: string;
  userId: string;
  comicId: string;
  rating: number;
}

export interface ReadingList {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  items: ReadingListItem[];
}

export interface ReadingListItem {
  id: string;
  readingListId: string;
  comicId: string;
  sortOrder: number;
  comic: Comic;
}

export interface Achievement {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  requirement: string;
  sortOrder: number;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  unlockedAt: Date;
  achievement: Achievement;
}

export interface DashboardStats {
  totalComics: number;
  completedComics: number;
  completionPercentage: number;
  currentEra: Era | null;
  currentEvent: Event | null;
  readingStreak: number;
  hoursSpentReading: number;
  recentlyCompleted: Comic[];
  nextRecommended: Comic | null;
}

export type ReadingOrderType = "publication" | "chronological" | "era" | "event" | "character";

export interface FilterOptions {
  character?: string[];
  team?: string[];
  series?: string[];
  year?: number[];
  writer?: string[];
  artist?: string[];
  event?: string[];
  storyArc?: string[];
  difficulty?: string[];
  importance?: string[];
  canon?: boolean;
  alternateUniverse?: boolean;
  marvelUnlimited?: boolean;
  read?: boolean;
  unread?: boolean;
  favorite?: boolean;
  search?: string;
}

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

export interface ComicCreator {
  id: string;
  comicId: string;
  creatorId: string;
  role: string;
  creator: Creator;
}

export interface ComicStoryArc {
  id: string;
  comicId: string;
  storyArcId: string;
  storyArc: StoryArc & { event: Event | null };
}

export interface ComicWithRelations extends Comic {
  series: Series;
  event: Event | null;
  era: Era;
  characters: ComicCharacter[];
  teams: ComicTeam[];
  creators: ComicCreator[];
  storyArcs: ComicStoryArc[];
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
  isRequired: boolean;
  isCanon: boolean;
  isAlternateUniverse: boolean;
  difficulty: string | null;
  tags: string | null;
  collectedIn: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  characters: ComicCharacter[];
  teams: ComicTeam[];
  creators: ComicCreator[];
  storyArcs: ComicStoryArc[];
  readingProgress?: UserReadingProgress[];
  favorites?: UserFavorite[];
  userNotes?: UserNote[];
  userRatings?: UserRating[];
  eventId: string | null;
  event: Event | null;
  eraId: string;
  era: Era;
  readingOrderPosition: number;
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
  publisher: string | null;
  universe: string | null;
  createdAt: Date;
  updatedAt: Date;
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
  createdAt: Date;
  updatedAt: Date;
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
  createdAt: Date;
  updatedAt: Date;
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
  createdAt: Date;
  updatedAt: Date;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Creator {
  id: string;
  name: string;
  slug: string;
  role: string;
  imageUrl: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface StoryArc {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  eventId: string | null;
  event: Event | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserReadingProgress {
  id: string;
  userId: string;
  comicId: string;
  status: "not_started" | "reading" | "completed";
  startedAt: Date | null;
  completedAt: Date | null;
  pagesRead: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserFavorite {
  id: string;
  userId: string;
  comicId: string;
  createdAt: Date;
}

export interface UserNote {
  id: string;
  userId: string;
  comicId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserRating {
  id: string;
  userId: string;
  comicId: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReadingList {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReadingListItem {
  id: string;
  readingListId: string;
  comicId: string;
  sortOrder: number;
  createdAt: Date;
}

export interface Achievement {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  requirement: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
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

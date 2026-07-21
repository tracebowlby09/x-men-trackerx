"use client";

import { Comic } from "@/types";
import { ComicCard } from "./comic-card";
import { ComicGridSkeleton } from "@/components/shared/loading-skeleton";

interface ComicGridProps {
  comics: Comic[];
  loading?: boolean;
  emptyMessage?: string;
  onFavoriteToggle?: (id: string) => void;
  favorites?: string[];
  readingProgresses?: Record<string, { status: string; pagesRead: number }>;
}

export function ComicGrid({ comics, loading, emptyMessage, onFavoriteToggle, favorites, readingProgresses }: ComicGridProps) {
  if (loading) {
    return <ComicGridSkeleton count={12} />;
  }

  if (comics.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
        <p>{emptyMessage || "No comics found."}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {comics.map(comic => (
        <ComicCard
          key={comic.id}
          comic={comic}
          readingProgress={readingProgresses?.[comic.id]}
          isFavorite={favorites?.includes(comic.id)}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </div>
  );
}

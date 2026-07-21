"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Users, BookOpen, Tag, Star, ExternalLink } from "lucide-react";
import { Comic } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ComicDetailProps {
  comic: Comic;
  previousComic?: Comic;
  nextComic?: Comic;
  relatedComics: Comic[];
  readingProgress?: { status: string; pagesRead: number };
  isFavorite?: boolean;
  userNote?: string;
  userRating?: number;
  communityRating?: number;
  onFavoriteToggle?: () => void;
  onNoteChange?: (note: string) => void;
  onRatingChange?: (rating: number) => void;
  onMarkAsRead?: () => void;
}

export function ComicDetail({
  comic,
  previousComic,
  nextComic,
  relatedComics,
  readingProgress,
  isFavorite,
  userNote,
  userRating,
  communityRating,
  onFavoriteToggle,
  onNoteChange,
  onRatingChange,
  onMarkAsRead,
}: ComicDetailProps) {
  const progressPercentage = readingProgress && comic.pageCount
    ? (readingProgress.pagesRead / comic.pageCount) * 100
    : 0;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="shrink-0 lg:w-80">
          <div className="sticky top-24">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-neutral-800 shadow-2xl">
              {comic.coverImage ? (
                <Image
                  src={comic.coverImage}
                  alt={comic.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="320px"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900">
                  <span className="text-4xl font-bold text-neutral-700">{comic.series.name.charAt(0)}</span>
                </div>
              )}
              {progressPercentage > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-neutral-700">
                  <div className="h-full bg-blue-500" style={{ width: `${progressPercentage}%` }} />
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {previousComic && (
                <Link
                  href={`/comics/${previousComic.id}`}
                  className="flex items-center gap-2 rounded-lg border border-neutral-800 p-3 text-sm text-neutral-400 hover:border-neutral-700 hover:text-white"
                >
                  <span className="text-xs">&larr;</span>
                  {previousComic.title}
                </Link>
              )}
              {nextComic && (
                <Link
                  href={`/comics/${nextComic.id}`}
                  className="flex items-center gap-2 rounded-lg border border-neutral-800 p-3 text-sm text-neutral-400 hover:border-neutral-700 hover:text-white"
                >
                  {nextComic.title}
                  <span className="text-xs">&rarr;</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white md:text-4xl">{comic.title}</h1>
              <p className="mt-2 text-lg text-neutral-400">
                {comic.series.name} #{comic.issueNumber}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Calendar className="h-4 w-4" />
                {comic.releaseDate.toLocaleDateString()}
              </div>
              {comic.estimatedReadingTime && (
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Clock className="h-4 w-4" />
                  {comic.estimatedReadingTime} min
                </div>
              )}
              {comic.pageCount && (
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <BookOpen className="h-4 w-4" />
                  {comic.pageCount} pages
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Tag className="h-4 w-4" />
                {comic.difficulty || "Medium"}
              </div>
            </div>

            {comic.description && (
              <div>
                <h2 className="text-lg font-semibold text-white">Synopsis</h2>
                <p className="mt-2 text-neutral-300 leading-relaxed">{comic.description}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {comic.creators.filter(c => c.role === "Writer").map(c => (
                <div key={c.creatorId}>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-500">Writer</h3>
                  <p className="text-sm text-white">{c.creator.name}</p>
                </div>
              ))}
              {comic.creators.filter(c => c.role === "Artist").map(c => (
                <div key={c.creatorId}>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-500">Artist</h3>
                  <p className="text-sm text-white">{c.creator.name}</p>
                </div>
              ))}
              {comic.creators.filter(c => c.role === "Colorist").map(c => (
                <div key={c.creatorId}>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-500">Colorist</h3>
                  <p className="text-sm text-white">{c.creator.name}</p>
                </div>
              ))}
              {comic.creators.filter(c => c.role === "Letterer").map(c => (
                <div key={c.creatorId}>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-500">Letterer</h3>
                  <p className="text-sm text-white">{c.creator.name}</p>
                </div>
              ))}
              {comic.creators.filter(c => c.role === "Editor").map(c => (
                <div key={c.creatorId}>
                  <h3 className="text-xs uppercase tracking-wider text-neutral-500">Editor</h3>
                  <p className="text-sm text-white">{c.creator.name}</p>
                </div>
              ))}
            </div>

            {comic.characters.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white">Characters</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {comic.characters.map(ch => (
                    <Link
                      key={ch.characterId}
                      href={`/characters/${ch.character.slug}`}
                      className="flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-300 hover:border-neutral-700 hover:text-white"
                    >
                      {ch.character.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {comic.teams.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white">Teams</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {comic.teams.map(t => (
                    <span
                      key={t.teamId}
                      className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-300"
                    >
                      {t.team.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {comic.storyArcs.length > 0 && comic.storyArcs[0].storyArc && (
                <span className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-300">
                  {comic.storyArcs[0].storyArc.name}
                </span>
              )}
              {comic.event && (
                <Link
                  href={`/events/${comic.event.slug}`}
                  className="rounded-full border border-blue-900 bg-blue-950/30 px-3 py-1 text-sm text-blue-300 hover:text-blue-200"
                >
                  {comic.event.name}
                </Link>
              )}
              <span
                className="rounded-full px-3 py-1 text-sm text-white"
                style={{ backgroundColor: comic.era.color + "33", color: comic.era.color }}
              >
                {comic.era.name}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {comic.marvelUnlimitedUrl && (
                <a
                  href={comic.marvelUnlimitedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  Read on Marvel Unlimited
                </a>
              )}
              <button
                onClick={onFavoriteToggle}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium",
                  isFavorite
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "border border-neutral-700 text-neutral-300 hover:border-neutral-600 hover:text-white"
                )}
              >
                <Star className={cn("h-4 w-4", isFavorite && "fill-current")} />
                {isFavorite ? "Favorited" : "Favorite"}
              </button>
              <button
                onClick={onMarkAsRead}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-300 hover:border-neutral-600 hover:text-white"
              >
                Mark as Read
              </button>
            </div>

            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
              <h3 className="font-semibold text-white">Personal Notes</h3>
              <textarea
                value={userNote || ""}
                onChange={(e) => onNoteChange?.(e.target.value)}
                placeholder="Add your notes about this comic..."
                className="mt-2 w-full rounded-lg border border-neutral-800 bg-neutral-900 p-3 text-sm text-white placeholder-neutral-500 focus:border-blue-500 focus:outline-none"
                rows={3}
              />
            </div>

            <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
              <h3 className="font-semibold text-white">Your Rating</h3>
              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => onRatingChange?.(star)}
                    className={cn(
                      "text-2xl transition-colors",
                      (userRating || 0) >= star ? "text-yellow-400" : "text-neutral-700"
                    )}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {communityRating && (
              <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
                <h3 className="font-semibold text-white">Community Rating</h3>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span
                        key={star}
                        className={cn(
                          "text-lg",
                          star <= Math.round(communityRating) ? "text-yellow-400" : "text-neutral-700"
                        )}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-neutral-400">{communityRating.toFixed(1)} / 5</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {relatedComics.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-white">Related Comics</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {relatedComics.map(rc => (
              <Link key={rc.id} href={`/comics/${rc.id}`} className="group">
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">
                  {rc.coverImage ? (
                    <Image
                      src={rc.coverImage}
                      alt={rc.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="200px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-neutral-800">
                      <span className="text-2xl font-bold text-neutral-700">{rc.series.name.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <p className="mt-1 truncate text-sm text-neutral-300">{rc.title}</p>
                <p className="truncate text-xs text-neutral-500">{rc.series.name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

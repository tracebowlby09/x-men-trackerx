"use client";

import Image from "next/image";
import { Heart, Play, Check } from "lucide-react";
import { Comic } from "@/types";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ComicCardProps {
  comic: Comic;
  readingProgress?: { status: string; pagesRead: number };
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
  onClick?: () => void;
}

export function ComicCard({ comic, readingProgress, isFavorite, onFavoriteToggle, onClick }: ComicCardProps) {
  const progressPercentage = readingProgress && comic.pageCount
    ? (readingProgress.pagesRead / comic.pageCount) * 100
    : 0;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">
        {comic.coverImage ? (
          <Image
            src={comic.coverImage}
            alt={comic.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900">
            <span className="text-3xl font-bold text-neutral-700">{comic.series.name.charAt(0)}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {readingProgress?.status === "reading" && (
            <span className="flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
              <Play className="h-3 w-3" />
              Reading
            </span>
          )}
          {readingProgress?.status === "completed" && (
            <span className="flex items-center gap-1 rounded-full bg-green-600 px-2 py-0.5 text-xs text-white">
              <Check className="h-3 w-3" />
              Done
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle?.(comic.id);
          }}
          className={cn(
            "absolute right-2 top-2 rounded-full p-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            isFavorite ? "bg-red-500 text-white" : "bg-black/50 text-white hover:bg-red-500"
          )}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
        </button>

        {progressPercentage > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-700">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        )}
      </div>

      <div className="mt-2 space-y-1">
        <h3 className="line-clamp-2 text-sm font-medium text-white">{comic.title}</h3>
        <p className="text-xs text-neutral-400">{comic.series.name} #{comic.issueNumber}</p>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Filter } from "lucide-react";
import { Comic } from "@/types";
import { cn } from "@/lib/utils";

interface ReadingOrderProps {
  comics: Comic[];
  currentComicId?: string;
  onComicSelect?: (id: string) => void;
}

export function ReadingOrder({ comics, currentComicId, onComicSelect }: ReadingOrderProps) {
  const sortedComics = [...comics].sort((a, b) => a.readingOrderPosition - b.readingOrderPosition);

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Reading Order</h3>
        <span className="text-sm text-neutral-400">{sortedComics.length} issues</span>
      </div>

      <div className="mt-4 space-y-2">
        {sortedComics.map((comic, index) => {
          const isActive = comic.id === currentComicId;
          return (
            <motion.div
              key={comic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <button
                onClick={() => onComicSelect?.(comic.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors",
                  isActive
                    ? "bg-blue-600/20 border border-blue-600/50"
                    : "hover:bg-neutral-800 border border-transparent"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                    isActive ? "bg-blue-600 text-white" : "bg-neutral-800 text-neutral-400"
                  )}
                >
                  {comic.readingOrderPosition}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn("truncate text-sm", isActive ? "text-white font-medium" : "text-neutral-300")}>
                    {comic.series.name} #{comic.issueNumber}
                  </p>
                  <p className="truncate text-xs text-neutral-500">{comic.title}</p>
                </div>
                {isActive && (
                  <div className="flex gap-1">
                    {index > 0 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onComicSelect?.(sortedComics[index - 1].id);
                        }}
                        className="rounded p-1 text-neutral-400 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                    )}
                    {index < sortedComics.length - 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onComicSelect?.(sortedComics[index + 1].id);
                        }}
                        className="rounded p-1 text-neutral-400 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

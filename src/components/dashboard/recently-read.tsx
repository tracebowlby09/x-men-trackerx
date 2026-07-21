"use client";

import Image from "next/image";
import Link from "next/link";
import { Comic } from "@/types";

interface RecentlyReadProps {
  comics: Comic[];
}

export function RecentlyRead({ comics }: RecentlyReadProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
      <h3 className="text-lg font-semibold text-white">Recently Read</h3>
      <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
        {comics.map(comic => (
          <Link key={comic.id} href={`/comics/${comic.id}`} className="shrink-0 group">
            <div className="relative aspect-[2/3] w-32 overflow-hidden rounded-lg bg-neutral-800 transition-transform duration-300 group-hover:scale-105">
              {comic.coverImage ? (
                <Image
                  src={comic.coverImage}
                  alt={comic.title}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl font-bold text-neutral-700">{comic.series.name.charAt(0)}</span>
                </div>
              )}
            </div>
            <p className="mt-2 w-32 truncate text-sm text-neutral-300">{comic.title}</p>
            <p className="truncate text-xs text-neutral-500">{comic.series.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

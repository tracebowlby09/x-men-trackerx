"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Comic } from "@/types";

interface NextUpProps {
  comic: Comic;
  context?: string;
}

export function NextUp({ comic, context }: NextUpProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
      <h3 className="text-lg font-semibold text-white">Next Up</h3>
      <Link href={`/comics/${comic.id}`} className="group mt-4 flex items-center gap-4">
        <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
          {comic.coverImage ? (
            <Image
              src={comic.coverImage}
              alt={comic.title}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-xl font-bold text-neutral-700">{comic.series.name.charAt(0)}</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-white group-hover:text-blue-400">{comic.title}</p>
          <p className="text-sm text-neutral-400">{comic.series.name} #{comic.issueNumber}</p>
          {context && <p className="mt-1 text-xs text-neutral-500">{context}</p>}
          <div className="mt-2 flex items-center gap-1 text-sm text-blue-400 opacity-0 transition-opacity group-hover:opacity-100">
            Continue reading <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </Link>
    </div>
  );
}

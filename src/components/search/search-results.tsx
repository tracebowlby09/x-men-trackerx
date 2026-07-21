"use client";

import { useState } from "react";
import Image from "next/image";
import { Comic, Character, Event, Series } from "@/types";
import { ComicCard } from "@/components/comics/comic-card";

interface SearchResultsProps {
  query: string;
  comics: Comic[];
  characters: Character[];
  events: Event[];
  series: Series[];
  onComicClick?: (id: string) => void;
}

export function SearchResults({ query, comics, characters, events, series, onComicClick }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState("comics");
  const totalResults = comics.length + characters.length + events.length + series.length;

  if (totalResults === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
        <p>No results found for &quot;{query}&quot;</p>
        <p className="mt-2 text-sm">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <p className="mb-4 text-sm text-neutral-400">{totalResults} results for &quot;{query}&quot;</p>
      <div className="w-full">
        <div className="flex gap-1 border-b border-neutral-800">
          {[
            { key: "comics", label: "Comics", count: comics.length },
            { key: "characters", label: "Characters", count: characters.length },
            { key: "events", label: "Events", count: events.length },
            { key: "series", label: "Series", count: series.length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "border-b-2 border-blue-500 text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {activeTab === "comics" && (
        <div className="mt-4">
          {comics.length === 0 ? (
            <p className="py-8 text-center text-neutral-400">No comics found</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {comics.map(comic => (
                <ComicCard key={comic.id} comic={comic} onClick={() => onComicClick?.(comic.id)} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "characters" && (
        <div className="mt-4">
          {characters.length === 0 ? (
            <p className="py-8 text-center text-neutral-400">No characters found</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {characters.map(char => (
                <a
                  key={char.id}
                  href={`/characters/${char.slug}`}
                  className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900/50 p-3 hover:border-neutral-700"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-800">
                    {char.imageUrl ? (
                      <Image src={char.imageUrl} alt={char.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <span className="text-lg font-bold text-neutral-600">{char.name.charAt(0)}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-white">{char.name}</p>
                    <p className="text-xs text-neutral-400">{char.realName || "Unknown"}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "events" && (
        <div className="mt-4">
          {events.length === 0 ? (
            <p className="py-8 text-center text-neutral-400">No events found</p>
          ) : (
            <div className="space-y-3">
              {events.map(event => (
                <a
                  key={event.id}
                  href={`/events/${event.slug}`}
                  className="flex items-center gap-4 rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 hover:border-neutral-700"
                >
                  <div className="flex h-16 w-12 shrink-0 items-center justify-center rounded-lg bg-neutral-800">
                    {event.imageUrl ? (
                      <Image src={event.imageUrl} alt={event.name} width={48} height={64} className="h-16 w-12 rounded-lg object-cover" />
                    ) : (
                      <span className="text-xl font-bold text-neutral-600">{event.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{event.name}</p>
                    <p className="line-clamp-1 text-sm text-neutral-400">{event.description}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "series" && (
        <div className="mt-4">
          {series.length === 0 ? (
            <p className="py-8 text-center text-neutral-400">No series found</p>
          ) : (
            <div className="space-y-3">
              {series.map(s => (
                <a
                  key={s.id}
                  href={`/comics?series=${s.slug}`}
                  className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 hover:border-neutral-700"
                >
                  <div>
                    <p className="font-medium text-white">{s.name}</p>
                    <p className="text-sm text-neutral-400">{s.startYear} - {s.endYear || "Present"}</p>
                  </div>
                  <span className="text-sm text-neutral-500">{s.totalIssues} issues</span>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import Link from "next/link";
import { getEras, getEvents, getCharacters, searchComics, searchCharacters, searchEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

type SearchTab = "all" | "comics" | "characters" | "events" | "series";

interface Era {
  id: string;
  name: string;
  slug: string;
}

interface CharacterResult {
  id: string;
  name: string;
  realName: string | null;
  slug: string;
  isVillain: boolean;
  isMutant: boolean;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<SearchTab>("all");
  const [selectedEra, setSelectedEra] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState("");
  const [eras, setEras] = useState<Era[]>([]);
  const [characterOptions, setCharacterOptions] = useState<CharacterResult[]>([]);
  const [results, setResults] = useState<{
    comics: any[];
    characters: CharacterResult[];
    events: any[];
  }>({ comics: [], characters: [], events: [] });

  useEffect(() => {
    getEras().then(setEras);
    getCharacters().then(setCharacterOptions);
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (!query && !selectedEra && !selectedCharacter) {
      const timer = setTimeout(() => {
        if (!cancelled) {
          setResults({ comics: [], characters: [], events: [] });
        }
      }, 0);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }

    Promise.all([
      searchComics(query),
      searchCharacters(query),
      searchEvents(query),
    ]).then(([comics, chars, events]) => {
      if (cancelled) return;

      let filteredComics = comics;
      if (selectedEra) {
        filteredComics = filteredComics.filter((c: any) => c.eraId === selectedEra);
      }
      if (selectedCharacter) {
        filteredComics = filteredComics.filter((c: any) =>
          c.characters.some((cc: any) => cc.characterId === selectedCharacter)
        );
      }

      let filteredChars = chars;
      if (selectedCharacter) {
        filteredChars = filteredChars.filter((c: CharacterResult) => c.id === selectedCharacter);
      }

      let filteredEvents = events;
      if (selectedEra) {
        filteredEvents = filteredEvents.filter((e: any) => e.eraId === selectedEra);
      }

      setResults({
        comics: filteredComics.slice(0, 5),
        characters: filteredChars.slice(0, 8),
        events: filteredEvents.slice(0, 5),
      });
    });

    return () => {
      cancelled = true;
    };
  }, [query, selectedEra, selectedCharacter]);

  const comicsResults = results.comics;
  const charactersResults = results.characters;
  const eventsResults = results.events;

  const hasResults = comicsResults.length > 0 || charactersResults.length > 0 || eventsResults.length > 0;
  const hasQuery = !!(query || selectedEra || selectedCharacter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Advanced Search</h1>
      <p className="text-muted-foreground mb-6">Find comics, characters, events, and series</p>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for anything..."
            className="w-full rounded-lg border border-border bg-card pl-12 pr-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex rounded-lg border border-border bg-card p-1">
            {(["all", "comics", "characters", "events", "series"] as SearchTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium capitalize",
                  tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={selectedEra}
              onChange={(e) => setSelectedEra(e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Eras</option>
              {eras.map((era) => (
                <option key={era.id} value={era.id}>{era.name}</option>
              ))}
            </select>
            <select
              value={selectedCharacter}
              onChange={(e) => setSelectedCharacter(e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Characters</option>
              {characterOptions.slice(0, 20).map((char) => (
                <option key={char.id} value={char.id}>{char.name}</option>
              ))}
            </select>
          </div>
        </div>

        {hasResults ? (
          <div className="mt-8 space-y-8">
            {charactersResults.length > 0 && (tab === "all" || tab === "characters") && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Characters</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {charactersResults.map((character: CharacterResult) => (
                    <Link
                      key={character.id}
                      href={`/characters/${character.slug}`}
                      className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                    >
                      <div className="h-12 w-12 flex-shrink-0 rounded-full bg-muted flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">{character.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium">{character.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {character.isVillain ? "Villain" : "Hero"} · {character.isMutant ? "Mutant" : "Human"}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {eventsResults.length > 0 && (tab === "all" || tab === "events") && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Events</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {eventsResults.map((event: any) => (
                    <Link
                      key={event.id}
                      href={`/events/${event.slug}`}
                      className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                    >
                      <h3 className="font-medium">{event.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {comicsResults.length > 0 && (tab === "all" || tab === "comics") && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Series</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {comicsResults.map((comic: any) => (
                    <Link
                      key={comic.id}
                      href={`/series/${comic.series.slug}`}
                      className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                    >
                      <h3 className="font-medium">{comic.series.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {comic.series.startYear} - {comic.series.endYear ?? "Present"}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : hasQuery ? (
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">No results found for &quot;{query}&quot;</p>
            <p className="mt-2 text-sm text-muted-foreground">Try adjusting your search terms or filters</p>
          </div>
        ) : (
          <div className="mt-12 text-center">
            <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">Enter a search term to find comics, characters, and events</p>
          </div>
        )}
      </div>
    </div>
  );
}

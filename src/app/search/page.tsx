"use client";

import { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import Link from "next/link";
import { ERAS } from "@/constants/eras";
import { EVENTS } from "@/constants/events";
import { CHARACTERS } from "@/constants/characters";
import { SERIES } from "@/constants/series";

type SearchTab = "all" | "comics" | "characters" | "events" | "series";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<SearchTab>("all");
  const [selectedEra, setSelectedEra] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState("");

  const comicsResults = useMemo(() => {
    if (!query && !selectedEra && !selectedCharacter) return [];
    const lower = query.toLowerCase();
    return SERIES.filter((s) =>
      s.name.toLowerCase().includes(lower)
    ).slice(0, 5);
  }, [query, selectedEra, selectedCharacter]);

  const charactersResults = useMemo(() => {
    if (!query && !selectedCharacter) return [];
    const lower = query.toLowerCase();
    if (selectedCharacter) {
      return CHARACTERS.filter((c) => c.id === selectedCharacter);
    }
    return CHARACTERS.filter((c) =>
      c.name.toLowerCase().includes(lower) ||
      (c.realName && c.realName.toLowerCase().includes(lower))
    ).slice(0, 8);
  }, [query, selectedCharacter]);

  const eventsResults = useMemo(() => {
    if (!query && !selectedEra) return [];
    const lower = query.toLowerCase();
    let events: typeof EVENTS[number][] = [...EVENTS];
    if (selectedEra) {
      events = events.filter((e) => e.eraId === selectedEra);
    }
    return events.filter((e) =>
      e.name.toLowerCase().includes(lower) ||
      e.description.toLowerCase().includes(lower)
    ).slice(0, 5);
  }, [query, selectedEra]);

  const hasResults = comicsResults.length > 0 || charactersResults.length > 0 || eventsResults.length > 0;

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
                className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize ${
                  tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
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
              {ERAS.map((era) => (
                <option key={era.id} value={era.id}>{era.name}</option>
              ))}
            </select>
            <select
              value={selectedCharacter}
              onChange={(e) => setSelectedCharacter(e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Characters</option>
              {CHARACTERS.slice(0, 20).map((char) => (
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
                  {charactersResults.map((character) => (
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
                  {eventsResults.map((event) => (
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
                  {comicsResults.map((series) => (
                    <Link
                      key={series.id}
                      href={`/series/${series.slug}`}
                      className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                    >
                      <h3 className="font-medium">{series.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {series.startYear} - {series.endYear ?? "Present"}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : query ? (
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

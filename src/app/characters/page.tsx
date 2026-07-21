"use client";

import { useState, useMemo } from "react";
import { CHARACTERS } from "@/constants/characters";
import Link from "next/link";

type FilterType = "all" | "hero" | "villain" | "mutant";

export default function CharactersPage() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredCharacters = useMemo(() => {
    if (filter === "all") return CHARACTERS;
    if (filter === "hero") return CHARACTERS.filter((c) => !c.isVillain);
    if (filter === "villain") return CHARACTERS.filter((c) => c.isVillain);
    if (filter === "mutant") return CHARACTERS.filter((c) => c.isMutant);
    return CHARACTERS;
  }, [filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Characters</h1>
          <p className="text-muted-foreground">
            {filteredCharacters.length} characters in the database
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(["all", "hero", "villain", "mutant"] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card hover:bg-muted"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filteredCharacters.map((character) => (
          <Link
            key={character.id}
            href={`/characters/${character.slug}`}
            className="flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <span className="text-3xl font-bold text-primary">
                {character.name[0]}
              </span>
            </div>
            <span className="text-sm font-medium text-center line-clamp-1">
              {character.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {character.isVillain ? "Villain" : "Hero"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

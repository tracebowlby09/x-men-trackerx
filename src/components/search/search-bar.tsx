"use client";

import { Search, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  recentSearches?: string[];
  onRecentSearchClick?: (query: string) => void;
}

export function SearchBar({
  onSearch,
  placeholder = "Search comics, characters, events...",
  recentSearches = [],
  onRecentSearchClick,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setIsFocused(false);
    }
  };

  return (
    <div className="relative w-full max-w-xl">
      <form onSubmit={handleSubmit}>
        <div
          className={cn(
            "flex items-center gap-2 rounded-xl border transition-colors",
            isFocused ? "border-blue-500 bg-neutral-900" : "border-neutral-800 bg-neutral-900/50"
          )}
        >
          <Search className="ml-3 h-5 w-5 text-neutral-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="flex-1 bg-transparent py-3 pr-3 text-sm text-white placeholder-neutral-500 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mr-2 rounded p-1 text-neutral-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="mr-3 hidden rounded border border-neutral-700 bg-neutral-800 px-2 py-0.5 text-xs text-neutral-400 sm:inline-block">
            ⌘K
          </kbd>
        </div>
      </form>

      {isFocused && recentSearches.length > 0 && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border border-neutral-800 bg-neutral-900 p-2 shadow-xl">
          <p className="px-2 py-1 text-xs font-medium text-neutral-500">Recent Searches</p>
          {recentSearches.map((search, i) => (
            <button
              key={i}
              onClick={() => {
                setQuery(search);
                onRecentSearchClick?.(search);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white"
            >
              <Search className="h-4 w-4 text-neutral-500" />
              {search}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

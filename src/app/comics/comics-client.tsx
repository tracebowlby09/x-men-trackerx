"use client";

import { useState, useMemo } from "react";
import { Grid, List, Search, SlidersHorizontal } from "lucide-react";
import { ERAS } from "@/constants/eras";
import { EVENTS } from "@/constants/events";
import { SERIES } from "@/constants/series";

interface ComicsPageProps {
  initialComics: {
    id: string;
    seriesId: string;
    series: { name: string };
    issueNumber: string;
    title: string;
    eraId: string;
    readingOrderPosition: number;
    readingProgress?: { status: string }[];
    createdAt: Date;
    writer?: string | null;
    artist?: string | null;
    eventId?: string | null;
  }[];
  totalCount: number;
}

type ViewMode = "grid" | "list";
type SortOption = "readingOrder" | "alphabetical" | "recent";

export default function ComicsPage({ initialComics, totalCount }: ComicsPageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("readingOrder");
  const [search, setSearch] = useState("");
  const [selectedEra, setSelectedEra] = useState<string>("");
  const [selectedSeries, setSelectedSeries] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  const filteredComics = useMemo(() => {
    let comics = [...initialComics];

    if (search) {
      const lower = search.toLowerCase();
      comics = comics.filter(
        (c) =>
          c.title.toLowerCase().includes(lower) ||
          c.series.name.toLowerCase().includes(lower) ||
          (c.writer ?? "").toLowerCase().includes(lower) ||
          (c.artist ?? "").toLowerCase().includes(lower)
      );
    }

    if (selectedEra) {
      comics = comics.filter((c) => c.eraId === selectedEra);
    }

    if (selectedSeries) {
      comics = comics.filter((c) => c.seriesId === selectedSeries);
    }

    if (selectedEvent) {
      comics = comics.filter((c) => c.eventId === selectedEvent);
    }

    if (sortBy === "alphabetical") {
      comics.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "recent") {
      comics.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } else {
      comics.sort((a, b) => a.readingOrderPosition - b.readingOrderPosition);
    }

    return comics;
  }, [initialComics, search, selectedEra, selectedSeries, selectedEvent, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Browse Comics</h1>
          <p className="text-muted-foreground">{totalCount} comics in the reading order</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search comics..."
              className="w-64 rounded-md border border-input bg-background pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm hover:bg-muted"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
          <div className="flex items-center rounded-md border border-border bg-card p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded p-1.5 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : ""}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`rounded p-1.5 ${viewMode === "list" ? "bg-primary text-primary-foreground" : ""}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="mt-4 grid gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-sm font-medium mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="readingOrder">Reading Order</option>
              <option value="alphabetical">Alphabetical</option>
              <option value="recent">Recently Added</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Era</label>
            <select
              value={selectedEra}
              onChange={(e) => setSelectedEra(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Eras</option>
              {ERAS.map((era) => (
                <option key={era.id} value={era.id}>{era.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Series</label>
            <select
              value={selectedSeries}
              onChange={(e) => setSelectedSeries(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Series</option>
              {SERIES.map((series) => (
                <option key={series.id} value={series.id}>{series.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Event</label>
            <select
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">All Events</option>
              {EVENTS.map((event) => (
                <option key={event.id} value={event.id}>{event.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="mt-6">
        {filteredComics.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No comics found matching your criteria.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredComics.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredComics.map((comic) => (
              <ComicListItem key={comic.id} comic={comic} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ComicCard({ comic }: { comic: ComicsPageProps["initialComics"][number] }) {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden transition-colors hover:bg-muted">
      <div className="aspect-[2/3] bg-muted" />
      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-1">
          {comic.series.name} #{comic.issueNumber}
        </p>
        <h3 className="font-medium line-clamp-2">{comic.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Position: #{comic.readingOrderPosition}
        </p>
        {comic.readingProgress && comic.readingProgress.length > 0 && (
          <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-primary"
              style={{
                width: comic.readingProgress[0].status === "completed" ? "100%" : "50%",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ComicListItem({ comic }: { comic: ComicsPageProps["initialComics"][number] }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted">
      <div className="h-16 w-12 flex-shrink-0 rounded bg-muted" />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground">
          #{comic.readingOrderPosition} · {comic.series.name} #{comic.issueNumber}
        </p>
        <h3 className="font-medium truncate">{comic.title}</h3>
        {comic.readingProgress && comic.readingProgress.length > 0 && (
          <div className="mt-1 h-1.5 rounded-full bg-muted overflow-hidden w-32">
            <div
              className="h-full bg-primary"
              style={{
                width: comic.readingProgress[0].status === "completed" ? "100%" : "50%",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

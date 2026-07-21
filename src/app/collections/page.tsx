"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Clock, Plus, Search } from "lucide-react";
import { SearchBar } from "@/components/search/search-bar";
import { cn } from "@/lib/utils";

interface Collection {
  id: string;
  name: string;
  description: string;
  totalIssues: number;
  readingTime: string;
}

const COLLECTIONS: Collection[] = [
  { id: "every-event", name: "Every Event", description: "All major X-Men crossover events.", totalIssues: 245, readingTime: "120 hours" },
  { id: "every-crossover", name: "Every Crossover", description: "Crossovers with other Marvel teams.", totalIssues: 180, readingTime: "90 hours" },
  { id: "every-annual", name: "Every Annual", description: "Annual issues across all X-Men series.", totalIssues: 95, readingTime: "48 hours" },
  { id: "wolverine-appearances", name: "Every Wolverine Appearance", description: "Every comic featuring Wolverine.", totalIssues: 500, readingTime: "250 hours" },
  { id: "deadpool-crossovers", name: "Every Deadpool Crossover", description: "Deadpool team-ups and crossovers.", totalIssues: 65, readingTime: "32 hours" },
  { id: "phoenix-stories", name: "Every Phoenix Story", description: "All stories featuring the Phoenix Force.", totalIssues: 120, readingTime: "60 hours" },
  { id: "apocalypse-stories", name: "Every Apocalypse Story", description: "All stories featuring Apocalypse.", totalIssues: 85, readingTime: "42 hours" },
  { id: "magneto-stories", name: "Every Magneto Story", description: "All stories featuring Magneto.", totalIssues: 200, readingTime: "100 hours" },
  { id: "krakoa-stories", name: "Every Krakoa Story", description: "All stories set during the Krakoan Age.", totalIssues: 350, readingTime: "175 hours" },
];

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [addedToReadingList, setAddedToReadingList] = useState<Set<string>>(new Set());

  const filteredCollections = COLLECTIONS.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToReadingList = (id: string) => {
    setAddedToReadingList(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">Collections</h1>
          <p className="mt-2 text-neutral-400">Browse curated reading lists of X-Men comics</p>
        </div>

        <div className="mb-8">
          <SearchBar onSearch={setSearchQuery} placeholder="Search collections..." />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 hover:border-neutral-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-neutral-800 p-2">
                    <BookOpen className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{collection.name}</h3>
                    <p className="text-sm text-neutral-400">{collection.description}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="flex items-center gap-1 text-sm text-neutral-400">
                  <BookOpen className="h-4 w-4" />
                  {collection.totalIssues} issues
                </div>
                <div className="flex items-center gap-1 text-sm text-neutral-400">
                  <Clock className="h-4 w-4" />
                  {collection.readingTime}
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleAddToReadingList(collection.id)}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    addedToReadingList.has(collection.id)
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "border border-neutral-700 text-neutral-300 hover:border-neutral-600 hover:text-white"
                  )}
                >
                  <Plus className="h-4 w-4" />
                  {addedToReadingList.has(collection.id) ? "Added" : "Add to Reading List"}
                </button>
                <Link
                  href={`/collections/${collection.id}`}
                  className="flex items-center justify-center rounded-lg border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-300 hover:border-neutral-600 hover:text-white"
                >
                  View
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCollections.length === 0 && (
          <div className="py-20 text-center text-neutral-400">
            <p>No collections found matching &quot;{searchQuery}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}

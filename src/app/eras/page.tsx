import Link from "next/link";
import { ERAS } from "@/constants/eras";
import { ChevronRight } from "lucide-react";

export default function ErasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">X-Men Eras</h1>
      <p className="mt-2 text-muted-foreground">
        Explore the complete history of the X-Men across {ERAS.length} eras
      </p>

      <div className="mt-8 space-y-4">
        {ERAS.map((era, index) => (
          <Link
            key={era.id}
            href={`/eras/${era.slug}`}
            className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
          >
            <div
              className="h-4 w-4 flex-shrink-0 rounded-full"
              style={{ backgroundColor: era.color }}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">#{index + 1}</span>
                <h3 className="font-semibold">{era.name}</h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                {era.description}
              </p>
            </div>
            <span className="text-sm text-muted-foreground">
              {era.startYear} - {era.endYear ?? "Present"}
            </span>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
}

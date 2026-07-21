import Link from "next/link";
import { EVENTS } from "@/constants/events";
import { ChevronRight } from "lucide-react";

const sortedEvents = [...EVENTS].sort((a, b) => a.sortOrder - b.sortOrder);

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">X-Men Events</h1>
      <p className="mt-2 text-muted-foreground">
        Major crossover events that shaped the X-Men universe
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedEvents.map((event) => (
          <Link
            key={event.id}
            href={`/events/${event.slug}`}
            className="rounded-lg border border-border bg-card p-5 transition-colors hover:bg-muted"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{event.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {event.description}
                </p>
                <span className="mt-3 inline-block rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
                  Required Reading
                </span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

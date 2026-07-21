import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, BookOpen, GitBranch, TrendingUp } from "lucide-react";
import { getEraBySlug, getComicsByEra, getEvents, getEras } from "@/lib/data";
import { ComicGrid } from "@/components/comics/comic-grid";
import { Navigation } from "@/components/layout/navigation";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { ComicCardSkeleton } from "@/components/shared/loading-skeleton";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const era = await getEraBySlug(params.slug);
  if (!era) return { title: "Era Not Found | X-Men Reading Order" };
  return {
    title: `${era.name} | X-Men Reading Order`,
    description: era.description,
  };
}

export default async function EraDetailPage({ params }: PageProps) {
  const era = await getEraBySlug(params.slug);
  if (!era) notFound();

  const comics = await getComicsByEra(params.slug);
  const allEvents = await getEvents();
  const eraEvents = allEvents.filter(e => e.eraId === params.slug);
  const allEras = await getEras();
  const progressData = allEras.map(e => ({
    name: e.name,
    completed: e.slug === params.slug ? Math.floor(comics.length * 0.6) : 0,
    total: comics.length,
    color: e.color,
  }));

  const spanYears = era.endYear ? `${era.startYear} - ${era.endYear}` : `${era.startYear} - Present`;
  const totalReadingTime = comics.reduce((sum, c) => sum + (c.estimatedReadingTime || 0), 0);

  return (
    <div className="min-h-screen bg-neutral-950">
      <div
        className="relative border-b"
        style={{ backgroundColor: era.color + "22" }}
      >
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-12">
          <Navigation
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Eras", href: "/eras" },
              { label: era.name },
            ]}
          />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white md:text-5xl">{era.name}</h1>
              <p className="mt-2 text-lg text-neutral-300">{era.description}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{comics.length}</p>
                <p className="text-sm text-neutral-400">Issues</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{spanYears}</p>
                <p className="text-sm text-neutral-400">Span</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{totalReadingTime}</p>
                <p className="text-sm text-neutral-400">Minutes</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {eraEvents.map(event => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900/50 px-4 py-2 text-sm text-neutral-300 hover:border-neutral-600 hover:text-white"
              >
                <Calendar className="h-4 w-4" />
                {event.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Key Story Arcs</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {eraEvents.slice(0, 3).map(event => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 hover:border-neutral-700"
              >
                <div className="flex items-center gap-2 text-blue-400">
                  <GitBranch className="h-4 w-4" />
                  <span className="text-sm font-medium">{event.name}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-neutral-400">{event.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <h2 className="mb-4 text-2xl font-bold text-white">Comics in This Era</h2>
        <ComicGrid comics={comics} />

        <div className="mt-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Reading Progress</h2>
          <ProgressChart data={progressData} />
        </div>
      </div>
    </div>
  );
}

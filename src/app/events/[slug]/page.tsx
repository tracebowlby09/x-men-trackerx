import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { CheckCircle2, Circle, AlertTriangle, Star, Calendar } from "lucide-react";
import { getEventBySlug, getComicsByEvent } from "@/lib/data";
import { Navigation } from "@/components/layout/navigation";
import { ComicGrid } from "@/components/comics/comic-grid";
import { ReadingProgress } from "@/components/comics/reading-progress";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const event = await getEventBySlug(params.slug);
  if (!event) return { title: "Event Not Found | X-Men Reading Order" };
  return {
    title: `${event.name} | X-Men Reading Order`,
    description: event.description,
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  const comics = await getComicsByEvent(params.slug);
  const mainIssues = comics.filter(c => c.isRequired);
  const tieInIssues = comics.filter(c => !c.isRequired && c.readingOrderPosition < mainIssues.length + 3);
  const optionalIssues = comics.filter(c => !c.isRequired && !tieInIssues.includes(c));
  const aftermath = comics.filter(c => c.readingOrderPosition > mainIssues.length + tieInIssues.length);

  const requiredReadCount = mainIssues.filter(c => c.readingProgress && c.readingProgress.some(p => p.status === "completed")).length;
  const progressPercentage = mainIssues.length > 0 ? Math.round((requiredReadCount / mainIssues.length) * 100) : 0;

  const majorCharacters = [
    "Cyclops", "Wolverine", "Jean Grey", "Storm", "Magneto", "Professor X"
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="relative border-b border-neutral-800 bg-neutral-900/30">
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-12">
          <Navigation
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Events", href: "/events" },
              { label: event.name },
            ]}
          />

          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white md:text-5xl">{event.name}</h1>
              <p className="mt-4 text-lg text-neutral-300 leading-relaxed">{event.description}</p>

              <div className="mt-6 flex flex-wrap gap-4">
                {event.startDate && (
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Calendar className="h-4 w-4" />
                    {event.startDate.toLocaleDateString()} - {event.endDate?.toLocaleDateString() || "Present"}
                  </div>
                )}
                <span
                  className="rounded-full px-3 py-1 text-sm text-white"
                  style={{ backgroundColor: event.era.color + "33", color: event.era.color }}
                >
                  {event.era.name}
                </span>
              </div>
            </div>

            <div className="shrink-0 lg:w-80">
              <ReadingProgress
                current={requiredReadCount}
                total={mainIssues.length}
                label="Required Reading"
                showTimeRemaining={false}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
                Required Reading
              </h2>
              {mainIssues.length === 0 ? (
                <p className="text-neutral-400">No required reading specified.</p>
              ) : (
                <div className="space-y-2">
                  {mainIssues.map((comic, i) => (
                    <Link
                      key={comic.id}
                      href={`/comics/${comic.id}`}
                      className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900/50 p-3 hover:border-neutral-700"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600/20 text-xs font-medium text-green-400">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-white">{comic.series.name} #{comic.issueNumber}</p>
                        <p className="truncate text-xs text-neutral-400">{comic.title}</p>
                      </div>
                      {comic.readingProgress && comic.readingProgress.some(p => p.status === "completed") && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {tieInIssues.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <AlertTriangle className="h-6 w-6 text-yellow-400" />
                  Tie-in Issues
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {tieInIssues.map(comic => (
                    <Link key={comic.id} href={`/comics/${comic.id}`} className="group">
                      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-800">
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="text-2xl font-bold text-neutral-700">{comic.series.name.charAt(0)}</span>
                        </div>
                      </div>
                      <p className="mt-1 truncate text-sm text-neutral-300">{comic.series.name} #{comic.issueNumber}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {aftermath.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <Star className="h-6 w-6 text-blue-400" />
                  Aftermath
                </h2>
                <ComicGrid comics={aftermath} />
              </section>
            )}

            {optionalIssues.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <Circle className="h-6 w-6 text-neutral-500" />
                  Optional
                </h2>
                <ComicGrid comics={optionalIssues} />
              </section>
            )}
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-lg font-semibold text-white">Major Characters</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {majorCharacters.map(name => (
                  <span
                    key={name}
                    className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-sm text-neutral-300"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-white">Event Stats</h3>
              <div className="mt-3 space-y-3">
                <div className="flex justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3">
                  <span className="text-sm text-neutral-400">Total Issues</span>
                  <span className="text-sm font-medium text-white">{comics.length}</span>
                </div>
                <div className="flex justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3">
                  <span className="text-sm text-neutral-400">Required</span>
                  <span className="text-sm font-medium text-white">{mainIssues.length}</span>
                </div>
                <div className="flex justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3">
                  <span className="text-sm text-neutral-400">Reading Time</span>
                  <span className="text-sm font-medium text-white">
                    {Math.round(comics.reduce((sum, c) => sum + (c.estimatedReadingTime || 0), 0) / 60)}h
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

import { getEras, getEvents, getCharacters } from "@/lib/data";
import { Search, BookOpen, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

const ANIMATION_STYLES = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInScale {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  .anim-fade-in-up {
    opacity: 0;
    animation: fadeInUp 0.6s ease-out forwards;
  }
  .anim-fade-in-scale {
    opacity: 0;
    animation: fadeInScale 0.6s ease-out forwards;
  }
  .anim-delay-200 { animation-delay: 0.2s; }
  .anim-delay-400 { animation-delay: 0.4s; }
  .anim-delay-100 { animation-delay: 0.1s; }
`;

export default async function HomePage() {
  const [eras, events, characters] = await Promise.all([
    getEras(),
    getEvents(),
    getCharacters(),
  ]);

  const stats = [
    { label: "Total Comics", value: "500+", Icon: BookOpen },
    { label: "Eras", value: eras.length.toString(), Icon: TrendingUp },
    { label: "Events", value: events.length.toString(), Icon: Sparkles },
  ];

  const featuredEras = eras.slice(0, 3);
  const featuredEvents = events.slice(0, 3);
  const topCharacters = characters.slice(0, 6);

  return (
    <>
      <style>{ANIMATION_STYLES}</style>
      <div className="flex flex-col">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="anim-fade-in-up text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                X-Men{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Complete
                </span>{" "}
                Reading Order
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                The definitive guide to reading X-Men comics in chronological order.
                Track your progress, discover new stories, and become the ultimate X-Men expert.
              </p>
            </div>

            <div className="anim-fade-in-up anim-delay-200 mx-auto mt-10 max-w-2xl">
              <Link
                href="/search"
                className="flex items-center gap-3 rounded-full border border-border bg-card px-6 py-3 shadow-lg transition-all hover:border-primary/50 hover:shadow-primary/10"
              >
                <Search className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground">Search comics, characters, events...</span>
                <kbd className="hidden sm:inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                  ⌘K
                </kbd>
              </Link>
            </div>

            <div className="anim-fade-in-up anim-delay-400 mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-8">
              {stats.map((stat, i) => {
                const Icon = stat.Icon;
                return (
                  <div key={i} className="text-center">
                    <div className="flex items-center gap-2 text-2xl font-bold">
                      <Icon className="h-6 w-6 text-primary" />
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="anim-fade-in-scale rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center">
            <h2 className="text-3xl font-bold">Ready to Start Reading?</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Create an account to track your reading progress, build reading lists,
              and explore the complete X-Men universe.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Go to Dashboard
              </Link>
              <Link
                href="/comics"
                className="rounded-md border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-muted"
              >
                Browse Comics
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="anim-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Featured Eras</h3>
                <Link href="/eras" className="text-sm text-primary hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {featuredEras.map((era) => (
                  <Link
                    key={era.id}
                    href={`/eras/${era.slug}`}
                    className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                  >
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: era.color }}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{era.name}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {era.description}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {era.startYear} - {era.endYear ?? "Present"}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="anim-fade-in-up anim-delay-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Major Events</h3>
                <Link href="/events" className="text-sm text-primary hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {featuredEvents.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.slug}`}
                    className="block rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                  >
                    <h4 className="font-medium">{event.name}</h4>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                      {event.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="anim-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Key Characters</h3>
              <Link href="/characters" className="text-sm text-primary hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {topCharacters.map((character) => (
                <Link
                  key={character.id}
                  href={`/characters/${character.slug}`}
                  className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <span className="text-2xl font-bold text-primary">
                      {character.name[0]}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-center line-clamp-1">
                    {character.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

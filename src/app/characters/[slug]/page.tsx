import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, Zap, Shield, Swords, Users, BookOpen, TrendingUp } from "lucide-react";
import Image from "next/image";
import { getCharacterBySlug, getComicsByCharacter, getCharacters } from "@/lib/data";
import { Navigation } from "@/components/layout/navigation";
import { ComicGrid } from "@/components/comics/comic-grid";
import { ReadingProgress } from "@/components/comics/reading-progress";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const character = await getCharacterBySlug(params.slug);
  if (!character) return { title: "Character Not Found | X-Men Reading Order" };
  return {
    title: `${character.name} | X-Men Reading Order`,
    description: character.description || `Read all ${character.name} comics in reading order`,
  };
}

export default async function CharacterDetailPage({ params }: PageProps) {
  const character = await getCharacterBySlug(params.slug);
  if (!character) notFound();

  const appearances = await getComicsByCharacter(params.slug);
  const sortedAppearances = [...appearances].sort((a, b) => a.releaseDate.getTime() - b.releaseDate.getTime());
  const firstAppearance = sortedAppearances[0];
  const latestAppearance = sortedAppearances[sortedAppearances.length - 1];

  const completedAppearances = appearances.filter(c => c.readingProgress && c.readingProgress.some(p => p.status === "completed")).length;
  const progressPercentage = appearances.length > 0 ? Math.round((completedAppearances / appearances.length) * 100) : 0;

  const allies = character.allies?.split(",").map(a => a.trim()) || [];
  const enemies = character.enemies?.split(",").map(e => e.trim()) || [];
  const powers = character.powers?.split(",").map(p => p.trim()) || [];

  const characters = await getCharacters();
  const relatedCharacters = characters.filter(c => c.slug !== params.slug).slice(0, 6);

  return (
    <div className="min-h-screen bg-neutral-950">
      <div
        className="relative border-b"
        style={{
          background: `linear-gradient(to right, ${character.isVillain ? "#7f1d1d22" : "#1e3a8a22"}, transparent)`
        }}
      >
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-12">
          <Navigation
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Characters", href: "/characters" },
              { label: character.name },
            ]}
          />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-neutral-800 lg:h-40 lg:w-40">
              {character.imageUrl ? (
                <Image src={character.imageUrl} alt={character.name} width={160} height={160} className="h-full w-full rounded-full object-cover" />
              ) : (
                <span className="text-4xl font-bold text-neutral-600">{character.name.charAt(0)}</span>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-bold text-white md:text-5xl">{character.name}</h1>
                {character.isVillain && (
                  <span className="rounded-full bg-red-900/30 px-3 py-1 text-xs font-medium text-red-400">Villain</span>
                )}
              </div>
              {character.realName && (
                <p className="mt-1 text-lg text-neutral-400">{character.realName}</p>
              )}
              <p className="mt-2 text-neutral-300">{character.description}</p>

              <div className="mt-4 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-neutral-400">
                  <Zap className="h-4 w-4" />
                  {character.isMutant ? "Mutant" : "Human"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {powers.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <Zap className="h-6 w-6 text-yellow-400" />
                  Powers
                </h2>
                <div className="flex flex-wrap gap-2">
                  {powers.map(power => (
                    <span
                      key={power}
                      className="rounded-full border border-yellow-900 bg-yellow-950/30 px-3 py-1 text-sm text-yellow-300"
                    >
                      {power}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {allies.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <Shield className="h-6 w-6 text-green-400" />
                  Allies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {allies.map(ally => (
                    <span
                      key={ally}
                      className="rounded-full border border-green-900 bg-green-950/30 px-3 py-1 text-sm text-green-300"
                    >
                      {ally}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {enemies.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                  <Swords className="h-6 w-6 text-red-400" />
                  Enemies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {enemies.map(enemy => (
                    <span
                      key={enemy}
                      className="rounded-full border border-red-900 bg-red-950/30 px-3 py-1 text-sm text-red-300"
                    >
                      {enemy}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-white">
                <BookOpen className="h-6 w-6 text-blue-400" />
                Reading Order
              </h2>
              <ComicGrid comics={appearances.slice(0, 12)} />
              {appearances.length > 12 && (
                <p className="mt-4 text-center text-sm text-neutral-400">
                  Showing 12 of {appearances.length} appearances
                </p>
              )}
            </section>
          </div>

          <div className="space-y-8">
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <TrendingUp className="h-5 w-5 text-blue-400" />
                Statistics
              </h3>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-neutral-400">Total Appearances</span>
                  <span className="text-sm font-medium text-white">{appearances.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-neutral-400">First Appearance</span>
                  <span className="text-sm font-medium text-white">
                    {firstAppearance?.releaseDate.getFullYear() || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-neutral-400">Latest Appearance</span>
                  <span className="text-sm font-medium text-white">
                    {latestAppearance?.releaseDate.getFullYear() || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {firstAppearance && (
              <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
                <h3 className="text-lg font-semibold text-white">First Appearance</h3>
                <Link
                  href={`/comics/${firstAppearance.id}`}
                  className="mt-3 flex items-center gap-3 hover:text-blue-400"
                >
                  <div className="relative aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
                    {firstAppearance.coverImage ? (
                      <Image src={firstAppearance.coverImage} alt="" width={64} height={96} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-lg font-bold text-neutral-700">{firstAppearance.series.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{firstAppearance.series.name} #{firstAppearance.issueNumber}</p>
                    <p className="text-xs text-neutral-400">{firstAppearance.releaseDate.getFullYear()}</p>
                  </div>
                </Link>
              </div>
            )}

            <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">Related Characters</h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {relatedCharacters.map(c => (
                  <Link
                    key={c.id}
                    href={`/characters/${c.slug}`}
                    className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 p-2 hover:border-neutral-700"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-800">
                      <span className="text-sm font-bold text-neutral-600">{c.name.charAt(0)}</span>
                    </div>
                    <span className="truncate text-sm text-neutral-300">{c.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

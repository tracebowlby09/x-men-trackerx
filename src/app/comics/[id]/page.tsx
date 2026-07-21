import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getComicById, getPreviousComic, getNextComic, getRelatedComics } from "@/lib/data";
import { ComicDetail } from "@/components/comics/comic-detail";
import { ReadingOrder } from "@/components/comics/reading-order";
import { ComicGrid } from "@/components/comics/comic-grid";
import { Navigation } from "@/components/layout/navigation";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorBoundary } from "@/components/shared/error-boundary";
import { markAsRead, addToFavorites, removeFromFavorites, updateNotes, rateComic } from "@/app/actions";

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const comic = await getComicById(params.id);
  if (!comic) return { title: "Comic Not Found | X-Men Reading Order" };
  return {
    title: `${comic.title} | X-Men Reading Order`,
    description: comic.description || `Read ${comic.title} from ${comic.series.name}`,
  };
}

export default async function ComicDetailPage({ params }: PageProps) {
  const comic = await getComicById(params.id);
  if (!comic) notFound();

  const previousComic = await getPreviousComic(params.id) ?? undefined;
  const nextComic = await getNextComic(params.id) ?? undefined;
  const relatedComics = await getRelatedComics(comic.eventId, comic.eraId, params.id);
  const readingProgress = comic.readingProgress?.[0];
  const isFavorite = comic.favorites && comic.favorites.length > 0;
  const userNote = comic.userNotes?.[0]?.content;
  const userRating = comic.userRatings?.[0]?.rating;
  const communityRating = 4.2;

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-12">
        <Navigation
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Comics", href: "/comics" },
            { label: comic.series.name, href: `/comics?series=${comic.series.slug}` },
            { label: comic.title },
          ]}
        />

        <ErrorBoundary>
          <ComicDetail
            comic={comic}
            previousComic={previousComic}
            nextComic={nextComic}
            relatedComics={relatedComics}
            readingProgress={readingProgress ? { status: readingProgress.status, pagesRead: readingProgress.pagesRead } : undefined}
            isFavorite={isFavorite}
            userNote={userNote}
            userRating={userRating}
            communityRating={communityRating}
            onFavoriteToggle={async () => {
              if (isFavorite) {
                await removeFromFavorites(comic.id);
              } else {
                await addToFavorites(comic.id);
              }
            }}
            onNoteChange={async (note: string) => {
              await updateNotes(comic.id, note);
            }}
            onRatingChange={async (rating: number) => {
              await rateComic(comic.id, rating);
            }}
            onMarkAsRead={async () => {
              await markAsRead(comic.id, "completed");
            }}
          />
        </ErrorBoundary>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-2xl font-bold text-white">Reading Order</h2>
            <ReadingOrder comics={[comic, ...relatedComics]} currentComicId={comic.id} />
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">You Might Also Like</h2>
            <ComicGrid comics={relatedComics.slice(0, 6)} />
          </div>
        </div>
      </div>
    </div>
  );
}

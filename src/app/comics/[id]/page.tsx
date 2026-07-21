import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getComicById, getPreviousComic, getNextComic, getRelatedComics } from "@/lib/mock-data";
import { MOCK_FAVORITES, MOCK_NOTES, MOCK_RATINGS, MOCK_PROGRESS } from "@/lib/mock-data";
import { ComicDetail } from "@/components/comics/comic-detail";
import { ReadingOrder } from "@/components/comics/reading-order";
import { ComicGrid } from "@/components/comics/comic-grid";
import { Navigation } from "@/components/layout/navigation";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorBoundary } from "@/components/shared/error-boundary";

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const comic = getComicById(params.id);
  if (!comic) return { title: "Comic Not Found | X-Men Reading Order" };
  return {
    title: `${comic.title} | X-Men Reading Order`,
    description: comic.description || `Read ${comic.title} from ${comic.series.name}`,
  };
}

export default function ComicDetailPage({ params }: PageProps) {
  const comic = getComicById(params.id);
  if (!comic) notFound();

  const previousComic = getPreviousComic(params.id);
  const nextComic = getNextComic(params.id);
  const relatedComics = getRelatedComics(comic.eventId, comic.eraId, params.id);
  const readingProgress = MOCK_PROGRESS.find(p => p.comicId === params.id);
  const isFavorite = MOCK_FAVORITES.some(f => f.comicId === params.id);
  const userNote = MOCK_NOTES.find(n => n.comicId === params.id)?.content;
  const userRating = MOCK_RATINGS.find(r => r.comicId === params.id)?.rating;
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
            readingProgress={readingProgress}
            isFavorite={isFavorite}
            userNote={userNote}
            userRating={userRating}
            communityRating={communityRating}
            onFavoriteToggle={() => {}}
            onNoteChange={() => {}}
            onRatingChange={() => {}}
            onMarkAsRead={() => {}}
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

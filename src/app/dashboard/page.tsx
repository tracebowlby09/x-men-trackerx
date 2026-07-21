import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardClient from "./dashboard-client";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }
  const userId = (session.user as { id: string }).id;

  const [totalComics, completedComics, readingProgress, favorites, recentlyCompleted, nextRecommended, achievements] =
    await Promise.all([
      prisma.comic.count(),
      prisma.userReadingProgress.count({
        where: { userId, status: "completed" },
      }),
      prisma.userReadingProgress.findMany({
        where: { userId },
        include: {
          comic: {
            include: {
              era: true,
              event: true,
            },
          },
        },
        orderBy: { completedAt: "desc" },
      }),
      prisma.userFavorite.count({
        where: { userId },
      }),
      prisma.userReadingProgress.findMany({
        where: { userId, status: "completed" },
        include: {
          comic: {
            include: {
              series: true,
              era: true,
              event: true,
            },
          },
        },
        orderBy: { completedAt: "desc" },
        take: 5,
      }),
      prisma.comic.findFirst({
        where: {
          readingProgress: {
            none: {
              userId,
              status: { not: "completed" },
            },
          },
        },
        include: {
          series: true,
          era: true,
        },
        orderBy: { readingOrderPosition: "asc" },
      }),
      prisma.userAchievement.findMany({
        where: { userId },
        include: { achievement: true },
        orderBy: { unlockedAt: "desc" },
      }),
    ]);

  const completionPercentage = totalComics > 0 ? Math.round((completedComics / totalComics) * 100) : 0;

  const eraProgress = await prisma.era.findMany({
    include: {
      comics: {
        include: {
          readingProgress: {
            where: { userId, status: "completed" },
          },
        },
      },
    },
    orderBy: { sortOrder: "asc" },
  });

  const eraStats = eraProgress.map((era: { name: string; color: string; comics: { readingProgress: { length: number } }[] }) => ({
    name: era.name,
    color: era.color,
    total: era.comics.length,
    completed: era.comics.filter((c) => c.readingProgress.length > 0).length,
  }));

  const recentlyCompletedFormatted = recentlyCompleted
    .filter(item => item.completedAt !== null)
    .map((item) => ({
      comic: {
        title: item.comic.title,
        series: { name: item.comic.series.name },
        issueNumber: item.comic.issueNumber,
        coverImage: item.comic.coverImage,
      },
      completedAt: item.completedAt!,
    }));

  const nextRecommendedFormatted = nextRecommended
    ? {
        title: nextRecommended.title,
        series: { name: nextRecommended.series.name },
        issueNumber: nextRecommended.issueNumber,
        coverImage: nextRecommended.coverImage,
      }
    : null;

  return (
    <DashboardClient
      stats={{
        totalComics,
        completedComics,
        completionPercentage,
        readingStreak: 0,
        hoursSpentReading: Math.round(readingProgress.reduce((acc: number, p: { comic: { estimatedReadingTime: number | null } }) => acc + (p.comic.estimatedReadingTime ?? 0), 0) / 60),
        favoritesCount: favorites,
        recentlyCompleted: recentlyCompletedFormatted,
        nextRecommended: nextRecommendedFormatted,
        eraStats,
        achievements,
      }}
    />
  );
}

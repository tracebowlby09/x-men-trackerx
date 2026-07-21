import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as { id: string }).id;

    const [
      totalComics,
      completedComics,
      readingProgress,
      recentlyCompleted,
      nextRecommended,
    ] = await Promise.all([
      prisma.comic.count(),
      prisma.userReadingProgress.count({
        where: { userId, status: "completed" },
      }),
      prisma.userReadingProgress.findMany({
        where: { userId },
        include: { comic: { include: { era: true, event: true } } },
        orderBy: { completedAt: "desc" },
      }),
      prisma.userReadingProgress.findMany({
        where: { userId, status: "completed" },
        include: { comic: true },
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
        include: { era: true },
        orderBy: { readingOrderPosition: "asc" },
      }),
    ]);

    const completionPercentage =
      totalComics > 0 ? Math.round((completedComics / totalComics) * 100) : 0;

    const hoursSpentReading = Math.round(
      readingProgress.reduce((acc: number, p: { comic: { estimatedReadingTime: number | null } }) => acc + (p.comic.estimatedReadingTime ?? 0), 0) / 60
    );

    return NextResponse.json({
      stats: {
        totalComics,
        completedComics,
        completionPercentage,
        hoursSpentReading,
        readingStreak: 0,
        recentlyCompleted,
        nextRecommended,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
}

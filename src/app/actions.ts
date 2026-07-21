"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function markAsRead(comicId: string, status: "not_started" | "reading" | "completed") {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const userId = (session.user as { id: string }).id;

  const existing = await prisma.userReadingProgress.findUnique({
    where: {
      userId_comicId: {
        userId,
        comicId,
      },
    },
  });

  const data = {
    userId,
    comicId,
    status,
    startedAt: status === "reading" ? new Date() : existing?.startedAt ?? null,
    completedAt: status === "completed" ? new Date() : null,
  };

  if (existing) {
    await prisma.userReadingProgress.update({
      where: { id: existing.id },
      data,
    });
  } else {
    await prisma.userReadingProgress.create({ data });
  }

  revalidatePath("/dashboard");
  revalidatePath("/comics");
  return { success: true };
}

export async function addToFavorites(comicId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const userId = (session.user as { id: string }).id;

  await prisma.userFavorite.create({
    data: {
      userId,
      comicId,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/comics");
  return { success: true };
}

export async function removeFromFavorites(comicId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const userId = (session.user as { id: string }).id;

  await prisma.userFavorite.deleteMany({
    where: {
      userId,
      comicId,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/comics");
  return { success: true };
}

export async function updateNotes(comicId: string, notes: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const userId = (session.user as { id: string }).id;

  const existing = await prisma.userNote.findUnique({
    where: {
      userId_comicId: {
        userId,
        comicId,
      },
    },
  });

  if (existing) {
    await prisma.userNote.update({
      where: { id: existing.id },
      data: { content: notes },
    });
  } else {
    await prisma.userNote.create({
      data: {
        userId,
        comicId,
        content: notes,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/comics");
  return { success: true };
}

export async function rateComic(comicId: string, rating: number) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const userId = (session.user as { id: string }).id;

  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  const existing = await prisma.userRating.findUnique({
    where: {
      userId_comicId: {
        userId,
        comicId,
      },
    },
  });

  if (existing) {
    await prisma.userRating.update({
      where: { id: existing.id },
      data: { rating },
    });
  } else {
    await prisma.userRating.create({
      data: {
        userId,
        comicId,
        rating,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/comics");
  return { success: true };
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const comic = await prisma.comic.findUnique({
      where: { id: params.id },
      include: {
        series: true,
        era: true,
        event: true,
        characters: { include: { character: true } },
        teams: { include: { team: true } },
        readingProgress: session?.user
          ? { where: { userId: (session.user as { id: string }).id } }
          : false,
      },
    });

    if (!comic) {
      return NextResponse.json({ error: "Comic not found" }, { status: 404 });
    }

    return NextResponse.json({ comic });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch comic" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as { id: string }).id;

    const body = await request.json();
    const { status, notes, rating } = body;

    if (status) {
      const existing = await prisma.userReadingProgress.findUnique({
        where: {
          userId_comicId: {
            userId,
            comicId: params.id,
          },
        },
      });

      const data = {
        userId,
        comicId: params.id,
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
    }

    if (notes !== undefined) {
      const existing = await prisma.userNote.findUnique({
        where: {
          userId_comicId: {
            userId,
            comicId: params.id,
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
            comicId: params.id,
            content: notes,
          },
        });
      }
    }

    if (rating) {
      const existing = await prisma.userRating.findUnique({
        where: {
          userId_comicId: {
            userId,
            comicId: params.id,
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
            comicId: params.id,
            rating,
          },
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update comic" },
      { status: 500 }
    );
  }
}

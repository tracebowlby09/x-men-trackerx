"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BookOpen, CheckCircle, Flame, Clock, Trophy, Star } from "lucide-react";
import Link from "next/link";

interface EraStat {
  name: string;
  color: string;
  total: number;
  completed: number;
}

interface DashboardStats {
  totalComics: number;
  completedComics: number;
  completionPercentage: number;
  readingStreak: number;
  hoursSpentReading: number;
  favoritesCount: number;
  recentlyCompleted: {
    comic: {
      title: string;
      series: { name: string };
      issueNumber: string;
      coverImage: string | null;
    };
    completedAt: Date;
  }[];
  nextRecommended: {
    title: string;
    series: { name: string };
    issueNumber: string;
    coverImage: string | null;
  } | null;
  eraStats: EraStat[];
  achievements: { achievement: { name: string; description: string; icon: string | null } }[];
}

export default function DashboardClient({ stats }: { stats: DashboardStats }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Track your X-Men reading journey
      </p>

      {/* Stats Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard icon={BookOpen} label="Total Comics" value={stats.totalComics.toString()} />
        <StatCard icon={CheckCircle} label="Completed" value={stats.completedComics.toString()} />
        <StatCard icon={Flame} label="Completion %" value={`${stats.completionPercentage}%`} />
        <StatCard icon={Clock} label="Hours Spent" value={stats.hoursSpentReading.toString()} />
        <StatCard icon={Star} label="Favorites" value={stats.favoritesCount.toString()} />
      </div>

      {/* Reading Streak */}
      <div className="mt-6 rounded-lg border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <Flame className="h-8 w-8 text-orange-500" />
          <div>
            <h3 className="text-lg font-semibold">Reading Streak</h3>
            <p className="text-3xl font-bold">{stats.readingStreak} days</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Recently Completed */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recently Completed</h2>
          <div className="space-y-3">
            {stats.recentlyCompleted.length === 0 ? (
              <p className="text-muted-foreground text-sm">No comics completed yet. Start reading!</p>
            ) : (
              stats.recentlyCompleted.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-lg border border-border bg-card p-3"
                >
                  <div className="h-16 w-12 flex-shrink-0 rounded bg-muted" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.comic.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.comic.series.name} #{item.comic.issueNumber}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Next Recommended */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Next Recommended</h2>
          {stats.nextRecommended ? (
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex gap-4">
                <div className="h-24 w-16 flex-shrink-0 rounded bg-muted" />
                <div>
                  <p className="font-medium">{stats.nextRecommended.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.nextRecommended.series.name} #{stats.nextRecommended.issueNumber}
                  </p>
                  <Link
                    href="/comics"
                    className="mt-2 inline-block text-sm text-primary hover:underline"
                  >
                    Start Reading
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">You&apos;re all caught up!</p>
          )}
        </div>
      </div>

      {/* Reading Progress by Era */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Reading Progress by Era</h2>
        <div className="rounded-lg border border-border bg-card p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.eraStats}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                }}
              />
              <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Achievements</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.achievements.length === 0 ? (
            <p className="text-muted-foreground text-sm col-span-full">
              No achievements yet. Keep reading to unlock badges!
            </p>
          ) : (
            stats.achievements.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{item.achievement.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {item.achievement.description}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-md bg-primary/10 p-2">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { BookOpen, Flame, Clock, TrendingUp, Award } from "lucide-react";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: "book" | "flame" | "clock" | "trending" | "award";
  trend?: number;
}

const iconMap = {
  book: BookOpen,
  flame: Flame,
  clock: Clock,
  trending: TrendingUp,
  award: Award,
};

export function StatsCard({ title, value, subtitle, icon, trend }: StatsCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-neutral-800 p-2">
          <Icon className="h-5 w-5 text-blue-400" />
        </div>
        {trend !== undefined && (
          <span className={`text-sm font-medium ${trend >= 0 ? "text-green-400" : "text-red-400"}`}>
            {trend >= 0 ? "+" : ""}{trend}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-neutral-400">{title}</p>
        {subtitle && <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>}
      </div>
    </motion.div>
  );
}

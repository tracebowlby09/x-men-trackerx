"use client";

import { motion } from "framer-motion";
import { Clock, Target } from "lucide-react";

interface ReadingProgressProps {
  current: number;
  total: number;
  label?: string;
  showTimeRemaining?: boolean;
  estimatedTimePerUnit?: number;
}

export function ReadingProgress({
  current,
  total,
  label = "Reading Progress",
  showTimeRemaining = true,
  estimatedTimePerUnit = 1,
}: ReadingProgressProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
  const remaining = total - current;
  const timeRemaining = remaining * estimatedTimePerUnit;

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">{label}</h3>
        <span className="text-sm font-medium text-blue-400">{percentage}%</span>
      </div>

      <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-neutral-800">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-neutral-400">
        <span>
          {current} / {total} {label.toLowerCase().replace("reading progress", "").trim()}
        </span>
        {showTimeRemaining && remaining > 0 && (
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            ~{formatTime(timeRemaining)} remaining
          </span>
        )}
      </div>
    </div>
  );
}

export function EraProgress({ era, readCount, totalCount }: { era: { name: string; color: string }; readCount: number; totalCount: number }) {
  const percentage = totalCount > 0 ? Math.round((readCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-neutral-300">{era.name}</span>
        <span className="text-neutral-400">{readCount}/{totalCount}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-800">
        <motion.div
          className="h-full"
          style={{ backgroundColor: era.color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}

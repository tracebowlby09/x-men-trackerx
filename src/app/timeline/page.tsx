"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { getEras, getEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

interface TimelineNode {
  id: string;
  name: string;
  year: number;
  type: "era" | "event";
  slug: string;
  description?: string;
  color: string;
}

export default function TimelinePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, translateX: 0 });
  const [selectedNode, setSelectedNode] = useState<TimelineNode | null>(null);
  const [timelineNodes, setTimelineNodes] = useState<TimelineNode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getEras(), getEvents()]).then(([eras, events]) => {
      const nodes: TimelineNode[] = [
        ...eras.map((era) => ({
          id: `era-${era.slug}`,
          name: era.name,
          year: era.startYear,
          type: "era" as const,
          slug: era.slug,
          description: era.description,
          color: era.color,
        })),
        ...events.map((evt: any) => {
          const era = eras.find((e: any) => e.slug === evt.eraId);
          const eventYear =
            typeof evt.startDate === "string"
              ? parseInt(evt.startDate.split("-")[0])
              : (evt.startDate as Date | null)?.getFullYear() || 2000;
          return {
            id: `event-${evt.slug}`,
            name: evt.name,
            year: eventYear,
            type: "event" as const,
            slug: evt.slug,
            description: evt.description,
            color: era?.color || "#888888",
          };
        }),
      ].sort((a, b) => a.year - b.year);
      setTimelineNodes(nodes);
      setLoading(false);
    });
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setScale((prev) => Math.min(Math.max(prev - e.deltaY * 0.001, 0.5), 3));
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, translateX });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setTranslateX(dragStart.translateX + (e.clientX - dragStart.x));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setTranslateX((prev) => prev + 100);
      if (e.key === "ArrowRight") setTranslateX((prev) => prev - 100);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const currentYear = new Date().getFullYear();
  const startYear = 1960;
  const endYear = currentYear + 2;
  const yearWidth = 100 * scale;
  const totalWidth = (endYear - startYear) * yearWidth;

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <h1 className="text-3xl font-bold text-white">Interactive Timeline</h1>
          <p className="mt-1 text-neutral-400">Explore X-Men history from the Silver Age to today</p>
          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => setScale((s) => Math.max(s - 0.2, 0.5))}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white"
            >
              <ZoomOut className="h-5 w-5" />
            </button>
            <span className="text-sm text-neutral-400">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale((s) => Math.min(s + 0.2, 3))}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
            <div className="ml-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-600" />
                <span className="text-neutral-400">Era</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-600" />
                <span className="text-neutral-400">Event</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          ref={containerRef}
          className="cursor-grab select-none"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div
            className="relative h-[600px]"
            style={{
              width: `${totalWidth}px`,
              transform: `translateX(${translateX}px)`,
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-neutral-800" />

            {Array.from({ length: endYear - startYear + 1 }).map((_, i) => {
              const year = startYear + i;
              const x = i * yearWidth;
              return (
                <div
                  key={year}
                  className="absolute top-0 h-full border-l border-neutral-800/50"
                  style={{ left: `${x}px` }}
                >
                  <span className="absolute top-4 -translate-x-1/2 text-xs text-neutral-500">
                    {year % 5 === 0 ? year : ""}
                  </span>
                </div>
              );
            })}

            {timelineNodes.map((node, index) => {
              const x = (node.year - startYear) * yearWidth;
              const eraNodes = timelineNodes.filter((n) => n.type === "era");
              const eraIndex = eraNodes.findIndex((n) => n.id === node.id);
              const isEra = node.type === "era";
              const y = isEra ? 80 : 150 + (index % 3) * 120;

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className="absolute"
                  style={{ left: `${x}px`, top: `${y}px` }}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <div
                        className={cn(
                          "h-4 w-4 rounded-full border-2 transition-colors hover:scale-125",
                          isEra ? "border-blue-500 bg-blue-500/20" : "border-red-500 bg-red-500/20"
                        )}
                      />
                      <div
                        className={cn(
                          "absolute top-1/2 h-[1px]",
                          isEra ? "w-16 bg-blue-500/30 -left-8" : "w-12 bg-red-500/30 -left-6"
                        )}
                      />
                    </div>

                    <Link
                      href={isEra ? `/eras/${node.slug}` : `/events/${node.slug}`}
                      className={cn(
                        "mt-2 max-w-[120px] rounded-lg border p-2 text-center transition-colors",
                        isEra
                          ? "border-blue-900 bg-blue-950/30 hover:border-blue-700"
                          : "border-red-900 bg-red-950/30 hover:border-red-700"
                      )}
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedNode(node);
                      }}
                    >
                      <p
                        className={cn(
                          "truncate text-xs font-medium",
                          isEra ? "text-blue-300" : "text-red-300"
                        )}
                      >
                        {node.name}
                      </p>
                      <p className="text-xs text-neutral-500">{node.year}</p>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {selectedNode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-white">{selectedNode.name}</h3>
                <p className="mt-1 text-sm text-neutral-400">{selectedNode.description}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-neutral-500">
                  <span
                    className="rounded-full px-2 py-0.5 text-xs"
                    style={{ backgroundColor: selectedNode.color + "33", color: selectedNode.color }}
                  >
                    {selectedNode.type}
                  </span>
                  <span>{selectedNode.year}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="rounded-lg p-1 text-neutral-400 hover:text-white"
              >
                <ChevronRight className="h-5 w-5 rotate-45" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

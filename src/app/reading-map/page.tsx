"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { ERAS, EVENTS } from "@/constants";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  name: string;
  type: "era" | "event";
  slug: string;
  x: number;
  y: number;
  color: string;
  description: string;
  connections: string[];
}

const mapNodes: Node[] = [
  {
    id: "silver-age",
    name: "Silver Age",
    type: "era",
    slug: "silver-age",
    x: 200,
    y: 100,
    color: "#C0C0C0",
    description: "The debut of the X-Men",
    connections: ["claremont-era"],
  },
  {
    id: "claremont-era",
    name: "Claremont Era",
    type: "era",
    slug: "claremont-era",
    x: 400,
    y: 200,
    color: "#FFD700",
    description: "The golden age of X-Men",
    connections: ["early-90s", "late-90s"],
  },
  {
    id: "dark-phoenix-saga",
    name: "Dark Phoenix Saga",
    type: "event",
    slug: "dark-phoenix-saga",
    x: 300,
    y: 350,
    color: "#FF4500",
    description: "Jean Grey becomes Dark Phoenix",
    connections: ["claremont-era"],
  },
  {
    id: "days-of-future-past",
    name: "Days of Future Past",
    type: "event",
    slug: "days-of-future-past",
    x: 500,
    y: 350,
    color: "#FF6347",
    description: "A dystopian future",
    connections: ["claremont-era"],
  },
  {
    id: "early-90s",
    name: "Early 90s",
    type: "era",
    slug: "early-90s",
    x: 600,
    y: 100,
    color: "#00CED1",
    description: "The speculator boom",
    connections: ["late-90s"],
  },
  {
    id: "late-90s",
    name: "Late 90s",
    type: "era",
    slug: "late-90s",
    x: 700,
    y: 250,
    color: "#9370DB",
    description: "Age of Apocalypse era",
    connections: ["early-2000s"],
  },
  {
    id: "age-of-apocalypse",
    name: "Age of Apocalypse",
    type: "event",
    slug: "age-of-apocalypse",
    x: 850,
    y: 350,
    color: "#9400D3",
    description: "Legion kills Xavier",
    connections: ["late-90s"],
  },
  {
    id: "early-2000s",
    name: "Early 2000s",
    type: "era",
    slug: "early-2000s",
    x: 600,
    y: 400,
    color: "#32CD32",
    description: "Grant Morrison's New X-Men",
    connections: ["post-morrison", "morrison-era"],
  },
  {
    id: "morrison-era",
    name: "Morrison Era",
    type: "era",
    slug: "morrison-era",
    x: 400,
    y: 400,
    color: "#FF6347",
    description: "Grant Morrison's groundbreaking run",
    connections: ["post-morrison"],
  },
  {
    id: "post-morrison",
    name: "Post-Morrison",
    type: "era",
    slug: "post-morrison",
    x: 300,
    y: 500,
    color: "#DC143C",
    description: "House of M and Decimation",
    connections: ["messiah-trilogy"],
  },
  {
    id: "messiah-trilogy",
    name: "Messiah Trilogy",
    type: "era",
    slug: "messiah-trilogy",
    x: 400,
    y: 600,
    color: "#FF8C00",
    description: "The first mutant baby",
    connections: ["utopia-schism"],
  },
  {
    id: "utopia-schism",
    name: "Utopia / Schism",
    type: "era",
    slug: "utopia-schism",
    x: 500,
    y: 650,
    color: "#4169E1",
    description: "Utopia and the schism",
    connections: ["avx-bendis"],
  },
  {
    id: "avx-bendis",
    name: "AvX / Bendis Era",
    type: "era",
    slug: "avx-bendis",
    x: 600,
    y: 700,
    color: "#FF4500",
    description: "Avengers vs X-Men",
    connections: ["all-new-x-men"],
  },
  {
    id: "all-new-x-men",
    name: "All-New X-Men",
    type: "era",
    slug: "all-new-x-men",
    x: 700,
    y: 750,
    color: "#1E90FF",
    description: "Original five in present",
    connections: ["resurrxion"],
  },
  {
    id: "resurrxion",
    name: "ResurrXion",
    type: "era",
    slug: "resurrxion",
    x: 700,
    y: 850,
    color: "#9932CC",
    description: "X-Men Gold, Blue, Red",
    connections: ["dawn-of-x"],
  },
  {
    id: "dawn-of-x",
    name: "Dawn of X",
    type: "era",
    slug: "dawn-of-x",
    x: 600,
    y: 950,
    color: "#00BFFF",
    description: "The Krakoan Age begins",
    connections: ["reign-of-x"],
  },
  {
    id: "reign-of-x",
    name: "Reign of X",
    type: "era",
    slug: "reign-of-x",
    x: 500,
    y: 1000,
    color: "#7B68EE",
    description: "Expansion of Krakoa",
    connections: ["x-of-swords"],
  },
  {
    id: "x-of-swords",
    name: "X of Swords",
    type: "event",
    slug: "x-of-swords",
    x: 400,
    y: 1100,
    color: "#9400D3",
    description: "Tournament for two worlds",
    connections: ["reign-of-x"],
  },
  {
    id: "destiny-of-x",
    name: "Destiny of X",
    type: "era",
    slug: "destiny-of-x",
    x: 300,
    y: 1050,
    color: "#8A2BE2",
    description: "Aftermath of X of Swords",
    connections: ["sins-of-sinister"],
  },
  {
    id: "sins-of-sinister",
    name: "Sins of Sinister",
    type: "event",
    slug: "sins-of-sinister",
    x: 200,
    y: 1150,
    color: "#FF1493",
    description: "Sinister reshapes history",
    connections: ["fall-of-x"],
  },
  {
    id: "fall-of-x",
    name: "Fall of X",
    type: "era",
    slug: "fall-of-x",
    x: 300,
    y: 1250,
    color: "#B22222",
    description: "The fall of Krakoa",
    connections: ["from-the-ashes"],
  },
  {
    id: "from-the-ashes",
    name: "From the Ashes",
    type: "era",
    slug: "from-the-ashes",
    x: 400,
    y: 1350,
    color: "#FFD700",
    description: "New beginning for mutantkind",
    connections: [],
  },
];

export default function ReadingMapPage() {
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, tx: 0, ty: 0 });
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setScale(prev => Math.min(Math.max(prev - e.deltaY * 0.001, 0.3), 2));
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY, tx: translate.x, ty: translate.y });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setTranslate({
      x: dragStart.tx + (e.clientX - dragStart.x),
      y: dragStart.ty + (e.clientY - dragStart.y),
    });
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setTranslate(p => ({ ...p, x: p.x + 50 }));
      if (e.key === "ArrowRight") setTranslate(p => ({ ...p, x: p.x - 50 }));
      if (e.key === "ArrowUp") setTranslate(p => ({ ...p, y: p.y + 50 }));
      if (e.key === "ArrowDown") setTranslate(p => ({ ...p, y: p.y - 50 }));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getNode = (id: string) => mapNodes.find(n => n.id === id);

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="sticky top-0 z-10 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <h1 className="text-3xl font-bold text-white">Reading Map</h1>
          <p className="mt-1 text-neutral-400">Visual guide to X-Men storylines and their connections</p>
          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => setScale(s => Math.max(s - 0.2, 0.3))}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white"
            >
              <ZoomOut className="h-5 w-5" />
            </button>
            <span className="text-sm text-neutral-400">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale(s => Math.min(s + 0.2, 2))}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
            <button
              onClick={() => { setScale(1); setTranslate({ x: 0, y: 0 }); }}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 text-neutral-400 hover:text-white"
            >
              <Maximize2 className="h-5 w-5" />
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
          className="h-[800px] cursor-grab select-none"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div
            className="relative h-full"
            style={{
              transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
              transformOrigin: "0 0",
            }}
          >
            <svg className="absolute inset-0 h-full w-full" style={{ overflow: "visible" }}>
              {mapNodes.flatMap(node =>
                node.connections.map(targetId => {
                  const target = getNode(targetId);
                  if (!target) return null;
                  const isHighlighted = selectedNode && (selectedNode.id === node.id || selectedNode.id === targetId);
                  return (
                    <line
                      key={`${node.id}-${targetId}`}
                      x1={node.x}
                      y1={node.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={isHighlighted ? "#3b82f6" : "#262626"}
                      strokeWidth={isHighlighted ? 2 : 1}
                      strokeDasharray="5,5"
                    />
                  );
                })
              )}
            </svg>

            {mapNodes.map((node, index) => {
              const isHighlighted = selectedNode && selectedNode.connections.includes(node.id);
              const isSelected = selectedNode?.id === node.id;

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, type: "spring" }}
                  className="absolute"
                  style={{ left: node.x - 40, top: node.y - 20 }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(node)}
                >
                  <Link
                    href={node.type === "era" ? `/eras/${node.slug}` : `/events/${node.slug}`}
                    className={cn(
                      "block rounded-xl border p-3 text-center transition-all",
                      node.type === "era"
                        ? "border-blue-900 bg-blue-950/50"
                        : "border-red-900 bg-red-950/50",
                      isSelected && "ring-2 ring-blue-500",
                      isHighlighted && "ring-2 ring-blue-500/50"
                    )}
                  >
                    <div
                      className="mx-auto mb-2 h-4 w-4 rounded-full"
                      style={{ backgroundColor: node.color }}
                    />
                    <p className={cn(
                      "text-sm font-medium",
                      node.type === "era" ? "text-blue-300" : "text-red-300"
                    )}>
                      {node.name}
                    </p>
                    <p className="text-xs text-neutral-500">{node.type}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
          >
            <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: selectedNode.color }} />
                    <h3 className="font-semibold text-white">{selectedNode.name}</h3>
                  </div>
                  <p className="mt-1 text-sm text-neutral-400">{selectedNode.description}</p>
                  <div className="mt-3 flex gap-2">
                    {selectedNode.connections.map(connId => {
                      const conn = getNode(connId);
                      if (!conn) return null;
                      return (
                        <span
                          key={connId}
                          className="rounded-full border border-neutral-700 bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300"
                        >
                          {conn.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={selectedNode.type === "era" ? `/eras/${selectedNode.slug}` : `/events/${selectedNode.slug}`}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="rounded-lg p-2 text-neutral-400 hover:text-white"
                  >
                    <Maximize2 className="h-4 w-4 rotate-45" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Clock, Users, Calendar, GitBranch, Library, Home, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/comics", label: "Comics", icon: BookOpen },
  { href: "/eras", label: "Eras", icon: Clock },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/characters", label: "Characters", icon: Users },
  { href: "/timeline", label: "Timeline", icon: GitBranch },
  { href: "/collections", label: "Collections", icon: Library },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-neutral-800 bg-neutral-900/50 lg:block">
      <nav className="sticky top-16 space-y-1 p-4">
        {sidebarLinks.map(link => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-neutral-800 text-white"
                  : "text-neutral-400 hover:bg-neutral-800/50 hover:text-white"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

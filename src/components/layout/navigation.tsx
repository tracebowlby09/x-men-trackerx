"use client";

import Link from "next/link";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface NavigationProps {
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function Navigation({ breadcrumbs, children }: NavigationProps) {
  const pathname = usePathname();
  const segment = useSelectedLayoutSegment();

  const defaultBreadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
  ];

  const pathSegments = pathname.split("/").filter(Boolean);
  const allBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

  return (
    <nav className="mb-6">
      <ol className="flex items-center gap-2 text-sm">
        <li>
          <Link href="/" className="text-neutral-400 hover:text-white">
            <Home className="h-4 w-4" />
          </Link>
        </li>
        {allBreadcrumbs.slice(1).map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-neutral-600" />
            {item.href ? (
              <Link href={item.href} className="text-neutral-400 hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-white">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
      {children}
    </nav>
  );
}

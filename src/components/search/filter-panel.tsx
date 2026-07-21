"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterChipProps {
  label: string;
  active?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
}

export function FilterChip({ label, active, onRemove, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm transition-colors",
        active
          ? "bg-blue-600 text-white"
          : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white"
      )}
    >
      {label}
      {onRemove && (
        <X
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="h-3 w-3"
        />
      )}
    </button>
  );
}

interface FilterPanelProps {
  filters: { label: string; value: string; options: { label: string; value: string }[] }[];
  activeFilters: Record<string, string[]>;
  onFilterChange: (filter: string, value: string) => void;
  onClearAll: () => void;
}

export function FilterPanel({ filters, activeFilters, onFilterChange, onClearAll }: FilterPanelProps) {
  const hasActiveFilters = Object.values(activeFilters).some(arr => arr.length > 0);

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">Filters</h3>
        {hasActiveFilters && (
          <button onClick={onClearAll} className="text-xs text-neutral-400 hover:text-white">
            Clear all
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map(filter => (
          <div key={filter.value} className="flex flex-wrap gap-1">
            {filter.options.map(option => (
              <FilterChip
                key={option.value}
                label={option.label}
                active={activeFilters[filter.value]?.includes(option.value)}
                onClick={() => onFilterChange(filter.value, option.value)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

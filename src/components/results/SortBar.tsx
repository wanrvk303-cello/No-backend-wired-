"use client";

import { ArrowUpDown, Clock, DollarSign, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

interface SortBarProps {
  activeSort: string;
  onSortChange: (sort: string) => void;
  resultCount: number;
}

const sortOptions = [
  { value: "price", label: "Price", icon: DollarSign },
  { value: "duration", label: "Duration", icon: Clock },
  { value: "departure", label: "Departure", icon: Plane },
  { value: "arrival", label: "Arrival", icon: Plane },
];

export function SortBar({ activeSort, onSortChange, resultCount }: SortBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="text-sm text-on-surface-variant">
        <span className="font-semibold text-on-surface">{resultCount}</span> flights found
      </div>

      <div className="flex items-center gap-2">
        <ArrowUpDown className="w-4 h-4 text-on-surface-variant" />
        <span className="text-sm text-on-surface-variant mr-2">Sort by:</span>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                onClick={() => onSortChange(option.value)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                  activeSort === option.value
                    ? "bg-primary-600 text-white"
                    : "glass text-on-surface hover:bg-white/60"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

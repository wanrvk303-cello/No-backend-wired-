"use client";

import { cn } from "@/lib/utils";

interface BadgeGroupProps {
  badges: {
    label: string;
    variant?: "default" | "primary" | "secondary" | "success" | "warning" | "error";
  }[];
  max?: number;
  className?: string;
}

export function BadgeGroup({ badges, max = 3, className }: BadgeGroupProps) {
  const visibleBadges = badges.slice(0, max);
  const remaining = badges.length - max;

  return (
    <div className={cn("flex flex-wrap gap-1", className)}>
      {visibleBadges.map((badge, index) => (
        <span
          key={index}
          className={cn(
            "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
            badge.variant === "primary" && "bg-primary-100 text-primary-700",
            badge.variant === "secondary" && "bg-secondary-100 text-secondary-700",
            badge.variant === "success" && "bg-green-100 text-green-700",
            badge.variant === "warning" && "bg-amber-100 text-amber-700",
            badge.variant === "error" && "bg-red-100 text-red-700",
            !badge.variant && "bg-surface-container text-on-surface"
          )}
        >
          {badge.label}
        </span>
      ))}
      {remaining > 0 && (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-surface-container-high text-on-surface-variant">
          +{remaining}
        </span>
      )}
    </div>
  );
}

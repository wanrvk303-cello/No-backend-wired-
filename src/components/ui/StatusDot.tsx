"use client";

import { cn } from "@/lib/utils";

interface StatusDotProps {
  status: "online" | "offline" | "away" | "busy";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const statusConfig = {
  online: "bg-green-500",
  offline: "bg-surface-container-high",
  away: "bg-amber-500",
  busy: "bg-red-500",
};

const sizeStyles = {
  sm: "w-2 h-2",
  md: "w-3 h-3",
  lg: "w-4 h-4",
};

export function StatusDot({ status, size = "md", className }: StatusDotProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full",
        statusConfig[status],
        sizeStyles[size],
        className
      )}
    />
  );
}

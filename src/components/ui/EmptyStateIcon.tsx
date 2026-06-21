"use client";

import { cn } from "@/lib/utils";

interface EmptyStateIconProps {
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "w-12 h-12",
  md: "w-16 h-16",
  lg: "w-24 h-24",
};

export function EmptyStateIcon({
  icon,
  size = "md",
  className,
}: EmptyStateIconProps) {
  return (
    <div
      className={cn(
        "rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4",
        sizeStyles[size],
        className
      )}
    >
      {icon}
    </div>
  );
}

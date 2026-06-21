"use client";

import { cn } from "@/lib/utils";

interface EmptyStateActionProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export function EmptyStateAction({
  label,
  onClick,
  variant = "primary",
  className,
}: EmptyStateActionProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        variant === "primary" ? "btn-primary" : "btn-secondary",
        className
      )}
    >
      {label}
    </button>
  );
}

"use client";

import { cn } from "@/lib/utils";

interface EmptyStateDescriptionProps {
  text: string;
  className?: string;
}

export function EmptyStateDescription({
  text,
  className,
}: EmptyStateDescriptionProps) {
  return (
    <p
      className={cn(
        "text-body-md text-on-surface-variant max-w-sm mx-auto",
        className
      )}
    >
      {text}
    </p>
  );
}

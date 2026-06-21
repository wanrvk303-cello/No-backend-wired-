"use client";

import { cn } from "@/lib/utils";

interface RatingGroupProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  labels?: string[];
  readonly?: boolean;
  className?: string;
}

export function RatingGroup({
  value,
  onChange,
  max = 5,
  labels,
  readonly = false,
  className,
}: RatingGroupProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-2">
        {Array.from({ length: max }).map((_, index) => {
          const rating = index + 1;
          const isActive = rating <= value;

          return (
            <button
              key={index}
              type="button"
              disabled={readonly}
              onClick={() => !readonly && onChange?.(rating)}
              className={cn(
                "w-10 h-10 rounded-lg font-display font-semibold text-sm transition-all",
                isActive
                  ? "bg-primary-600 text-white"
                  : "glass text-on-surface hover:bg-white/40",
                readonly && "cursor-default"
              )}
            >
              {rating}
            </button>
          );
        })}
      </div>
      {labels && labels[value - 1] && (
        <div className="text-sm text-on-surface-variant">{labels[value - 1]}</div>
      )}
    </div>
  );
}

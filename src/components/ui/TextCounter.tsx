"use client";

import { cn } from "@/lib/utils";

interface TextCounterProps {
  value: string;
  maxLength: number;
  showCount?: boolean;
  className?: string;
}

export function TextCounter({
  value,
  maxLength,
  showCount = true,
  className,
}: TextCounterProps) {
  const remaining = maxLength - value.length;
  const percentage = (value.length / maxLength) * 100;
  const isNearLimit = remaining < maxLength * 0.1;
  const isAtLimit = remaining === 0;

  return (
    <div className={cn("flex items-center justify-between", className)}>
      <div className="flex-1">
        <div className="h-1 bg-surface-container-high rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isAtLimit
                ? "bg-red-500"
                : isNearLimit
                ? "bg-amber-500"
                : "bg-primary-600"
            )}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>
      {showCount && (
        <span
          className={cn(
            "text-xs font-medium ml-2",
            isAtLimit
              ? "text-red-500"
              : isNearLimit
              ? "text-amber-500"
              : "text-on-surface-variant"
          )}
        >
          {value.length}/{maxLength}
        </span>
      )}
    </div>
  );
}

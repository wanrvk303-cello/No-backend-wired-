"use client";

import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  time: string;
  status?: "completed" | "current" | "upcoming";
  icon?: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("space-y-0", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const status = item.status || "upcoming";

        return (
          <div key={item.id} className="flex gap-4">
            {/* Line & Icon */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                  status === "completed"
                    ? "bg-primary-600 text-white"
                    : status === "current"
                    ? "bg-primary-600 text-white ring-4 ring-primary-100"
                    : "bg-surface-container-high text-on-surface-variant"
                )}
              >
                {item.icon || (
                  <div className="w-2 h-2 rounded-full bg-current" />
                )}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 my-1",
                    status === "completed" ? "bg-primary-600" : "bg-surface-container-high"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-8", isLast && "pb-0")}>
              <div className="flex items-center gap-2">
                <h4 className="font-display font-semibold text-on-surface">
                  {item.title}
                </h4>
                <span className="text-caption text-on-surface-variant">
                  {item.time}
                </span>
              </div>
              {item.description && (
                <p className="text-sm text-on-surface-variant mt-1">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

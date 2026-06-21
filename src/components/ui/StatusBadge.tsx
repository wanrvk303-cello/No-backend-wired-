"use client";

import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "confirmed" | "cancelled" | "completed";
  className?: string;
}

const statusConfig = {
  active: { label: "Active", styles: "bg-green-100 text-green-700" },
  inactive: { label: "Inactive", styles: "bg-surface-container text-on-surface-variant" },
  pending: { label: "Pending", styles: "bg-amber-100 text-amber-700" },
  confirmed: { label: "Confirmed", styles: "bg-green-100 text-green-700" },
  cancelled: { label: "Cancelled", styles: "bg-red-100 text-red-700" },
  completed: { label: "Completed", styles: "bg-secondary-100 text-secondary-700" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        config.styles,
        className
      )}
    >
      {config.label}
    </span>
  );
}

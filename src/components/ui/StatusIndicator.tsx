"use client";

import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "success" | "error" | "warning" | "info" | "loading";
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const statusConfig = {
  success: { color: "bg-green-500", icon: "✓" },
  error: { color: "bg-red-500", icon: "✕" },
  warning: { color: "bg-amber-500", icon: "!" },
  info: { color: "bg-secondary-500", icon: "i" },
  loading: { color: "bg-primary-500", icon: "⟳" },
};

const sizeStyles = {
  sm: "w-4 h-4 text-xs",
  md: "w-6 h-6 text-sm",
  lg: "w-8 h-8 text-base",
};

export function StatusIndicator({
  status,
  label,
  size = "md",
  className,
}: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center text-white font-bold",
          config.color,
          sizeStyles[size],
          status === "loading" && "animate-spin"
        )}
      >
        {status !== "loading" && config.icon}
      </div>
      {label && (
        <span className="text-sm font-medium text-on-surface">{label}</span>
      )}
    </div>
  );
}

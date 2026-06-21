"use client";

import { cn } from "@/lib/utils";

interface AvatarStatusProps {
  src?: string;
  fallback?: string;
  status?: "online" | "offline" | "away" | "busy";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

const statusStyles = {
  online: "bg-green-500",
  offline: "bg-surface-container-high",
  away: "bg-amber-500",
  busy: "bg-red-500",
};

export function AvatarStatus({
  src,
  fallback,
  status = "online",
  size = "md",
  className,
}: AvatarStatusProps) {
  const initials = fallback
    ? fallback
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <div className={cn("relative inline-block", className)}>
      <div
        className={cn(
          "rounded-full bg-primary-100 text-primary-600 font-display font-semibold flex items-center justify-center overflow-hidden",
          sizeStyles[size]
        )}
      >
        {src ? (
          <img src={src} alt={fallback || "Avatar"} className="w-full h-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white",
            statusStyles[status]
          )}
        />
      )}
    </div>
  );
}

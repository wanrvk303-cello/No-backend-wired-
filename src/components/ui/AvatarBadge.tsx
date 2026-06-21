"use client";

import { cn } from "@/lib/utils";

interface AvatarBadgeProps {
  src?: string;
  fallback?: string;
  badge?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

const badgeSizeStyles = {
  sm: "w-4 h-4 text-[8px]",
  md: "w-5 h-5 text-[10px]",
  lg: "w-6 h-6 text-xs",
};

export function AvatarBadge({
  src,
  fallback,
  badge,
  size = "md",
  className,
}: AvatarBadgeProps) {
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
      {badge && (
        <div
          className={cn(
            "absolute -bottom-1 -right-1 rounded-full bg-white flex items-center justify-center",
            badgeSizeStyles[size]
          )}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

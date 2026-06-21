"use client";

import { cn } from "@/lib/utils";

interface AvatarStackProps {
  avatars: {
    src?: string;
    alt?: string;
    fallback?: string;
  }[];
  max?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

export function AvatarStack({
  avatars,
  max = 4,
  size = "md",
  className,
}: AvatarStackProps) {
  const visibleAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={cn("flex items-center", className)}>
      {visibleAvatars.map((avatar, index) => (
        <div
          key={index}
          className={cn(
            "relative rounded-full bg-primary-100 text-primary-600 font-display font-semibold flex items-center justify-center overflow-hidden border-2 border-white",
            sizeStyles[size],
            index > 0 && "-ml-3"
          )}
          style={{ zIndex: visibleAvatars.length - index }}
        >
          {avatar.src ? (
            <img
              src={avatar.src}
              alt={avatar.alt || avatar.fallback || "Avatar"}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>
              {avatar.fallback
                ? avatar.fallback
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)
                : "?"}
            </span>
          )}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            "relative rounded-full bg-surface-container-high text-on-surface-variant font-display font-semibold flex items-center justify-center border-2 border-white -ml-3",
            sizeStyles[size]
          )}
          style={{ zIndex: 0 }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

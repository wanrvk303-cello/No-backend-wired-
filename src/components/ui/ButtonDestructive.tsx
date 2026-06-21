"use client";

import { cn } from "@/lib/utils";

interface ButtonDestructiveProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function ButtonDestructive({
  onClick,
  children,
  disabled = false,
  className,
}: ButtonDestructiveProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "px-4 py-2 rounded-lg font-display font-medium text-sm bg-red-600 text-white hover:bg-red-700 transition-colors",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {children}
    </button>
  );
}

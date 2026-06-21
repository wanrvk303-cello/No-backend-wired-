"use client";

import { cn } from "@/lib/utils";

interface ButtonGroupProps {
  children: React.ReactNode;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function ButtonGroup({
  children,
  orientation = "horizontal",
  className,
}: ButtonGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex",
        orientation === "vertical" ? "flex-col" : "flex-row",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ButtonGroupItemProps {
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ButtonGroupItem({
  children,
  isActive,
  onClick,
  className,
}: ButtonGroupItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-sm font-display font-medium transition-all",
        "first:rounded-l-lg last:rounded-r-lg",
        "border border-white/20",
        isActive
          ? "bg-primary-600 text-white border-primary-600"
          : "glass text-on-surface hover:bg-white/40",
        className
      )}
    >
      {children}
    </button>
  );
}

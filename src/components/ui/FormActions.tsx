"use client";

import { cn } from "@/lib/utils";

interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

export function FormActions({ children, className }: FormActionsProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-3 pt-4 border-t border-white/20",
        className
      )}
    >
      {children}
    </div>
  );
}

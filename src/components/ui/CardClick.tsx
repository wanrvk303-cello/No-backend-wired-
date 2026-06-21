"use client";

import { cn } from "@/lib/utils";

interface CardClickProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function CardClick({ children, onClick, className }: CardClickProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "glass rounded-xl p-6 cursor-pointer transition-all duration-200 hover:shadow-glass-hover hover:scale-[1.01]",
        onClick && "active:scale-[0.99]",
        className
      )}
    >
      {children}
    </div>
  );
}

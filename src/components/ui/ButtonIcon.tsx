"use client";

import { cn } from "@/lib/utils";

interface ButtonIconProps {
  icon: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
}

const variantStyles = {
  default: "glass text-on-surface hover:bg-white/40",
  primary: "bg-primary-600 text-white hover:bg-primary-700",
  ghost: "bg-transparent text-on-surface hover:bg-white/40",
};

const sizeStyles = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

export function ButtonIcon({
  icon,
  onClick,
  variant = "default",
  size = "md",
  disabled = false,
  className,
}: ButtonIconProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-full flex items-center justify-center transition-all",
        variantStyles[variant],
        sizeStyles[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {icon}
    </button>
  );
}

"use client";

import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  currency?: string;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
};

export function PriceDisplay({
  price,
  currency = "USD",
  originalPrice,
  size = "md",
  className,
}: PriceDisplayProps) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);

  const formattedOriginal = originalPrice
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
      }).format(originalPrice / 100)
    : null;

  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className={cn("font-display font-bold text-primary-600", sizeStyles[size])}>
        {formattedPrice}
      </span>
      {formattedOriginal && (
        <span className="text-sm text-on-surface-variant line-through">
          {formattedOriginal}
        </span>
      )}
    </div>
  );
}

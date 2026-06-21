"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";

interface SavedFlightRowProps {
  origin: string;
  destination: string;
  dates: string;
  price: number;
  image: string;
  priceDrop?: boolean;
  isLiked?: boolean;
  onToggleLike?: () => void;
}

export function SavedFlightRow({
  origin,
  destination,
  dates,
  price,
  image,
  priceDrop = false,
  isLiked = true,
  onToggleLike,
}: SavedFlightRowProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/40 transition-colors">
      {/* Thumbnail */}
      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={image}
          alt={destination}
          width={64}
          height={64}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="font-display font-semibold text-sm text-on-surface">
          {origin} → {destination}
        </div>
        <div className="text-caption text-on-surface-variant">{dates}</div>
      </div>

      {/* Price Drop Badge */}
      {priceDrop && (
        <span className="chip-primary hidden sm:inline-flex">PRICE DROP</span>
      )}

      {/* Price */}
      <div className="font-display font-semibold text-on-surface">
        {formatPrice(price)}
      </div>

      {/* Heart */}
      <button
        onClick={onToggleLike}
        className="p-2 rounded-full hover:bg-white/40 transition-colors"
      >
        <Heart
          className={cn(
            "w-5 h-5 transition-colors",
            isLiked ? "fill-primary-600 text-primary-600" : "text-on-surface-variant"
          )}
        />
      </button>
    </div>
  );
}
